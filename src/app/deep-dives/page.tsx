import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { EpisodeCard } from '@/components/EpisodeCard';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { deepDives, deepDiveCategories } from '@/content/deep-dives';
import { site } from '@/content/site';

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
                <a key={cat.slug} href={`#${cat.slug}`} className="archive-card">
                  <span className="pill">{count === 1 ? '1 Episode' : `${count} Episodes`}</span>
                  <h3>{cat.name}</h3>
                  <p>{cat.description}</p>
                  <span className="card-link">Jump to section ↓</span>
                </a>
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
                    <EpisodeCard key={ep.id} episode={ep} />
                  ))}
                </div>
              </section>
            );
          })}

          <div className="disclaimer-block">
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
