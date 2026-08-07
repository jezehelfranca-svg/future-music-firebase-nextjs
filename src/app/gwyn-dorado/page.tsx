import Link from 'next/link';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { profile } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Archive — Future_Music Artist Research',
  description: 'Chronological timeline, discography index, OST dossiers, and deep-dive analysis of Gwyn Dorado\'s music journey.',
};

export default function GwynDoradoArchive() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Gwyn Dorado",
    "description": "Filipino-Korean singer-songwriter and OST vocalist.",
    "url": "https://future-music.web.app/gwyn-dorado"
  };

  const renderText = (text: any) => {
    if (Array.isArray(text)) {
      return text.map((p, i) => <p key={i}>{p}</p>);
    }
    return <p>{text}</p>;
  };

  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado Archive' }]} />
          
          <div className="page-header">
            <span className="eyebrow">Artist Research Section</span>
            <h1>Gwyn Dorado Archive</h1>
            <p className="hero-description">
              A sourced record of Gwyn Dorado's career trajectory, television competition origins, CODE KUNST collaborations, and OST releases.
            </p>
          </div>

          <div className="prose" style={{ marginTop: '2.5rem' }}>
            {renderText(profile.introduction)}
          </div>

          <div className="section-heading" style={{ marginTop: '3.5rem', marginBottom: '1.5rem' }}>
            <span className="eyebrow">Archive Sections</span>
            <h2>Exploration Directory</h2>
          </div>

          <div className="archive-card-grid">
            <Link href="/gwyn-dorado/timeline" className="archive-card">
              <span className="eyebrow">Chronology</span>
              <h3>Career Timeline</h3>
              <p>Sourced timeline covering early foundations, Korean competitions, and OST milestones.</p>
              <span className="card-link">View Timeline ↗</span>
            </Link>
            <Link href="/gwyn-dorado/discography" className="archive-card">
              <span className="eyebrow">Releases</span>
              <h3>Discography</h3>
              <p>Discography index with credits, streaming platforms, and dossier links.</p>
              <span className="card-link">View Releases ↗</span>
            </Link>
            <Link href="/gwyn-dorado/light-of-love" className="archive-card">
              <span className="eyebrow">OST Dossier</span>
              <h3>Light of Love</h3>
              <p>Complete dossier on performance context, drama synergy, and chart metrics.</p>
              <span className="card-link">Read Dossier ↗</span>
            </Link>
            <Link href="/gwyn-dorado/losing-my-heart" className="archive-card">
              <span className="eyebrow">OST Dossier</span>
              <h3>Losing My Heart</h3>
              <p>Analysis of ballad vocal restraint, minimal instrumentation, and reception.</p>
              <span className="card-link">Read Dossier ↗</span>
            </Link>
            <Link href="/gwyn-dorado/deep-dives" className="archive-card">
              <span className="eyebrow">Commentary</span>
              <h3>Deep-Dive Guide</h3>
              <p>Chronological index of Future_Music video essays and analysis episodes.</p>
              <span className="card-link">Explore Guide ↗</span>
            </Link>
          </div>

          <div className="dossier-section" style={{ marginTop: '2rem' }}>
            <span className="eyebrow">Korea Chapter</span>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', margin: '0.5rem 0 1.25rem' }}>Korean Career & Adaptation</h2>
            <div className="prose">
              {renderText(profile.koreaCareer)}
            </div>
          </div>

          <div className="dossier-section">
            <span className="eyebrow">Musicality</span>
            <h2 style={{ fontFamily: 'Georgia, serif', fontSize: '2rem', margin: '0.5rem 0 1.25rem' }}>Artistic Identity</h2>
            <div className="prose">
              {renderText(profile.artisticIdentity)}
            </div>
          </div>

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
