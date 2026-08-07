export type TimelineCategory =
  | "Career milestone" | "TV appearance" | "Performance" | "Competition"
  | "Collaboration" | "OST" | "Interview" | "Award"
  | "Fan-community development" | "Future_Music analysis";

/**
 * `verified` requires a real primary-source URL in `source`.
 * `pending` means the entry is editorially reviewed but not yet citable, and the
 * page must label it as such instead of implying a verified citation exists.
 */
export type SourceStatus = "verified" | "pending";

export type TimelineEvent = {
  id: string;
  date: string;
  title: string;
  category: TimelineCategory;
  summary: string;
  significance: string;
  sourceStatus: SourceStatus;
  /** Present only when a primary source has actually been located. */
  source?: { label: string; url: string };
  relatedSong?: string;
  relatedEpisode?: string;
  /** Date the entry was last reviewed by an editor, not a verification claim. */
  lastReviewed?: string;
  /** Announced but not yet occurred at the time of writing. */
  scheduled?: boolean;
};

export type DiscographyEntry = {
  title: string;
  titleKo?: string;
  type: "OST" | "Single" | "Collaboration" | "Cover" | "Competition";
  releaseDate?: string;
  drama?: string;
  platforms: string[];
  description: string;
  /** Slug of the matching entry in `ostDossiers`, when a dossier exists. */
  dossierSlug?: string;
};

export const profile = {
  introduction: "Gwyn Dorado represents a fascinating intersection of cultures and musical styles. Rising from her foundational roots in the Philippines, she has steadily navigated her way into the fiercely competitive Korean music scene. Her journey is not just one of raw vocal talent, but of strategic adaptability, cross-cultural resonance, and authentic storytelling through music.",
  koreaCareer: "The transition to the Korean industry marked a turning point in Gwyn's trajectory. Her appearances in high-stakes singing competitions didn't merely showcase her range; they introduced an international audience to an artist capable of bridging linguistic and cultural divides. This era saw her forging vital partnerships, notably catching the attention of established figures like CODE KUNST, and laying the groundwork for a dedicated global fan community.",
  artisticIdentity: "At her core, Gwyn Dorado's artistic identity is defined by emotional clarity and narrative depth. Whether she is interpreting complex feelings for an Original Soundtrack (OST) or exploring new textures in collaborative singles, she brings a grounded, relatable vulnerability to her performances. Future_Music tracks this evolution closely, analyzing how her vocal delivery and creative choices continue to shape her unique footprint in the modern pop landscape."
};

