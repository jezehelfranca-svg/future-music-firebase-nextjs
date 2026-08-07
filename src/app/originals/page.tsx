import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { originalReleases } from '@/content/originals';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Future_Music Originals — AI Music & Creative Production',
  description: 'AI-assisted music releases, genre-fusion experiments, visual albums, and production notes by Future_Music.',
};

export default function OriginalsPage() {
  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Originals' }]} />

          <div className="page-header">
            <span className="eyebrow">Creative Production Arm</span>
            <h1>Future_Music Originals</h1>
            <p className="hero-description">
              AI-assisted compositions, genre-fusion experiments, visual albums, and sound engineering notes.
            </p>
          </div>

          <div className="disclaimer-block notice-production">
            <p>
              <strong>Creative production notice:</strong> All releases under Future_Music Originals
              are AI-assisted music productions, created using generative audio technology combined
              with human composition, stem separation, and audio engineering. They are strictly
              separated from our artist research archives.
            </p>
          </div>

          <div className="originals-grid" style={{ marginTop: '2.5rem' }}>
            {originalReleases.map((item) => (
              <article key={item.slug} className="original-card">
                <div className="eyebrow">{item.type}</div>
                <h3>{item.title}</h3>
                <div className="genre-label">{item.genre}</div>
                <p>{item.description}</p>
                <p className="original-concept">
                  <strong>Creative concept:</strong> {item.concept}
                </p>

                {item.productionTools.length > 0 && (
                  <div className="episode-topics">
                    {item.productionTools.map((tool) => (
                      <span key={tool} className="pill pill-inverse">
                        {tool}
                      </span>
                    ))}
                  </div>
                )}

                {item.streamingLinks.length > 0 && (
                  <div className="original-links">
                    {item.streamingLinks.map((link) => (
                      <a
                        key={link.platform}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.platform} ↗
                      </a>
                    ))}
                  </div>
                )}

                <div className="release-date-label">Released: {item.releaseDate}</div>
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
