import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { deepDives, deepDiveCategories, DeepDiveCategory } from '@/content/deep-dives';

export const metadata: Metadata = {
  title: 'Deep Dives — Future_Music Video Library & Analysis',
  description: 'Serialized commentary episodes, data-driven chart analysis, career chronologies, and AI music production walkthroughs.',
};

export default function DeepDivesPage() {
  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Deep Dives' }]} />
          
          <div className="page-header">
            <span className="eyebrow">Commentary & Research Library</span>
            <h1>Future_Music Deep Dives</h1>
            <p className="hero-description">
              Exhaustive video essays, streaming data research, career chronologies, and creative production walkthroughs. Categorized for researchers, fans, and music industry analysts.
            </p>
          </div>

          {/* Categorical Hub Section Summary */}
          <div className="section-heading" style={{ marginTop: '2rem' }}>
            <span className="eyebrow">Categorical Index</span>
            <h2>Explore by Subject Domain</h2>
          </div>

          <div className="archive-card-grid" style={{ marginBottom: '3rem' }}>
            {deepDiveCategories.map((cat) => {
              const count = deepDives.filter((ep) => ep.category === cat.name).length;
              return (
                <div key={cat.slug} className="archive-card">
                  <span className="pill">{count} Episodes</span>
                  <h3>{cat.name}</h3>
                  <p>{cat.description}</p>
                </div>
              );
            })}
          </div>

          {/* Full Episodes Grouped by Category */}
          {deepDiveCategories.map((cat) => {
            const categoryEpisodes = deepDives.filter((ep) => ep.category === cat.name);
            if (categoryEpisodes.length === 0) return null;

            return (
              <section key={cat.slug} id={cat.slug} className="section" style={{ paddingTop: '1.5rem', paddingBottom: '2.5rem' }}>
                <div className="section-heading">
                  <span className="eyebrow">Category</span>
                  <h2>{cat.name}</h2>
                  <p>{cat.description}</p>
                </div>

                <div className="episode-grid">
                  {categoryEpisodes.map((ep) => (
                    <article key={ep.id} className="episode-card">
                      <div className="release-meta" style={{ marginBottom: '0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <span className="pill">Chapter {ep.chapterNumber}</span>
                        <span className="pill">{ep.duration}</span>
                        <span className="pill">{ep.date}</span>
                      </div>

                      <h3 style={{ fontSize: '1.25rem', marginTop: '0.5rem', marginBottom: '0.75rem', lineHeight: '1.4' }}>
                        {ep.title}
                      </h3>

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
                        {ep.topics.map((topic, i) => (
                          <span key={i} className="pill" style={{ opacity: 0.85 }}>{topic}</span>
                        ))}
                      </div>

                      <div style={{ display: 'flex', gap: '0.75rem' }}>
                        <a
                          href={ep.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="button button-primary"
                          style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
                        >
                          Watch Episode <span aria-hidden="true">↗</span>
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}

          <div className="disclaimer-block">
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
