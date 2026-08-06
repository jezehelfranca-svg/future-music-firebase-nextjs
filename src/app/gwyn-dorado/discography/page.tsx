import Link from 'next/link';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { discography } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Discography — Gwyn Dorado',
  description: 'Releases, OSTs, collaborations, and covers credited to Gwyn Dorado.',
};

const dossierSlugs = new Set(['light-of-love', 'losing-my-heart']);

export default function DiscographyPage() {
  return (
    <>
      <Header />
      <main className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado', href: '/gwyn-dorado' }, { label: 'Discography' }]} />
          <div className="page-header">
            <h1>Discography</h1>
          </div>

          <div className="archive-card-grid">
            {discography.map((entry) => {
              const slug = entry.title.toLowerCase().replace(/\s+/g, '-');
              const hasDossier = entry.type === 'OST' && dossierSlugs.has(slug);
              const cardContent = (
                <>
                  <span className="pill">{entry.type}</span>
                  <h2>{entry.title}</h2>
                  {entry.releaseDate && <p><strong>{entry.releaseDate}</strong></p>}
                  <p>{entry.description}</p>
                  {entry.platforms.length > 0 && (
                    <div className="discography-platforms">
                      {entry.platforms.map((platform) => (
                        <span key={platform}>{platform}</span>
                      ))}
                    </div>
                  )}
                </>
              );

              return hasDossier ? (
                <Link key={entry.title} href={`/gwyn-dorado/${slug}`} className="archive-card">
                  {cardContent}
                  <span className="card-link">
                    Read the dossier <span aria-hidden="true">↗</span>
                  </span>
                </Link>
              ) : (
                <div key={entry.title} className="archive-card">
                  {cardContent}
                </div>
              );
            })}
          </div>

          <div className="disclaimer-block">
            <p>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
