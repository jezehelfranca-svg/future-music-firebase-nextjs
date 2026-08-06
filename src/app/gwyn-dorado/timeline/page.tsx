import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { timeline } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Career Timeline — Gwyn Dorado',
  description:
    'A sourced chronology of Gwyn Dorado’s career milestones, releases, collaborations, and appearances.',
};

export default function TimelinePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Career Timeline — Gwyn Dorado",
  };

  const events = [...timeline].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <>
      <Header />
      <main className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado', href: '/gwyn-dorado' }, { label: 'Career Timeline' }]} />
          <div className="page-header">
            <h1>Career Timeline</h1>
          </div>

          <div className="timeline-list">
            {events.map((event, index) => (
              <article key={event.id} className="timeline-item">
                <div className="timeline-index">{String(index + 1).padStart(2, '0')}</div>
                <div className="timeline-period">{event.date}</div>
                <div className="timeline-copy">
                  <span className="pill">{event.category}</span>
                  <h2>{event.title}</h2>
                  <p>{event.summary}</p>
                  <p><em>{event.significance}</em></p>
                  {event.sourceUrl && (
                    <p>
                      <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer">
                        Source: {event.sourceLabel ?? event.sourceUrl}
                      </a>
                    </p>
                  )}
                  {event.lastVerified && (
                    <p className="timeline-verified">Last verified {event.lastVerified}</p>
                  )}
                </div>
              </article>
            ))}
          </div>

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
