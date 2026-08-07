/**
 * Content gate for `npm run build`.
 *
 * The content modules are TypeScript, so this transpiles them (type stripping
 * only — `npm run typecheck` covers types) into a cache directory, imports the
 * real exported data, and asserts the invariants the pages depend on: unique
 * keys, resolvable cross-references, parseable dates and URLs, and no
 * placeholder values reaching production.
 */

import { mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const ts = require("typescript");

const projectRoot = resolve(".");
const srcDir = join(projectRoot, "src");
const contentDir = join(srcDir, "content");
const buildDir = join(projectRoot, "node_modules", ".cache", "validate-content");

const PLACEHOLDER_PATTERNS = [
  /PLACEHOLDER/i,
  /\bexample\.com\b/i,
  /\bsource\.example\b/i,
  /\byour-domain\b/i,
  /\blorem ipsum\b/i,
  /\bTBD\b/,
  /\bFIXME\b/,
];

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DURATION = /^\d{1,2}:\d{2}$/;
const YOUTUBE_ID = /^[A-Za-z0-9_-]{11}$/;

const errors = [];

function fail(where, message) {
  errors.push(`${where}: ${message}`);
}

function listTsFiles(dir) {
  const found = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      found.push(...listTsFiles(full));
    } else if (name.endsWith(".ts") && !name.endsWith(".d.ts")) {
      found.push(full);
    }
  }
  return found;
}

/** Rewrites `@/x/y` specifiers to relative paths inside the transpiled mirror. */
function rewriteAliases(code, outFile) {
  return code.replace(/(from\s+|import\s*\()(["'])@\/([^"']+)\2/g, (_match, prefix, quote, target) => {
    const targetFile = join(buildDir, `${target}.mjs`);
    let rel = relative(dirname(outFile), targetFile).split("\\").join("/");
    if (!rel.startsWith(".")) rel = `./${rel}`;
    return `${prefix}${quote}${rel}${quote}`;
  });
}

function transpileTree() {
  rmSync(buildDir, { recursive: true, force: true });

  for (const file of listTsFiles(srcDir)) {
    const source = readFileSync(file, "utf8");
    const outFile = join(buildDir, `${relative(srcDir, file).replace(/\.ts$/, "")}.mjs`);

    const { outputText } = ts.transpileModule(source, {
      fileName: file,
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
        verbatimModuleSyntax: false,
      },
    });

    mkdirSync(dirname(outFile), { recursive: true });
    writeFileSync(outFile, rewriteAliases(outputText, outFile), "utf8");
  }
}

function checkPlaceholders() {
  for (const file of listTsFiles(contentDir)) {
    const source = readFileSync(file, "utf8");
    source.split("\n").forEach((line, index) => {
      // The type/JSDoc comments explain the placeholder policy; only data lines matter.
      if (line.trimStart().startsWith("*") || line.trimStart().startsWith("//")) return;
      for (const pattern of PLACEHOLDER_PATTERNS) {
        if (pattern.test(line)) {
          fail(`${relative(projectRoot, file)}:${index + 1}`, `placeholder value matching ${pattern}`);
        }
      }
    });
  }
}

function checkUnique(where, label, values) {
  const seen = new Set();
  for (const value of values) {
    if (seen.has(value)) fail(where, `duplicate ${label}: ${value}`);
    seen.add(value);
  }
}

function checkDate(where, label, value, { allowFuture = false } = {}) {
  if (!ISO_DATE.test(value)) {
    fail(where, `${label} is not an ISO date (YYYY-MM-DD): ${value}`);
    return;
  }
  const parsed = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) {
    fail(where, `${label} is not a real date: ${value}`);
    return;
  }
  if (!allowFuture && parsed.getTime() > Date.now()) {
    fail(where, `${label} is in the future: ${value}`);
  }
}

function checkUrl(where, label, value) {
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:") {
      fail(where, `${label} must use https: ${value}`);
    }
  } catch {
    fail(where, `${label} is not a valid absolute URL: ${value}`);
  }
}

function checkNonEmpty(where, label, value) {
  if (typeof value !== "string" || value.trim() === "") {
    fail(where, `${label} must be a non-empty string`);
  }
}

async function loadContent() {
  const load = (name) => import(pathToFileURL(join(buildDir, "content", `${name}.mjs`)).href);
  const [deepDivesModule, gwynModule, originalsModule, ostModule, siteModule] = await Promise.all([
    load("deep-dives"),
    load("gwyn-dorado"),
    load("originals"),
    load("ost-dossiers"),
    load("site"),
  ]);

  return { deepDivesModule, gwynModule, originalsModule, ostModule, siteModule };
}

