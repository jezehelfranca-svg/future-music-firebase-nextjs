import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { timeline } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Career Timeline — Future_Music Research',
  description: 'A sourced chronological record of Gwyn Dorado\'s career milestones, competitions, releases, and streaming achievements.',
};

export default function TimelinePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Career Timeline — Gwyn Dorado",
    "description": "Chronological history of Gwyn Dorado's music career.",
    "publisher": {
      "@type": "Organization",
      "name": "Future_Music"
    }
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
              { label: 'Career Timeline' }
            ]}
          />
          
          <div className="page-header">
            <span className="eyebrow">Sourced Chronology</span>
            <h1>Gwyn Dorado Career Timeline</h1>
            <p className="hero-description">
              Verified chronological overview mapping competition milestones, Korean broadcast entries, CODE KUNST collaborations, and OST releases.
            </p>
          </div>

          <div className="timeline-list" style={{ marginTop: '2.5rem' }}>
            {timeline.map((event: any, index: number) => (
              <article key={event.id || index} className="timeline-item">
                <div className="timeline-index">{String(index + 1).padStart(2, '0')}</div>
                <div className="timeline-period">{event.date}</div>
                <div className="timeline-copy">
                  <span className="pill">{event.category}</span>
                  <h3>{event.title}</h3>
                  <p className="summary">{event.summary}</p>
                  {event.significance && (
                    <p style={{ marginTop: '0.6rem', fontSize: '0.9rem', fontStyle: 'italic', opacity: 0.85 }}>
                      <strong>Strategic Impact:</strong> {event.significance}
                    </p>
                  )}
                  {event.sourceUrl && (
                    <a
                      href={event.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-link"
                      style={{ marginTop: '0.75rem', display: 'inline-flex' }}
                    >
                      {event.sourceLabel || 'Verified Source'} ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="disclaimer-block" style={{ marginTop: '3rem' }}>
            <p>
              <strong>Independence notice:</strong> Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist. All entries are verified against primary sources prior to publication.
            </p>
          </div>
        </div>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </div>
    </main>
  );
}
