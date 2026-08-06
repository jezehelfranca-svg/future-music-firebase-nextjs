import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { deepDives } from '@/content/deep-dives';

export const metadata: Metadata = {
  title: 'Deep Dives — Future_Music',
};

export default function DeepDivesPage() {
  return (
    <div className="shell">
      <div className="section">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Deep Dives' }]} />
        <div className="page-header">
          <h1>Deep Dives</h1>
        </div>
        
        <div className="prose">
          <p>The Deep-Dive format explores the intricate details, histories, and cultural impacts of our favorite artists and their work. Through exhaustive research and critical analysis, these video essays aim to elevate the discourse around contemporary pop music.</p>
        </div>

        <div className="episode-grid">
          {deepDives.map((ep: any) => (
            <div key={ep.id} className="episode-card">
              {ep.chapterNumber && <span className="pill">Chapter {ep.chapterNumber}</span>}
              <h2>{ep.title}</h2>
              <p><strong>{ep.date}</strong></p>
              <p>{ep.summary}</p>
              <div className="topics">
                {ep.topics?.map((t: string, i: number) => <span key={i} className="pill">{t}</span>)}
              </div>
              <a href={ep.youtubeUrl} target="_blank" rel="noopener noreferrer" className="button">Watch on YouTube</a>
            </div>
          ))}
        </div>

        <div className="disclaimer-block">
          <p>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
