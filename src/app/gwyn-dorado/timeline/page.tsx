import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { timeline } from '@/content/gwyn-dorado';
import { site } from '@/content/site';
import { articleJsonLd, jsonLdScript } from '@/lib/structured-data';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Career Timeline — Future_Music Research',
  description: 'A chronological record of Gwyn Dorado\'s career milestones, competitions, releases, and streaming achievements.',
};

const lastReviewed = timeline
  .map((event) => event.lastReviewed)
  .filter((value): value is string => Boolean(value))
  .sort()
  .at(-1);

const structuredData = articleJsonLd({
  headline: 'Career Timeline — Gwyn Dorado',
  description: "Chronological history of Gwyn Dorado's music career.",
  path: '/gwyn-dorado/timeline',
  dateModified: lastReviewed,
});

export default function TimelinePage() {
  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Gwyn Dorado Archive', href: '/gwyn-dorado' },
              { label: 'Career Timeline' }
            ]}
          />

          <div className="page-header">
            <span className="eyebrow">Editorial Chronology</span>
            <h1>Gwyn Dorado Career Timeline</h1>
            <p className="hero-description">
              A chronological overview mapping competition milestones, Korean broadcast entries, CODE KUNST collaborations, and OST releases. Each entry carries its current sourcing status.
            </p>
          </div>

          <div className="timeline-list" style={{ marginTop: '2.5rem' }}>
            {timeline.map((event, index) => (
              <article key={event.id} className="timeline-item">
                <div className="timeline-index">{String(index + 1).padStart(2, '0')}</div>
                <div className="timeline-period">{event.date}</div>
                <div className="timeline-copy">
                  <div className="timeline-tags">
                    <span className="pill">{event.category}</span>
                    {event.scheduled && <span className="pill pill-muted">Scheduled</span>}
                  </div>
                  <h3>{event.title}</h3>
                  <p className="summary">{event.summary}</p>
                  <p className="timeline-significance">
                    <strong>Strategic impact:</strong> {event.significance}
                  </p>
                  {event.source ? (
                    <a
                      href={event.source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link"
                    >
                      {event.source.label} ↗
                    </a>
                  ) : (
                    <p className="source-status">
                      Primary source pending verification
                      {event.lastReviewed ? ` · editorially reviewed ${event.lastReviewed}` : ''}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="disclaimer-block" style={{ marginTop: '3rem' }}>
            <p>
              <strong>Independence notice:</strong> {site.disclaimer} Entries marked
              &ldquo;primary source pending verification&rdquo; are editorial summaries that have not
              yet been matched to a citable primary source, and should not be treated as confirmed
              fact.
            </p>
          </div>
        </div>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(structuredData) }} />
      </div>
    </main>
  );
}
