import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { timeline } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Career Timeline — Gwyn Dorado',
};

export default function TimelinePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": "Career Timeline — Gwyn Dorado",
  };

  return (
    <div className="shell">
      <div className="section">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado', href: '/gwyn-dorado' }, { label: 'Career Timeline' }]} />
        <div className="page-header">
          <h1>Career Timeline</h1>
        </div>

        <div className="timeline-list">
          {timeline.map((event: any, index: number) => (
            <div key={index} className="timeline-item">
              <div className="pill">{event.category}</div>
              <div className="timeline-copy">
                <h2>{event.title}</h2>
                <p><strong>{event.date}</strong></p>
                <p>{event.summary}</p>
                {event.significance && <p><em>{event.significance}</em></p>}
                {event.source && <a href={event.source} target="_blank" rel="noopener noreferrer">Source</a>}
              </div>
            </div>
          ))}
        </div>

        <div className="disclaimer-block">
          <p>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</p>
        </div>
      </div>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
    </div>
  );
}
