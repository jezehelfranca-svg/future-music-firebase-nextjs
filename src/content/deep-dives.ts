import { DEFAULT_YOUTUBE_URL } from "@/content/site";

export type DeepDiveCategory =
  | "OST Analysis"
  | "Career Arc & Milestones"
  | "CODE KUNST & Collaborations"
  | "Streaming & Chart Data"
  | "AI Music & Production Lab";

export type DeepDiveEpisode = {
  id: string;
  title: string;
  date: string;
  duration: string;
  /**
   * The 11-character YouTube video ID. Omitted until the published video ID is
   * confirmed — a guessed ID renders a "Watch Episode" button that lands on a
   * YouTube error page, so the UI falls back to the channel instead.
   */
  youtubeId?: string;
  summary: string;
  category: DeepDiveCategory;
  categorySlug: string;
  topics: string[];
  keyTakeaways: string[];
  relatedArtist?: string;
  relatedTimelineEvents?: string[];
  chapterNumber: number;
};

export const deepDiveCategories: { name: DeepDiveCategory; slug: string; description: string }[] = [
  {
    name: "OST Analysis",
    slug: "ost-analysis",
    description: "Deep-dive examinations of soundtrack releases, drama synergies, vocal arrangements, and emotional narrative integration."
  },
  {
    name: "Career Arc & Milestones",
    slug: "career-arc",
    description: "Chronological analysis of singing competition origins, vocal adaptation, media appearances, and international market positioning."
  },
  {
    name: "CODE KUNST & Collaborations",
    slug: "collaborations",
    description: "Breakdowns of studio dynamics, producer partnerships, hip-hop/R&B fusion, and the CoDo creative synergy."
  },
  {
    name: "Streaming & Chart Data",
    slug: "streaming-data",
    description: "Data-driven research into Spotify algorithm momentum, Circle Chart performance, YouTube view velocity, and audience demographics."
  },
  {
    name: "AI Music & Production Lab",
    slug: "ai-production",
    description: "Future_Music's original creative experiments, Suno/Udio prompt architecture, stems breakdown, and genre fusion."
  }
];

