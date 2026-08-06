import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { ostDossiers } from '@/content/ost-dossiers';

export const metadata: Metadata = {
  title: 'Losing My Heart — Complete OST Dossier',
};

export default function LosingMyHeartPage() {
  const dossier = ostDossiers.find((d: any) => d.slug === 'losing-my-heart');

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
    <div className="shell">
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

        {dossier.platforms && (
          <div className="dossier-section">
            <h2>Streaming Platforms</h2>
            <div className="platform-list">
              {dossier.platforms.map((p: any, i: number) => (
                <a key={i} href={p.url} target="_blank" rel="noopener noreferrer" className="button">
                  {p.name}
                </a>
              ))}
            </div>
          </div>
        )}

        {dossier.streamingMilestones && (
          <div className="dossier-section">
            <h2>Streaming Milestones</h2>
            <ul className="milestone-list">
              {dossier.streamingMilestones.map((m: any, i: number) => (
                <li key={i}><strong>{m.date}:</strong> {m.milestone} ({m.platform})</li>
              ))}
            </ul>
          </div>
        )}

        {dossier.relatedEpisodes && (
          <div className="dossier-section">
            <h2>Related Future_Music Episodes</h2>
            <ul>
              {dossier.relatedEpisodes.map((ep: any, i: number) => (
                <li key={i}><a href={ep.youtubeUrl} target="_blank" rel="noopener noreferrer">{ep.title}</a></li>
              ))}
            </ul>
          </div>
        )}

        <div className="disclaimer-block">
          <p>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</p>
        </div>
      </div>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </div>
  );
}
