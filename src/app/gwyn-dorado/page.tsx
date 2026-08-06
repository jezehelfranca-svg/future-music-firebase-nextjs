import Link from 'next/link';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { profile } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Archive',
  description: 'Artist research and archive for Gwyn Dorado.',
};

const archiveSections = [
  { href: '/gwyn-dorado/timeline', title: 'Career Timeline', copy: 'Chronological milestones and career development.' },
  { href: '/gwyn-dorado/discography', title: 'Discography', copy: 'Complete releases and credits.' },
  { href: '/gwyn-dorado/light-of-love', title: 'Light of Love OST', copy: 'Dossier on the hit drama soundtrack.' },
  { href: '/gwyn-dorado/losing-my-heart', title: 'Losing My Heart OST', copy: 'Dossier on the beloved ballad.' },
  { href: '/gwyn-dorado/deep-dives', title: 'Deep-Dive Guide', copy: 'Future_Music video essays and analysis.' },
];

export default function GwynDoradoArchive() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Gwyn Dorado"
  };

  return (
    <>
      <Header />
      <main className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado' }]} />
          <div className="page-header">
            <p className="eyebrow">Artist Research</p>
            <h1>Gwyn Dorado</h1>
          </div>

          <div className="prose">
            <p>{profile.introduction}</p>
          </div>

          <div className="archive-card-grid">
            {archiveSections.map((section) => (
              <Link key={section.href} href={section.href} className="archive-card">
                <h2>{section.title}</h2>
                <p>{section.copy}</p>
                <span className="card-link">
                  Open <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="section-heading">
            <h2>Korean Career</h2>
          </div>
          <div className="prose">
            <p>{profile.koreaCareer}</p>
          </div>

          <div className="section-heading">
            <h2>Artistic Identity</h2>
          </div>
          <div className="prose">
            <p>{profile.artisticIdentity}</p>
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
