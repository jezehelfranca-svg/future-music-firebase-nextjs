import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { discography } from '@/content/gwyn-dorado';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Discography — Future_Music Research',
  description: 'Discography index for Gwyn Dorado including singles, collaborations, and OST releases.',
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
              Release history spanning soundtrack features, collaboration singles, and studio recordings.
            </p>
          </div>

          <div className="discography-grid" style={{ marginTop: '2.5rem' }}>
            {discography.map((item) => (
              <article key={item.title} className="discography-entry">
                <div className="entry-meta">
                  <span className="pill entry-type">{item.type}</span>
                  <div className="entry-date">{item.releaseDate}</div>
                </div>

                <div>
                  <h3>
                    {item.title}{' '}
                    {item.titleKo && <span className="entry-title-alt">({item.titleKo})</span>}
                  </h3>
                  {item.drama && <p className="entry-drama">OST for drama: {item.drama}</p>}
                  <p>{item.description}</p>

                  {item.platforms.length > 0 && (
                    <div className="discography-platforms">
                      {item.platforms.map((platform) => (
                        <span key={platform}>{platform}</span>
                      ))}
                    </div>
                  )}

                  {item.dossierSlug && (
                    <div style={{ marginTop: '1rem' }}>
                      <Link href={`/gwyn-dorado/${item.dossierSlug}`} className="card-link">
                        Open OST dossier ↗
                      </Link>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          <div className="disclaimer-block" style={{ marginTop: '3rem' }}>
            <p>
              <strong>Independence notice:</strong> {site.disclaimer}
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
