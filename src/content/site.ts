export type TimelineEntry = {
  period: string;
  title: string;
  description: string;
  tag: string;
};

export type Release = {
  title: string;
  kind: string;
  note: string;
  status: string;
};

export const site = {
  name: "FUTURE_MUSIC",
  tagline: "Independent music research, commentary, and creative production",
  eyebrow: "Independent music archive and analysis",
  headline: "Research the music. Create possible futures.",
  description: "Future_Music is an independent platform combining artist research, streaming analysis, deep-dive commentary, and AI-assisted original music production.",
  mission: "Future_Music connects artist research with original AI-assisted music, treating analysis and creation as two sides of the same studio.",
  disclaimer: "Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.",
  youtubeUrl: "https://www.youtube.com/@dxtrmst_Future_Music",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://future-music.web.app",
};

export const sections = [
  { title: "Gwyn Dorado Archive", href: "/gwyn-dorado", description: "Career timeline, discography, OST dossiers, and deep-dive analysis of Gwyn Dorado's music journey.", eyebrow: "Artist Research" },
  { title: "Deep Dives", href: "/deep-dives", description: "Serialized analysis episodes covering career arcs, streaming data, collaboration dynamics, and industry patterns.", eyebrow: "Commentary" },
  { title: "Future_Music Originals", href: "/originals", description: "AI-assisted releases, genre-fusion experiments, visual albums, and fictional-band projects.", eyebrow: "Creative Production" },
];
