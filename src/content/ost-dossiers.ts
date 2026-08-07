export type OstDossier = {
  slug: string;
  title: string;
  titleKo: string;
  artist: string;
  drama: string;
  dramaKo: string;
  releaseDate: string;
  label: string;
  platforms: { name: string; url: string }[];
  overview: string;
  performanceContext: string;
  chartObservations: string;
  reception: string;
  relatedEpisodes: { title: string; date: string; youtubeUrl: string; summary: string }[];
  streamingMilestones: { date: string; milestone: string; source?: string }[];
};

export const ostDossiers: OstDossier[] = [
  {
    slug: "light-of-love",
    title: "Light of Love",
    titleKo: "사랑의 빛",
    artist: "Gwyn Dorado",
    drama: "Spring Days Return",
    dramaKo: "봄날이 돌아오다",
    releaseDate: "2026-02-10",
    label: "DramaOST Records",
    platforms: [
      { name: "Spotify", url: "https://open.spotify.com/track/PLACEHOLDER_1" },
      { name: "Apple Music", url: "https://music.apple.com/us/album/PLACEHOLDER_1" }
    ],
    overview: "Released as the primary theme for 'Spring Days Return', 'Light of Love' represents Gwyn Dorado's definitive breakthrough into the mainstream Korean OST market. The track is an uplifting, orchestral pop ballad that relies heavily on her dynamic vocal range and precise emotional delivery. It perfectly captures the drama's themes of renewal and unexpected romance.",
    performanceContext: "The song is frequently utilized during the drama's climactic, emotionally resonant scenes, often accompanying moments of realization between the lead characters. Its swelling string arrangement provides a cinematic backdrop that elevates the on-screen narrative. Live performances of the track have been noted for their faithful reproduction of the studio version's grandeur.",
    chartObservations: "Upon release, 'Light of Love' experienced a rapid ascent on real-time domestic charts, peaking within the Top 10 on Melon and Genie. It maintained a strong presence for several weeks, demonstrating notable resilience during the weekend broadcasts of the drama. Global streaming numbers also showed a steady increase, indicating strong international viewership.",
    reception: "Critical reception was highly positive, with reviewers praising the seamless integration of the vocal performance with the orchestral arrangement. Fans of the drama adopted it as an anthem for the series, driving organic social media trends and cover versions. It solidified Gwyn's reputation as a reliable and expressive OST vocalist.",
    relatedEpisodes: [
      {
        title: "Analyzing the 'Light of Love' Phenomenon",
        date: "2026-03-01",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_A",
        summary: "A deep dive into the production choices and chart trajectory of the hit OST."
      },
      {
        title: "Vocal Techniques in Modern Korean OSTs",
        date: "2026-04-15",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_B",
        summary: "Comparing Gwyn's delivery in 'Light of Love' with contemporary industry standards."
      }
    ],
    streamingMilestones: [
      { date: "2026-02-15", milestone: "1 Million Streams on Spotify", source: "Spotify Charts" },
      { date: "2026-03-10", milestone: "Top 10 Melon Daily Chart" },
      { date: "2026-05-01", milestone: "5 Million Total Streams Across Platforms" }
    ]
  },
  {
    slug: "losing-my-heart",
    title: "Losing My Heart",
    titleKo: "마음을 잃다",
    artist: "Gwyn Dorado",
    drama: "Shadows of the City",
    dramaKo: "도시의 그림자",
    releaseDate: "2026-07-22",
    label: "Urban Soundtracks",
    platforms: [
      { name: "Spotify", url: "https://open.spotify.com/track/PLACEHOLDER_2" },
      { name: "YouTube Music", url: "https://music.youtube.com/watch?v=PLACEHOLDER_2" }
    ],
    overview: "'Losing My Heart' marks a deliberate shift toward a more mature, introspective sound for Gwyn Dorado. Serving as a crucial emotional anchor for the thriller 'Shadows of the City', the track strips back the orchestral grandeur in favor of a sparse, piano-driven arrangement. This minimalist approach places the focus entirely on the raw vulnerability of the vocal performance.",
    performanceContext: "Within the drama, the song is utilized sparingly, reserved for moments of profound grief or internal conflict for the protagonist. This calculated placement enhances its emotional impact, making it a signature auditory cue for the series' darker themes. It showcases a different facet of Gwyn's interpretive skills, requiring restraint and subtle dynamic shifts.",
    chartObservations: "While not experiencing the immediate explosive chart debut of its predecessor, 'Losing My Heart' has demonstrated strong 'sleeper hit' characteristics. Its streaming numbers have grown steadily through word-of-mouth and the drama's increasing critical acclaim. It performs particularly well in late-night listening hours on domestic platforms.",
    reception: "Industry critics have highlighted the track as evidence of Gwyn's growing versatility and maturity as an artist. It has been commended for avoiding melodrama, instead offering a nuanced portrayal of melancholy. The song has resonated strongly with a demographic outside the typical drama-viewing audience.",
    relatedEpisodes: [
      {
        title: "The Shift to Minimalism: 'Losing My Heart'",
        date: "2026-08-01",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_C",
        summary: "Examining the sparse production and vocal restraint in her latest release."
      },
      {
        title: "The 2026 OST Era Evaluated",
        date: "2026-08-10",
        youtubeUrl: "https://www.youtube.com/watch?v=PLACEHOLDER_ID_D",
        summary: "A comprehensive review of her OST releases this year and their career impact."
      }
    ],
    streamingMilestones: [
      { date: "2026-07-29", milestone: "500k Streams First Week" },
      { date: "2026-08-05", milestone: "Added to 'Korean Ballad Essentials' Playlist" },
      { date: "2026-08-15", milestone: "Steady climb in late-night Melon rankings" }
    ]
  }
];