function validateDeepDives({ deepDives, deepDiveCategories }, knownSlugs) {
  checkUnique("deep-dives", "category slug", deepDiveCategories.map((c) => c.slug));
  for (const category of deepDiveCategories) {
    const where = `deep-dives category "${category.slug}"`;
    if (!SLUG.test(category.slug)) fail(where, "slug is not kebab-case");
    checkNonEmpty(where, "name", category.name);
    checkNonEmpty(where, "description", category.description);
  }

  const categoryBySlug = new Map(deepDiveCategories.map((c) => [c.slug, c]));

  checkUnique("deep-dives", "episode id", deepDives.map((e) => e.id));
  checkUnique("deep-dives", "chapterNumber", deepDives.map((e) => e.chapterNumber));

  for (const episode of deepDives) {
    const where = `deep-dives episode "${episode.id}"`;
    if (!SLUG.test(episode.id)) fail(where, "id is not kebab-case");
    checkNonEmpty(where, "title", episode.title);
    checkNonEmpty(where, "summary", episode.summary);
    checkDate(where, "date", episode.date);

    if (!DURATION.test(episode.duration)) fail(where, `duration is not mm:ss: ${episode.duration}`);
    if (!Number.isInteger(episode.chapterNumber) || episode.chapterNumber < 1) {
      fail(where, `chapterNumber must be a positive integer: ${episode.chapterNumber}`);
    }

    const category = categoryBySlug.get(episode.categorySlug);
    if (!category) {
      fail(where, `categorySlug does not match any category: ${episode.categorySlug}`);
    } else if (category.name !== episode.category) {
      fail(where, `category "${episode.category}" does not match categorySlug "${episode.categorySlug}"`);
    }

    if (episode.topics.length === 0) fail(where, "topics must not be empty");
    if (episode.keyTakeaways.length === 0) fail(where, "keyTakeaways must not be empty");

    if (episode.youtubeId !== undefined && !YOUTUBE_ID.test(episode.youtubeId)) {
      fail(where, `youtubeId is not an 11-character YouTube ID: ${episode.youtubeId}`);
    }

    for (const eventId of episode.relatedTimelineEvents ?? []) {
      if (!knownSlugs.timelineIds.has(eventId)) {
        fail(where, `relatedTimelineEvents references unknown timeline id: ${eventId}`);
      }
    }
  }
}

function validateTimeline({ timeline }) {
  checkUnique("gwyn-dorado timeline", "event id", timeline.map((e) => e.id));

  let previous = "";
  for (const event of timeline) {
    const where = `gwyn-dorado timeline "${event.id}"`;
    if (!SLUG.test(event.id)) fail(where, "id is not kebab-case");
    checkNonEmpty(where, "title", event.title);
    checkNonEmpty(where, "summary", event.summary);
    checkNonEmpty(where, "significance", event.significance);
    checkDate(where, "date", event.date, { allowFuture: Boolean(event.scheduled) });

    if (event.date < previous) fail(where, "timeline entries must be in ascending date order");
    previous = event.date;

    if (event.sourceStatus !== "verified" && event.sourceStatus !== "pending") {
      fail(where, `sourceStatus must be "verified" or "pending": ${event.sourceStatus}`);
    }
    if (event.sourceStatus === "verified" && !event.source) {
      fail(where, 'sourceStatus is "verified" but no source is attached');
    }
    if (event.sourceStatus === "pending" && event.source) {
      fail(where, 'a source is attached but sourceStatus is still "pending"');
    }
    if (event.source) {
      checkNonEmpty(where, "source.label", event.source.label);
      checkUrl(where, "source.url", event.source.url);
    }
    if (event.lastReviewed) checkDate(where, "lastReviewed", event.lastReviewed);
  }
}

function validateDiscography({ discography }, dossierSlugs) {
  checkUnique("gwyn-dorado discography", "title", discography.map((entry) => entry.title));

  for (const entry of discography) {
    const where = `gwyn-dorado discography "${entry.title}"`;
    checkNonEmpty(where, "description", entry.description);
    if (entry.releaseDate) checkDate(where, "releaseDate", entry.releaseDate);
    if (entry.platforms.length === 0) fail(where, "platforms must not be empty");
    if (entry.dossierSlug && !dossierSlugs.has(entry.dossierSlug)) {
      fail(where, `dossierSlug has no matching OST dossier: ${entry.dossierSlug}`);
    }
    if (entry.type === "OST" && entry.drama === undefined) {
      fail(where, "OST entries must name the drama");
    }
  }
}

