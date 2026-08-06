import Link from 'next/link';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { profile } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Archive',
  description: 'Artist research and archive for Gwyn Dorado.',
};

export default function GwynDoradoArchive() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Gwyn Dorado"
  };

  const renderText = (text: any) => {
    if (Array.isArray(text)) {
      return text.map((p, i) => <p key={i}>{p}</p>);
    }
    return <p>{text}</p>;
  };

  return (
    <div className="shell">
      <div className="section">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado' }]} />
        <div className="page-header">
          <p className="eyebrow">Artist Research</p>
          <h1>Gwyn Dorado</h1>
        </div>

        <div className="prose">
          {renderText(profile.introduction)}
        </div>

        <div className="archive-card-grid">
          <Link href="/gwyn-dorado/timeline" className="archive-card">
            <h2>Career Timeline</h2>
            <p>Chronological milestones and career development.</p>
          </Link>
          <Link href="/gwyn-dorado/discography" className="archive-card">
            <h2>Discography</h2>
            <p>Complete releases and credits.</p>
          </Link>
          <Link href="/gwyn-dorado/light-of-love" className="archive-card">
            <h2>Light of Love OST</h2>
            <p>Dossier on the hit drama soundtrack.</p>
          </Link>
          <Link href="/gwyn-dorado/losing-my-heart" className="archive-card">
            <h2>Losing My Heart OST</h2>
            <p>Dossier on the beloved ballad.</p>
          </Link>
          <Link href="/gwyn-dorado/deep-dives" className="archive-card">
            <h2>Deep-Dive Guide</h2>
            <p>Future_Music video essays and analysis.</p>
          </Link>
        </div>

        <div className="section-heading">
          <h2>Korean Career</h2>
        </div>
        <div className="prose">
          {renderText(profile.koreaCareer)}
        </div>

        <div className="section-heading">
          <h2>Artistic Identity</h2>
        </div>
        <div className="prose">
          {renderText(profile.artisticIdentity)}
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