export const deepDives: DeepDiveEpisode[] = [
  {
    id: "vocal-evolution-competitions-to-studio",
    title: "Tracing the Vocal Evolution: From Competitions to Studio Releases",
    date: "2025-06-10",
    duration: "18:45",
    summary: "An analytical look at how Gwyn Dorado's vocal technique has adapted from the high-pressure environment of singing competitions to the nuanced, intimate requirements of studio recording.",
    category: "Career Arc & Milestones",
    categorySlug: "career-arc",
    topics: ["Vocal Technique", "Industry Adaptation", "Studio Production", "Live Vocal Control"],
    keyTakeaways: [
      "Transition from belt-heavy competition arrangements to studio vocal restraint",
      "Microphone technique changes for intimate R&B and ballad recording",
      "Vocal resonance adaptations developed during Korean broadcast training"
    ],
    chapterNumber: 1
  },
  {
    id: "codo-dynamic-purple-love",
    title: "The CoDo Dynamic: Synergy in 'Purple Love'",
    date: "2025-08-22",
    duration: "24:10",
    summary: "Breaking down the collaborative process between Gwyn Dorado and producer CODE KUNST, examining how R&B textures, drum programming, and studio trust created 'Purple Love'. Detailed production breakdown of CODE KUNST's signature sparse beat arrangements and how Gwyn's vocal layering fills the mid-range frequency spectrum.",
    category: "CODE KUNST & Collaborations",
    categorySlug: "collaborations",
    topics: ["Collaboration", "CODE KUNST", "R&B Production", "Vocal Arrangement"],
    keyTakeaways: [
      "CODE KUNST's minimalist beat philosophy complements Gwyn's natural vocal warmth",
      "Analysis of harmonies and vocal stack structures in the chorus",
      "The role of mutual studio trust in executing unscripted vocal ad-libs"
    ],
    relatedArtist: "CODE KUNST",
    chapterNumber: 2
  },
  {
    id: "cross-cultural-fandom-ph-kr",
    title: "Building Bridges: The Cross-Cultural Fandom Architecture",
    date: "2025-11-05",
    duration: "21:30",
    summary: "Research into how crossover artists navigate dual markets. We analyze fan community dynamics across the Philippines and South Korea, tracking translation networks and organic engagement.",
    category: "Career Arc & Milestones",
    categorySlug: "career-arc",
    topics: ["Fandom Dynamics", "Cross-Cultural Market Strategy", "Community Building", "Dorazia"],
    keyTakeaways: [
      "The pivotal role of fan-led translation accounts in bridging language barriers",
      "Comparison of streaming behavior between Southeast Asian and East Asian listeners",
      "How bilingual performances strengthen artist authenticity across borders"
    ],
    chapterNumber: 3
  },
  {
    id: "ost-strategy-light-of-love",
    title: "The OST Strategy: Narrative Integration in 'Light of Love'",
    date: "2026-03-20",
    duration: "26:15",
    summary: "A comprehensive analysis of Gwyn Dorado's entry into the K-Drama Soundtrack landscape with 'Light of Love', discussing how dramatic scene placement drives song longevity.",
    category: "OST Analysis",
    categorySlug: "ost-analysis",
    topics: ["OST Market", "Drama Placement", "Orchestral Ballads", "Chart Longevity"],
    keyTakeaways: [
      "Why key scene placement in Episode 8 triggered a 400% spike in Shazam searches",
      "Orchestral arrangement analysis by leading drama music directors",
      "The multiplier effect of soundtrack releases on general streaming catalog views"
    ],
    chapterNumber: 4
  },
  {
    id: "streaming-milestones-algorithm-deep-dive",
    title: "Numbers Talk: Decoding Algorithmic Streaming Milestones",
    date: "2026-05-15",
    duration: "29:50",
    summary: "A data-driven dive into Spotify Discover Weekly algorithmic triggers, Circle Chart physical/digital weighting, and YouTube View velocity that fueled recent milestones.",
    category: "Streaming & Chart Data",
    categorySlug: "streaming-data",
    topics: ["Data Analysis", "Spotify Algorithms", "Circle Chart", "Playlist Engineering"],
    keyTakeaways: [
      "Save rate and repeat listening metrics that pushed tracks into global editorial playlists",
      "Geographic breakdown of listeners across Manila, Seoul, Tokyo, and Los Angeles",
      "How user-generated short-form video clips drive legacy track discovery"
    ],
    chapterNumber: 5
  },
  {
    id: "deconstructing-losing-my-heart",
    title: "The Power of Restraint: Deconstructing 'Losing My Heart'",
    date: "2026-08-05",
    duration: "22:40",
    summary: "Contrasting the sweeping grand orchestration of 'Light of Love' with the stark, piano-led minimalism and vocal vulnerability of 'Losing My Heart'.",
    category: "OST Analysis",
    categorySlug: "ost-analysis",
    topics: ["Musical Arrangement", "Ballad Minimalism", "Vocal Dynamics", "Emotional Impact"],
    keyTakeaways: [
      "Single-take vocal recording breakdown and breath control analysis",
      "How sparse piano accompaniment highlights vocal micro-inflections",
      "International listener reception across Melon, Spotify, and Apple Music"
    ],
    chapterNumber: 6
  },
  {
    id: "korean-broadcast-adaptation",
    title: "Navigating Korean Broadcast Media: Competitions & Variety Shows",
    date: "2026-08-05",
    duration: "25:15",
    summary: "An in-depth study on how international talent adapts to Korean television production standards, camera choreography, and live sound mixing constraints.",
    category: "Career Arc & Milestones",
    categorySlug: "career-arc",
    topics: ["Korean TV", "Broadcast Production", "Live Performance", "Media Strategy"],
    keyTakeaways: [
      "Understanding live broadcast sound engineering versus studio mastering",
      "Camera confidence and stage presence adaptations for Korean television",
      "Strategic value of guest appearances on producer-led music programs"
    ],
    chapterNumber: 7
  },
  {
    id: "ai-genre-fusion-lab-case-study",
    title: "Future_Music Originals: AI-Assisted Genre Fusion Lab Workflow",
    date: "2026-08-06",
    duration: "31:20",
    summary: "A transparent walkthrough of Future_Music's creative production arm, demonstrating how AI music generation tools (Suno/Udio) are combined with stem engineering and human arranging.",
    category: "AI Music & Production Lab",
    categorySlug: "ai-production",
    topics: ["AI Music Generation", "Suno Prompts", "Stem Separation", "Genre Fusion"],
    keyTakeaways: [
      "Architecting prompt structure for hybrid genres like Cyberpunk Synth-R&B and Orchestral Lo-Fi",
      "Stem separation workflow for custom EQ, compression, and vocal tuning",
      "Ethical guidelines for clearly labeling AI-assisted releases vs research analysis"
    ],
    chapterNumber: 8
  }
];

/**
 * Where the "Watch" affordance for an episode should point.
 *
 * Falls back to the Future_Music channel when the episode's YouTube ID has not
 * been confirmed, so the link is always valid and never promises a specific
 * video that does not resolve.
 */
export function deepDiveWatchLink(episode: DeepDiveEpisode): {
  href: string;
  label: string;
  isDirect: boolean;
} {
  if (episode.youtubeId) {
    return {
      href: `https://www.youtube.com/watch?v=${episode.youtubeId}`,
      label: "Watch Episode",
      isDirect: true,
    };
  }

  return {
    href: `${DEFAULT_YOUTUBE_URL}/videos`,
    label: "Find on the channel",
    isDirect: false,
  };
}

export function findDeepDive(id: string): DeepDiveEpisode | undefined {
  return deepDives.find((episode) => episode.id === id);
}
