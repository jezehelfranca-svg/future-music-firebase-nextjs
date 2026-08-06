import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { discography } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Discography — Future_Music Research',
  description: 'Complete sourced discography index for Gwyn Dorado including singles, collaborations, and OST releases.',
};

export default function DiscographyPage() {
  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Gwyn Dorado Archive', href: '/gwyn-dorado' },
              { label: 'Discography' }
            ]}
          />

          <div className="page-header">
            <span className="eyebrow">Release Catalog</span>
            <h1>Gwyn Dorado Discography</h1>
            <p className="hero-description">
              Verified release history spanning soundtrack features, collaboration singles, and studio recordings.
            </p>
          </div>

          <div className="discography-grid" style={{ marginTop: '2.5rem' }}>
            {discography.map((item: any, index: number) => (
              <article key={index} className="discography-entry">
                <div className="entry-meta">
                  <span className="pill entry-type">{item.type}</span>
                  <div className="entry-date">{item.releaseDate}</div>
                </div>

                <div>
                  <h3>
                    {item.title} {item.titleKo && <span style={{ opacity: 0.7, fontSize: '1.1rem' }}>({item.titleKo})</span>}
                  </h3>
                  {item.drama && (
                    <p style={{ margin: '0.4rem 0', fontWeight: 600, color: 'var(--coral)' }}>
                      OST for Drama: {item.drama}
                    </p>
                  )}
                  <p>{item.description}</p>

                  {item.platforms && item.platforms.length > 0 && (
                    <div className="discography-platforms">
                      {item.platforms.map((p: string, i: number) => (
                        <span key={i}>{p}</span>
                      ))}
                    </div>
                  )}

                  {item.type === 'OST' && (
                    <div style={{ marginTop: '1rem' }}>
                      <Link
                        href={item.title.toLowerCase().includes('light') ? '/gwyn-dorado/light-of-love' : '/gwyn-dorado/losing-my-heart'}
                        className="card-link"
                      >
                        Open OST Dossier ↗
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="disclaimer-block" style={{ marginTop: '3rem' }}>
            <p>
              <strong>Independence notice:</strong> Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
