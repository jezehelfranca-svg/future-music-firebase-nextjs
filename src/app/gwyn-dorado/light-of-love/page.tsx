import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { ostDossiers } from '@/content/ost-dossiers';

export const metadata: Metadata = {
  title: 'Light of Love — Complete OST Dossier',
  description: 'Exhaustive research dossier for Light of Love OST by Gwyn Dorado. Covers drama context, chart metrics, reception, and deep dives.',
};

export default function LightOfLovePage() {
  const dossier = ostDossiers.find((d) => d.slug === 'light-of-love');

  if (!dossier) {
    return <div>Dossier not found</div>;
  }

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    "name": dossier.title,
    "byArtist": {
      "@type": "MusicGroup",
      "name": dossier.artist
    },
    "datePublished": dossier.releaseDate
  };

  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Gwyn Dorado Archive', href: '/gwyn-dorado' },
              { label: 'Light of Love OST' }
            ]}
          />

          <div className="page-header">
            <span className="eyebrow">Soundtrack Dossier</span>
            <h1>{dossier.title} ({dossier.titleKo})</h1>
            <p className="hero-description">
              Released on {dossier.releaseDate} under {dossier.label}. Featured in drama <em>{dossier.drama}</em> ({dossier.dramaKo}).
            </p>
          </div>

          <div className="dossier-meta">
            <div className="dossier-meta-item">
              <span className="meta-label">Artist</span>
              <span className="meta-value">{dossier.artist}</span>
            </div>
            <div className="dossier-meta-item">
              <span className="meta-label">Drama</span>
              <span className="meta-value">{dossier.drama}</span>
            </div>
            <div className="dossier-meta-item">
              <span className="meta-label">Release Date</span>
              <span className="meta-value">{dossier.releaseDate}</span>
            </div>
            <div className="dossier-meta-item">
              <span className="meta-label">Label</span>
              <span className="meta-value">{dossier.label}</span>
            </div>
          </div>

          <div className="dossier-section">
            <span className="eyebrow">Overview</span>
            <h2>Soundtrack Context & Production</h2>
            <p>{dossier.overview}</p>
          </div>

          <div className="dossier-section">
            <span className="eyebrow">Performance Context</span>
            <h2>Vocal Arrangement & Scene Integration</h2>
            <p>{dossier.performanceContext}</p>
          </div>

          <div className="dossier-section">
            <span className="eyebrow">Analytics</span>
            <h2>Chart Observations & Streaming Velocity</h2>
            <p>{dossier.chartObservations}</p>
          </div>

          <div className="dossier-section">
            <span className="eyebrow">Reception</span>
            <h2>Critical & Listener Reception</h2>
            <p>{dossier.reception}</p>
          </div>

          {dossier.platforms && dossier.platforms.length > 0 && (
            <div className="dossier-section">
              <span className="eyebrow">Platforms</span>
              <h2>Official Streaming Links</h2>
              <ul className="platform-list">
                {dossier.platforms.map((p, i) => (
                  <li key={i}>
                    <a href={p.url} target="_blank" rel="noopener noreferrer">
                      {p.name} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {dossier.streamingMilestones && dossier.streamingMilestones.length > 0 && (
            <div className="dossier-section">
              <span className="eyebrow">Timeline</span>
              <h2>Streaming & Chart Milestones</h2>
              <ul className="milestone-list">
                {dossier.streamingMilestones.map((m, i) => (
                  <li key={i}>
                    <span className="milestone-date">{m.date}</span>
                    <span className="milestone-text">
                      {m.milestone} {m.source && <small>({m.source})</small>}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="disclaimer-block" style={{ marginTop: '3rem' }}>
            <p>
              <strong>Independence notice:</strong> Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.
            </p>
          </div>
        </div>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </div>
    </main>
  );
}
