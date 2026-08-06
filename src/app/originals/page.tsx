import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { originalReleases } from '@/content/originals';

export const metadata: Metadata = {
  title: 'Originals — Future_Music',
};

export default function OriginalsPage() {
  return (
    <div className="shell">
      <div className="section">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Originals' }]} />
        <div className="page-header">
          <h1>Originals</h1>
        </div>

        <div className="prose">
          <p>Future_Music's creative mission involves experimenting with AI-assisted music production. By blending our editorial insights with emerging technologies, we explore new creative workflows and produce original concepts that push the boundaries of modern music making.</p>
        </div>

        <div className="disclaimer-block" style={{ marginTop: '2rem', marginBottom: '2rem' }}>
          <p><strong>Disclaimer:</strong> The content in this section features AI-assisted music productions. These are original creative experiments and are not affiliated with any official artists.</p>
          <p>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</p>
        </div>

        <div className="originals-grid">
          {originalReleases.map((release: any, index: number) => (
            <div key={index} className="archive-card">
              <span className="pill">{release.type}</span>
              <span className="pill">{release.genre}</span>
              <h2>{release.title}</h2>
              <p><strong>{release.releaseDate}</strong></p>
              <p>{release.description}</p>
              <p><em>Concept:</em> {release.concept}</p>
            </div>
          ))}
        </div>

      </div>
      <Footer />
    </div>
  );
}
