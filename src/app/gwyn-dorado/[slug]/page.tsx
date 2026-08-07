import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { findDeepDive } from '@/content/deep-dives';
import { ostDossiers, findOstDossier } from '@/content/ost-dossiers';
import { site } from '@/content/site';
import { jsonLdScript, musicRecordingJsonLd } from '@/lib/structured-data';

type PageProps = { params: Promise<{ slug: string }> };

/** Static export: only the slugs listed here are emitted, and nothing else resolves. */
export const dynamicParams = false;

export function generateStaticParams() {
  return ostDossiers.map((dossier) => ({ slug: dossier.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const dossier = findOstDossier(slug);

  if (!dossier) {
    return { title: 'OST dossier not found' };
  }

  return {
    title: `${dossier.title} — Complete OST Dossier`,
    description: `Research dossier for the ${dossier.title} OST by ${dossier.artist}: drama context, chart observations, reception, and related deep dives.`,
    alternates: { canonical: `/gwyn-dorado/${dossier.slug}` },
  };
}

export default async function OstDossierPage({ params }: PageProps) {
  const { slug } = await params;
  const dossier = findOstDossier(slug);

  if (!dossier) {
    notFound();
  }

  const structuredData = musicRecordingJsonLd({
    name: dossier.title,
    artist: dossier.artist,
    inAlbum: `${dossier.drama} OST`,
    datePublished: dossier.releaseDate,
    path: `/gwyn-dorado/${dossier.slug}`,
  });

  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Gwyn Dorado Archive', href: '/gwyn-dorado' },
              { label: `${dossier.title} OST` }
            ]}
          />

          <div className="page-header">
            <span className="eyebrow">Soundtrack Dossier</span>
            <h1>
              {dossier.title} ({dossier.titleKo})
            </h1>
            <p className="hero-description">
              Released on {dossier.releaseDate} under {dossier.label}. Featured in drama{' '}
              <em>{dossier.drama}</em> ({dossier.dramaKo}).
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
            <h2>Soundtrack Context &amp; Production</h2>
            <p>{dossier.overview}</p>
          </div>

          <div className="dossier-section">
            <span className="eyebrow">Performance Context</span>
            <h2>Vocal Arrangement &amp; Scene Integration</h2>
            <p>{dossier.performanceContext}</p>
          </div>

          <div className="dossier-section">
            <span className="eyebrow">Analytics</span>
            <h2>Chart Observations &amp; Streaming Velocity</h2>
            <p>{dossier.chartObservations}</p>
          </div>

          <div className="dossier-section">
            <span className="eyebrow">Reception</span>
            <h2>Critical &amp; Listener Reception</h2>
            <p>{dossier.reception}</p>
          </div>

          {dossier.platforms.length > 0 && (
            <div className="dossier-section">
              <span className="eyebrow">Platforms</span>
              <h2>Streaming Availability</h2>
              <ul className="platform-list">
                {dossier.platforms.map((platform) => (
                  <li key={platform.name}>
                    {platform.url ? (
                      <a href={platform.url} target="_blank" rel="noopener noreferrer">
                        {platform.name} ↗
                      </a>
                    ) : (
                      <span className="platform-pending">
                        {platform.name} <small>— official link pending confirmation</small>
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {dossier.streamingMilestones.length > 0 && (
            <div className="dossier-section">
              <span className="eyebrow">Timeline</span>
              <h2>Streaming &amp; Chart Milestones</h2>
              <ul className="milestone-list">
                {dossier.streamingMilestones.map((milestone) => (
                  <li key={`${milestone.date}-${milestone.milestone}`}>
                    <span className="milestone-date">{milestone.date}</span>
                    <span className="milestone-text">
                      {milestone.milestone}{' '}
                      {milestone.source ? (
                        <small>({milestone.source})</small>
                      ) : (
                        <small>(source pending)</small>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {dossier.relatedEpisodes.length > 0 && (
            <div className="dossier-section">
              <span className="eyebrow">Commentary</span>
              <h2>Related Deep Dives</h2>
              <ul className="milestone-list">
                {dossier.relatedEpisodes.map((episode) => {
                  const published = episode.episodeId ? findDeepDive(episode.episodeId) : undefined;
                  return (
                    <li key={episode.title}>
                      <span className="milestone-date">{episode.date}</span>
                      <span className="milestone-text">
                        {published ? (
                          <Link href={`/deep-dives#${published.categorySlug}`}>{episode.title}</Link>
                        ) : (
                          episode.title
                        )}
                        <br />
                        <small>{episode.summary}</small>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="disclaimer-block" style={{ marginTop: '3rem' }}>
            <p>
              <strong>Independence notice:</strong> {site.disclaimer} Chart and streaming figures on
              this page are Future_Music research summaries; entries marked &ldquo;source
              pending&rdquo; are not yet backed by a citable primary source.
            </p>
          </div>
        </div>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(structuredData) }}
        />
      </div>
    </main>
  );
}