function validateOstDossiers({ ostDossiers }, episodeIds) {
  checkUnique("ost-dossiers", "slug", ostDossiers.map((d) => d.slug));

  for (const dossier of ostDossiers) {
    const where = `ost-dossiers "${dossier.slug}"`;
    if (!SLUG.test(dossier.slug)) fail(where, "slug is not kebab-case");
    for (const field of ["title", "titleKo", "artist", "drama", "dramaKo", "label", "overview", "performanceContext", "chartObservations", "reception"]) {
      checkNonEmpty(where, field, dossier[field]);
    }
    checkDate(where, "releaseDate", dossier.releaseDate);

    checkUnique(where, "platform name", dossier.platforms.map((p) => p.name));
    for (const platform of dossier.platforms) {
      checkNonEmpty(where, "platform.name", platform.name);
      if (platform.url !== undefined) checkUrl(where, `platform "${platform.name}" url`, platform.url);
    }

    for (const milestone of dossier.streamingMilestones) {
      checkDate(`${where} milestone "${milestone.milestone}"`, "date", milestone.date);
      checkNonEmpty(where, "milestone.milestone", milestone.milestone);
    }

    for (const episode of dossier.relatedEpisodes) {
      const episodeWhere = `${where} related episode "${episode.title}"`;
      checkDate(episodeWhere, "date", episode.date);
      checkNonEmpty(episodeWhere, "summary", episode.summary);
      if (episode.episodeId && !episodeIds.has(episode.episodeId)) {
        fail(episodeWhere, `episodeId does not match a published deep dive: ${episode.episodeId}`);
      }
    }
  }
}

function validateOriginals({ originalReleases }) {
  checkUnique("originals", "slug", originalReleases.map((r) => r.slug));

  for (const release of originalReleases) {
    const where = `originals "${release.slug}"`;
    if (!SLUG.test(release.slug)) fail(where, "slug is not kebab-case");
    checkNonEmpty(where, "title", release.title);
    checkNonEmpty(where, "concept", release.concept);
    checkNonEmpty(where, "genre", release.genre);
    checkNonEmpty(where, "description", release.description);
    checkDate(where, "releaseDate", release.releaseDate);
    if (release.productionTools.length === 0) fail(where, "productionTools must not be empty");
    for (const link of release.streamingLinks) {
      checkNonEmpty(where, "streamingLinks.platform", link.platform);
      checkUrl(where, `streaming link "${link.platform}"`, link.url);
    }
  }
}

function validateSite({ site, sections, pillars }) {
  checkUrl("site", "siteUrl", site.siteUrl);
  checkUrl("site", "youtubeUrl", site.youtubeUrl);
  if (site.siteUrl.endsWith("/")) fail("site", "siteUrl must not end with a trailing slash");
  if (sections.length === 0) fail("site", "sections must not be empty");
  if (pillars.length === 0) fail("site", "pillars must not be empty");
  for (const section of sections) {
    if (!section.href.startsWith("/")) fail("site", `section href must be site-relative: ${section.href}`);
  }
}

async function main() {
  transpileTree();
  checkPlaceholders();

  const { deepDivesModule, gwynModule, originalsModule, ostModule, siteModule } = await loadContent();

  const timelineIds = new Set(gwynModule.timeline.map((event) => event.id));
  const episodeIds = new Set(deepDivesModule.deepDives.map((episode) => episode.id));
  const dossierSlugs = new Set(ostModule.ostDossiers.map((dossier) => dossier.slug));

  validateDeepDives(deepDivesModule, { timelineIds });
  validateTimeline(gwynModule);
  validateDiscography(gwynModule, dossierSlugs);
  validateOstDossiers(ostModule, episodeIds);
  validateOriginals(originalsModule);
  validateSite(siteModule);

  rmSync(buildDir, { recursive: true, force: true });

  if (errors.length > 0) {
    console.error(`\n❌ Content validation failed with ${errors.length} problem(s):\n`);
    for (const error of errors) console.error(`  • ${error}`);
    console.error("");
    process.exit(1);
  }

  console.log(
    `✓ Content validated: ${deepDivesModule.deepDives.length} deep dives, ` +
      `${gwynModule.timeline.length} timeline entries, ` +
      `${gwynModule.discography.length} discography entries, ` +
      `${ostModule.ostDossiers.length} OST dossiers, ` +
      `${originalsModule.originalReleases.length} originals.`,
  );
}

main().catch((error) => {
  console.error("❌ Content validation crashed:", error);
  process.exit(1);
});
