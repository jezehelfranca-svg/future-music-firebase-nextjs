import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { deepDives } from '@/content/deep-dives';

export const metadata: Metadata = {
  title: 'Deep-Dive Guide — Gwyn Dorado',
  description:
    'Every Future_Music deep-dive episode analysing Gwyn Dorado, in chapter order.',
};

export default function GwynDeepDivesPage() {
  const gwynEpisodes = deepDives
    .filter((ep) => ep.relatedArtists?.includes('Gwyn Dorado'))
    .sort((a, b) => (a.chapterNumber ?? 0) - (b.chapterNumber ?? 0));

  return (
    <>
      <Header />
      <main className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado', href: '/gwyn-dorado' }, { label: 'Deep-Dive Guide' }]} />
          <div className="page-header">
            <h1>Deep-Dive Guide</h1>
            <p className="page-subtitle">
              Every Future_Music episode analysing Gwyn Dorado, in chapter order.
            </p>
          </div>

          <div className="episode-grid">
            {gwynEpisodes.map((ep) => (
              <article key={ep.id} className="episode-card">
                <span className="episode-number-badge">{ep.chapterNumber}</span>
                <div>
                  <h2>{ep.title}</h2>
                  <p className="episode-date">{ep.date}</p>
                  <p>{ep.summary}</p>
                  <div className="episode-topics">
                    {ep.topics.map((topic) => (
                      <span key={topic} className="pill">{topic}</span>
                    ))}
                  </div>
                </div>
                <a href={ep.youtubeUrl} target="_blank" rel="noopener noreferrer" className="episode-link">
                  Watch <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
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
