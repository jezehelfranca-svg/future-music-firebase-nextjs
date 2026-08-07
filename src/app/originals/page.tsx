import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { originalReleases } from '@/content/originals';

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

          <div className="disclaimer-block" style={{ marginTop: '2rem', borderColor: 'rgba(112, 0, 255, 0.4)', background: 'rgba(112, 0, 255, 0.05)' }}>
            <p>
              <strong>Creative Production Notice:</strong> All releases under Future_Music Originals are AI-assisted music productions, created using generative audio technology (Suno/Udio) combined with human composition, stem separation, and audio engineering. They are strictly separated from our artist research archives.
            </p>
          </div>

          <div className="originals-grid" style={{ marginTop: '2.5rem' }}>
            {originalReleases.map((item: any, index: number) => (
              <article key={item.slug || index} className="original-card">
                <div className="eyebrow">{item.type}</div>
                <h3>{item.title}</h3>
                <div className="genre-label">{item.genre}</div>
                <p>{item.description}</p>
                <div style={{ marginTop: '1rem', opacity: 0.8, fontSize: '0.88rem' }}>
                  <strong>Creative Concept:</strong> {item.concept}
                </div>
                {item.productionTools && item.productionTools.length > 0 && (
                  <div className="topics" style={{ marginTop: '1.2rem', display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {item.productionTools.map((tool: string, i: number) => (
                      <span key={i} className="pill" style={{ borderColor: 'rgba(255, 255, 255, 0.2)', color: 'var(--gold)' }}>
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
                <div className="release-date-label">Released: {item.releaseDate}</div>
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
