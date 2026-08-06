export type DeepDiveEpisode = {
  id: string;
  title: string;
  date: string;
  youtubeUrl: string;
  summary: string;
  topics: string[];
  /** Every artist the episode examines. Used to build per-artist deep-dive guides. */
  relatedArtists?: string[];
  relatedTimelineEvents?: string[];
  chapterNumber?: number;
};

export const deepDives: DeepDiveEpisode[] = [
  {
    id: "ep-001-vocal-evolution",
    title: "Tracing the Vocal Evolution: From Competitions to Studio Releases",
    date: "2025-06-10",
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_01",
    summary: "An analytical look at how Gwyn Dorado's vocal technique has adapted from the high-pressure environment of singing competitions to the nuanced requirements of studio recording.",
    topics: ["Vocal Technique", "Industry Adaptation", "Studio Production"],
    relatedArtists: ["Gwyn Dorado"],
    chapterNumber: 1
  },
  {
    id: "ep-002-codo-dynamic",
    title: "The CoDo Dynamic: Synergy in 'Purple Love'",
    date: "2025-08-22",
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_02",
    summary: "Breaking down the collaborative process between Gwyn Dorado and CODE KUNST, examining how R&B textures complement her vocal timbre.",
    topics: ["Collaboration", "R&B", "Production Analysis", "CODE KUNST"],
    relatedArtists: ["Gwyn Dorado", "CODE KUNST"],
    chapterNumber: 2
  },
  {
    id: "ep-003-cross-cultural-fandom",
    title: "Building Bridges: The Cross-Cultural Fandom",
    date: "2025-11-05",
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_03",
    summary: "Research into how artists navigate dual markets. We analyze the growth of her fan communities in both the Philippines and South Korea.",
    topics: ["Fandom Dynamics", "Market Strategy", "Community Building"],
    relatedArtists: ["Gwyn Dorado"],
    chapterNumber: 3
  },
  {
    id: "ep-004-ost-strategy-2026",
    title: "The 2026 OST Strategy: Narrative Integration",
    date: "2026-03-20",
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_04",
    summary: "A preliminary look at her entry into the OST market with 'Light of Love', discussing how dramatic narratives influence song reception.",
    topics: ["OST Market", "Drama Synergies", "Streaming Trends"],
    relatedArtists: ["Gwyn Dorado"],
    chapterNumber: 4
  },
  {
    id: "ep-005-streaming-data-analysis",
    title: "Numbers Talk: Analyzing the Streaming Milestones",
    date: "2026-05-15",
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_05",
    summary: "A deep dive into the algorithmic growth and playlist placements that drove recent streaming milestones across global platforms.",
    topics: ["Data Analysis", "Spotify Algorithms", "Playlist Strategy"],
    relatedArtists: ["Gwyn Dorado"],
    chapterNumber: 5
  },
  {
    id: "ep-006-minimalism-in-ballads",
    title: "The Power of Minimalism: Deconstructing 'Losing My Heart'",
    date: "2026-08-05",
    youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_06",
    summary: "Contrasting the sweeping orchestration of 'Light of Love' with the stark, emotional intimacy of 'Losing My Heart'.",
    topics: ["Musical Arrangement", "Minimalism", "Vocal Restraint"],
    relatedArtists: ["Gwyn Dorado"],
    chapterNumber: 6
  }
];
