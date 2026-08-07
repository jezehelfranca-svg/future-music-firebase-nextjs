import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/content/site";
import { deepDives } from "@/content/deep-dives";
import { timeline, discography } from "@/content/gwyn-dorado";
import { originalReleases } from "@/content/originals";
import { ostDossiers } from "@/content/ost-dossiers";

export const dynamic = "force-static";

/**
 * Fallback for routes with no dated content behind them. A literal date keeps
 * `lastModified` stable across builds — stamping `new Date()` on every entry
 * tells crawlers the whole site changed on every deploy.
 */
const EDITORIAL_BASELINE = "2026-08-06";

function latest(dates: (string | undefined)[]): Date {
  const usable = dates.filter((value): value is string => Boolean(value)).sort();
  return new Date(usable[usable.length - 1] ?? EDITORIAL_BASELINE);
}

const timelineUpdated = latest(timeline.map((event) => event.lastReviewed ?? event.date));
const discographyUpdated = latest(discography.map((entry) => entry.releaseDate));
const deepDivesUpdated = latest(deepDives.map((episode) => episode.date));
const originalsUpdated = latest(originalReleases.map((release) => release.releaseDate));
const baseline = new Date(EDITORIAL_BASELINE);

type Entry = MetadataRoute.Sitemap[number];

function entry(
  path: string,
  lastModified: Date,
  changeFrequency: Entry["changeFrequency"],
  priority: number,
): Entry {
  return { url: absoluteUrl(path), lastModified, changeFrequency, priority };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    entry("/", timelineUpdated, "weekly", 1),
    entry("/gwyn-dorado", timelineUpdated, "weekly", 0.9),
    entry("/gwyn-dorado/timeline", timelineUpdated, "weekly", 0.8),
    entry("/gwyn-dorado/discography", discographyUpdated, "monthly", 0.7),
    ...ostDossiers.map((dossier) =>
      entry(`/gwyn-dorado/${dossier.slug}`, new Date(dossier.releaseDate), "weekly", 0.8),
    ),
    entry("/gwyn-dorado/deep-dives", deepDivesUpdated, "weekly", 0.7),
    entry("/deep-dives", deepDivesUpdated, "weekly", 0.8),
    entry("/originals", originalsUpdated, "monthly", 0.7),
    entry("/about", baseline, "monthly", 0.5),
    entry("/sources", baseline, "monthly", 0.4),
    entry("/contact", baseline, "monthly", 0.4),
    entry("/privacy", baseline, "yearly", 0.3),
  ];
}
