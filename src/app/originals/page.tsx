import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { originalReleases } from '@/content/originals';

export const metadata: Metadata = {
  title: 'Originals',
  description:
    'AI-assisted releases, genre-fusion experiments, and fictional-band projects produced by Future_Music.',
};

export default function OriginalsPage() {
  return (
    <>
      <Header />
      <main className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Originals' }]} />
          <div className="page-header">
            <h1>Originals</h1>
          </div>

          <div className="prose">
            <p>Future_Music&apos;s creative mission involves experimenting with AI-assisted music production. By blending our editorial insights with emerging technologies, we explore new creative workflows and produce original concepts that push the boundaries of modern music making.</p>
          </div>

          <div className="disclaimer-block" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
            <p><strong>Disclaimer:</strong> The content in this section features AI-assisted music productions. These are original creative experiments and are not affiliated with any official artists.</p>
            <p>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</p>
          </div>

          <div className="originals-grid">
            {originalReleases.map((release) => (
              <article key={release.slug} className="original-card">
                <p className="eyebrow">{release.type} · {release.genre}</p>
                <h2>{release.title}</h2>
                <p className="release-date-label">{release.releaseDate}</p>
                <p>{release.description}</p>
                <p><em>Concept:</em> {release.concept}</p>
                {release.relatedProject && <p><em>Project:</em> {release.relatedProject}</p>}
                <p><em>Made with:</em> {release.productionTools.join(', ')}</p>
                {release.streamingLinks.length > 0 && (
                  <ul className="platform-list">
                    {release.streamingLinks.map((link) => (
                      <li key={link.platform}>
                        <a href={link.url} target="_blank" rel="noopener noreferrer">
                          {link.platform}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
