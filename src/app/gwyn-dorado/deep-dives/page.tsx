import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { deepDives } from '@/content/deep-dives';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Deep-Dive Guide — Future_Music Research',
  description: 'Chronological index of Future_Music video essays and research episodes covering Gwyn Dorado\'s career, collaborations, and OST releases.',
};

export default function GwynDeepDivesPage() {
  // All deep dives related to Gwyn Dorado (or general artist research)
  const gwynEpisodes = deepDives.filter(
    (ep) => !ep.relatedArtist || ep.relatedArtist.toLowerCase().includes('gwyn') || ep.category !== 'AI Music & Production Lab'
  );

  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Gwyn Dorado Archive', href: '/gwyn-dorado' },
              { label: 'Deep-Dive Guide' }
            ]}
          />
          
          <div className="page-header">
            <span className="eyebrow">Artist Research Library</span>
            <h1>Gwyn Dorado Deep-Dive Guide</h1>
            <p className="hero-description">
              A chronological index explaining what each Future_Music episode contributes to our understanding of Gwyn Dorado's artistic development, studio collaborations, and OST releases.
            </p>
          </div>

          <div className="episode-grid" style={{ marginTop: '2rem' }}>
            {gwynEpisodes.map((ep) => (
              <article key={ep.id} className="episode-card">
                <div className="release-meta" style={{ marginBottom: '0.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                  <span className="pill">Chapter {ep.chapterNumber}</span>
                  <span className="pill">{ep.category}</span>
                  <span className="pill">{ep.duration}</span>
                  <span className="pill">{ep.date}</span>
                </div>

                <h2 style={{ fontSize: '1.25rem', marginTop: '0.5rem', marginBottom: '0.75rem', lineHeight: '1.4' }}>
                  {ep.title}
                </h2>

                <p className="prose-summary" style={{ fontSize: '0.95rem', opacity: 0.9, lineHeight: '1.6', marginBottom: '1rem' }}>
                  {ep.summary}
                </p>

                {ep.keyTakeaways && ep.keyTakeaways.length > 0 && (
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', borderLeft: '3px solid var(--accent-color, #7000ff)', padding: '0.75rem 1rem', borderRadius: '4px', marginBottom: '1rem' }}>
                    <strong style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.85 }}>Key Analysis Takeaways:</strong>
                    <ul style={{ margin: '0.5rem 0 0 1.25rem', padding: 0, fontSize: '0.88rem', opacity: 0.9 }}>
                      {ep.keyTakeaways.map((takeaway, index) => (
                        <li key={index} style={{ marginBottom: '0.25rem' }}>{takeaway}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="topics" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.25rem' }}>
                  {ep.topics.map((t: string, i: number) => (
                    <span key={i} className="pill" style={{ opacity: 0.85 }}>{t}</span>
                  ))}
                </div>

                <a
                  href={ep.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-primary"
                  style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
                >
                  Watch Episode on YouTube <span aria-hidden="true">↗</span>
                </a>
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
