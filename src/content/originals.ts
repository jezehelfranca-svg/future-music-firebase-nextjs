export type OriginalRelease = {
  slug: string;
  title: string;
  type: "Single" | "Album" | "EP" | "Experiment";
  releaseDate: string;
  concept: string;
  genre: string;
  description: string;
  productionTools: string[];
  streamingLinks: { platform: string; url: string }[];
  relatedProject?: string;
};

export const originalReleases: OriginalRelease[] = [
  {
    slug: "synthetic-horizons",
    title: "Synthetic Horizons",
    type: "EP",
    releaseDate: "2025-10-15",
    concept: "Exploring the boundary between human improvisation and algorithmic structure.",
    genre: "Ambient Electronic / Jazz Fusion",
    description: "A four-track EP where traditional jazz saxophone stems were processed and rearranged using generative AI models, resulting in an unpredictable, yet deeply emotional sonic landscape. Produced entirely within the Future_Music studio.",
    productionTools: ["Ableton Live", "Magenta Studio", "Custom Generative Scripts"],
    streamingLinks: [
      { platform: "SoundCloud", url: "https://soundcloud.com/future-music/synthetic-horizons" },
      { platform: "Bandcamp", url: "https://futuremusic.bandcamp.com/album/synthetic-horizons" }
    ]
  },
  {
    slug: "neon-archives",
    title: "The Neon Archives Vol. 1",
    type: "Experiment",
    releaseDate: "2026-01-20",
    concept: "A fictional retro-futurist soundtrack for an unmade 80s cyberpunk anime.",
    genre: "Synthwave / Cinematic",
    description: "An ongoing experimental series utilizing AI stem separation to isolate vintage synthesizer textures, which are then recombined with modern, aggressive drum programming. This release focuses on world-building through sound.",
    productionTools: ["Logic Pro", "Spleeter", "Vintage Synth Emulators"],
    streamingLinks: [
      { platform: "YouTube", url: "https://youtube.com/watch?v=PLACEHOLDER_NEON" }
    ],
    relatedProject: "Fictional Band: The Grid Runners"
  },
  {
    slug: "latent-space-lullabies",
    title: "Latent Space Lullabies",
    type: "Single",
    releaseDate: "2026-06-10",
    concept: "Generating calming, infinite audio streams based on user-defined parameters.",
    genre: "Generative Ambient",
    description: "A single released as a proof-of-concept for a larger interactive installation. The track never truly loops; instead, it constantly evolves within a predefined set of harmonic rules driven by an AI model trained on traditional lullabies.",
    productionTools: ["Max/MSP", "TensorFlow", "Granular Synthesis"],
    streamingLinks: [
      { platform: "Spotify", url: "https://open.spotify.com/track/PLACEHOLDER_LATENT" }
    ]
  }
];