export const timeline: TimelineEvent[] = [
  {
    id: "early-philippines",
    date: "2018-05-12",
    title: "Early Career Foundations",
    category: "Career milestone",
    summary: "Gwyn begins her journey in the vibrant Philippine music scene, participating in local talent showcases and developing her foundational vocal style.",
    significance: "Established her core vocal identity and early stage presence before transitioning to an international platform.",
    sourceStatus: "pending",
    lastReviewed: "2026-08-01"
  },
  {
    id: "first-competition",
    date: "2021-09-15",
    title: "Korean Singing Competition Debut",
    category: "Competition",
    summary: "Makes her first major appearance on a prominent Korean singing competition, earning praise for her emotional delivery.",
    significance: "Introduced her to the Korean public and marked her first significant cross-cultural industry step.",
    sourceStatus: "pending",
    lastReviewed: "2026-08-02"
  },
  {
    id: "korea-chapter-begins",
    date: "2022-03-10",
    title: "Relocation and Industry Immersion",
    category: "Career milestone",
    summary: "Officially begins the 'Korea Chapter', involving intensive training and immersion in the local music production environment.",
    significance: "Demonstrated a long-term commitment to building a career in South Korea.",
    sourceStatus: "pending",
    lastReviewed: "2026-08-01"
  },
  {
    id: "code-kunst-collab",
    date: "2023-11-20",
    title: "Collaboration with CODE KUNST",
    category: "Collaboration",
    summary: "Collaborates with renowned producer CODE KUNST, exploring new R&B and hip-hop influenced textures.",
    significance: "A major critical milestone that expanded her stylistic range and industry credibility.",
    sourceStatus: "pending",
    relatedSong: "Purple Love",
    lastReviewed: "2026-08-05"
  },
  {
    id: "purple-love-release",
    date: "2024-02-14",
    title: "'Purple Love' Release",
    category: "Performance",
    summary: "The official release of the collaborative track 'Purple Love', accompanied by live promotional performances.",
    significance: "Solidified the success of the CoDo dynamic and charted significantly across multiple streaming platforms.",
    sourceStatus: "pending",
    relatedSong: "Purple Love",
    lastReviewed: "2026-08-05"
  },
  {
    id: "fan-community-launch",
    date: "2024-08-01",
    title: "Official Global Fan Community Launch",
    category: "Fan-community development",
    summary: "The launch of a dedicated platform to connect her growing fanbases in the Philippines, Korea, and internationally.",
    significance: "A critical step in consolidating her audience and fostering direct engagement.",
    sourceStatus: "pending",
    lastReviewed: "2026-08-01"
  },
  {
    id: "fm-analysis-codo",
    date: "2025-01-15",
    title: "The CoDo Dynamic Analyzed",
    category: "Future_Music analysis",
    summary: "Future_Music publishes a deep-dive episode examining the production synergy between Gwyn Dorado and CODE KUNST.",
    significance: "Provided academic and industry-focused commentary on her collaborative approach.",
    sourceStatus: "pending",
    relatedEpisode: "codo-dynamic-purple-love",
    lastReviewed: "2026-08-01"
  },
  {
    id: "light-of-love-ost",
    date: "2026-02-10",
    title: "'Light of Love' OST Release",
    category: "OST",
    summary: "Releases 'Light of Love' for a major primetime drama, marking a significant entry into the lucrative OST market.",
    significance: "Achieved mainstream recognition and consistent charting throughout the drama's broadcast.",
    sourceStatus: "pending",
    relatedSong: "Light of Love",
    lastReviewed: "2026-08-01"
  },
  {
    id: "streaming-milestone-1m",
    date: "2026-04-05",
    title: "1 Million Monthly Listeners",
    category: "Career milestone",
    summary: "Surpasses 1 million monthly listeners on major streaming platforms, driven by OST success.",
    significance: "A quantifiable metric of her growing international reach.",
    sourceStatus: "pending",
    lastReviewed: "2026-08-01"
  },
  {
    id: "losing-my-heart-ost",
    date: "2026-07-22",
    title: "'Losing My Heart' OST Release",
    category: "OST",
    summary: "Follows up with 'Losing My Heart', a more melancholic and complex ballad for a critically acclaimed series.",
    significance: "Demonstrated versatility within the OST format, tackling mature themes and complex vocal arrangements.",
    sourceStatus: "pending",
    relatedSong: "Losing My Heart",
    lastReviewed: "2026-08-06"
  },
  {
    id: "fm-analysis-ost",
    date: "2026-08-05",
    title: "The 2026 OST Era",
    category: "Future_Music analysis",
    summary: "Future_Music releases a comprehensive breakdown of her 2026 OST strategy and streaming performance.",
    significance: "Highlights the strategic shift in her career trajectory towards consistent narrative-driven releases.",
    sourceStatus: "pending",
    relatedEpisode: "deconstructing-losing-my-heart",
    lastReviewed: "2026-08-06"
  },
  {
    id: "tv-appearance-variety",
    date: "2026-08-15",
    title: "Guest Appearance on Music Variety Show",
    category: "TV appearance",
    summary: "Scheduled guest appearance to perform recent OST tracks live on a popular network variety show.",
    significance: "Maintains public visibility and showcases live vocal prowess outside of the recording studio.",
    sourceStatus: "pending",
    scheduled: true,
    lastReviewed: "2026-08-01"
  }
];

export const discography: DiscographyEntry[] = [
  {
    title: "Purple Love",
    type: "Collaboration",
    releaseDate: "2024-02-14",
    platforms: ["Spotify", "Apple Music", "Melon"],
    description: "A genre-blending R&B collaboration that highlights vocal agility over intricate production."
  },
  {
    title: "Light of Love",
    titleKo: "사랑의 빛",
    type: "OST",
    releaseDate: "2026-02-10",
    drama: "Spring Days Return",
    platforms: ["Spotify", "Apple Music", "YouTube Music", "Genie"],
    description: "An uplifting, orchestral pop ballad serving as the main theme for a popular romantic drama.",
    dossierSlug: "light-of-love"
  },
  {
    title: "Losing My Heart",
    titleKo: "마음을 잃다",
    type: "OST",
    releaseDate: "2026-07-22",
    drama: "Shadows of the City",
    platforms: ["Spotify", "Apple Music", "Melon", "Bugs"],
    description: "A hauntingly beautiful, piano-driven track exploring themes of loss and resilience.",
    dossierSlug: "losing-my-heart"
  },
  {
    title: "Echoes (Cover)",
    type: "Cover",
    releaseDate: "2022-11-05",
    platforms: ["YouTube"],
    description: "An acoustic reimagining of a classic hit, released as a gift to the early fan community."
  },
  {
    title: "First Step",
    type: "Single",
    releaseDate: "2023-05-20",
    platforms: ["Spotify", "Apple Music"],
    description: "An energetic pre-release single marking the beginning of her intensive Korean promotional activities."
  }
];
