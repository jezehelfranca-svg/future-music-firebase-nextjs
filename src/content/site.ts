import { envUrl, envValue } from "@/lib/env";

export const DEFAULT_SITE_URL = "https://future-music.web.app";
export const DEFAULT_YOUTUBE_URL = "https://www.youtube.com/@dxtrmst_FutureMusic";

export type SiteSection = {
  eyebrow: string;
  title: string;
  description: string;
  href: string;
};

export const site = {
  name: "FUTURE_MUSIC",
  tagline: "Independent music research, commentary, and creative production",
  eyebrow: "Independent music research, commentary, and creative production",
  headline: "Research the music. Create possible futures.",
  description:
    "Future_Music is an independent platform combining artist research, streaming analysis, deep-dive commentary, and AI-assisted original music production.",
  mission:
    "Future_Music connects artist research with original AI-assisted music, treating analysis and creation as two sides of the same studio.",
  disclaimer:
    "Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.",
  contactEmail: "dxtrmst2023@gmail.com",
  youtubeUrl: envValue(process.env.NEXT_PUBLIC_YOUTUBE_URL, DEFAULT_YOUTUBE_URL),
  siteUrl: envUrl(process.env.NEXT_PUBLIC_SITE_URL, DEFAULT_SITE_URL),
};

/** Absolute URL for a site-relative path, matching `trailingSlash: true` output. */
export function absoluteUrl(path: string): string {
  if (path === "/" || path === "") {
    return `${site.siteUrl}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${site.siteUrl}${normalized.replace(/\/$/, "")}/`;
}

export const sections: SiteSection[] = [
  {
    eyebrow: "Artist Research",
    title: "Gwyn Dorado Archive",
    description:
      "Career timeline, discography, OST dossiers, and deep-dive analysis of Gwyn Dorado's music journey.",
    href: "/gwyn-dorado",
  },
  {
    eyebrow: "Commentary",
    title: "Deep Dives",
    description:
      "Serialized analysis episodes covering career arcs, streaming data, collaboration dynamics, and industry patterns.",
    href: "/deep-dives",
  },
  {
    eyebrow: "Creative Production",
    title: "Future_Music Originals",
    description:
      "AI-assisted releases, genre-fusion experiments, visual albums, and fictional-band projects.",
    href: "/originals",
  },
];

export const pillars = [
  {
    number: "01",
    title: "Career timeline",
    copy: "A sourced chronology that turns scattered appearances, releases, and collaborations into an intelligible career arc.",
  },
  {
    number: "02",
    title: "Deep-dive library",
    copy: "Every Future_Music episode receives a permanent page with context, references, transcript excerpts, and related chapters.",
  },
  {
    number: "03",
    title: "OST intelligence",
    copy: "Streaming links, chart snapshots, milestones, and visual trend reporting designed for fans and music-industry observers.",
  },
  {
    number: "04",
    title: "Original music",
    copy: "AI-assisted releases remain clearly labeled and organized as creative work rather than being mixed into artist reporting.",
  },
];
