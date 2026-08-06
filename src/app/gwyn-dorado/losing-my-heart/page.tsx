import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ostDossiers } from '@/content/ost-dossiers';

export const metadata: Metadata = {
  title: 'Losing My Heart — Complete OST Dossier',
  description:
    'Complete Future_Music dossier on “Losing My Heart”, the Gwyn Dorado OST for Shadows of the City.',
};

export default function LosingMyHeartPage() {
  const dossier = ostDossiers.find((d) => d.slug === 'losing-my-heart');

  if (!dossier) return null;

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    "name": dossier.title,
    "byArtist": {
      "@type": "Person",
      "name": dossier.artist
    }
  };

  return (
    <>
      <Header />
      <main className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado', href: '/gwyn-dorado' }, { label: 'Losing My Heart' }]} />
          <div className="page-header">
            <h1>{dossier.title} <span className="eyebrow">{dossier.titleKo}</span></h1>
            <p>Artist: {dossier.artist} | Drama: {dossier.drama}</p>
          </div>

          <div className="dossier-section">
            <h2>Overview</h2>
            <p>{dossier.overview}</p>
          </div>

          <div className="dossier-section">
            <h2>Performance Context</h2>
            <p>{dossier.performanceContext}</p>
          </div>

          <div className="dossier-section">
            <h2>Chart Observations</h2>
            <p>{dossier.chartObservations}</p>
          </div>

          <div className="dossier-section">
            <h2>Reception</h2>
            <p>{dossier.reception}</p>
          </div>

          {dossier.platforms.length > 0 && (
            <div className="dossier-section">
              <h2>Streaming Platforms</h2>
              <ul className="platform-list">
                {dossier.platforms.map((platform) => (
                  <li key={platform.name}>
                    <a href={platform.url} target="_blank" rel="noopener noreferrer">
                      {platform.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {dossier.streamingMilestones.length > 0 && (
            <div className="dossier-section">
              <h2>Streaming Milestones</h2>
              <ul className="milestone-list">
                {dossier.streamingMilestones.map((milestone) => (
                  <li key={`${milestone.date}-${milestone.milestone}`}>
                    <span className="milestone-date">{milestone.date}</span>
                    <span className="milestone-text">
                      {milestone.milestone}
                      {milestone.source ? ` — ${milestone.source}` : ''}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {dossier.relatedEpisodes.length > 0 && (
            <div className="dossier-section">
              <h2>Related Future_Music Episodes</h2>
              <ul className="milestone-list">
                {dossier.relatedEpisodes.map((episode) => (
                  <li key={episode.title}>
                    <span className="milestone-date">{episode.date}</span>
                    <span className="milestone-text">
                      <a href={episode.youtubeUrl} target="_blank" rel="noopener noreferrer">
                        {episode.title}
                      </a>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="disclaimer-block">
            <p>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</p>
          </div>
        </div>
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </>
  );
}
