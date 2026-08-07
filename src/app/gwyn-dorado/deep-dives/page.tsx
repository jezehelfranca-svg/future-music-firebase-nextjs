import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { EpisodeCard } from '@/components/EpisodeCard';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { deepDives } from '@/content/deep-dives';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: 'Gwyn Dorado Deep-Dive Guide — Future_Music Research',
  description: 'Chronological index of Future_Music video essays and research episodes covering Gwyn Dorado\'s career, collaborations, and OST releases.',
};

/**
 * Artist reporting only. Future_Music's own AI-assisted production episodes stay
 * on /originals and /deep-dives so the archive never mixes the two.
 */
const gwynEpisodes = deepDives
  .filter((ep) => ep.category !== 'AI Music & Production Lab')
  .sort((a, b) => a.chapterNumber - b.chapterNumber);

export default function GwynDeepDivesPage() {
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
              A chronological index explaining what each Future_Music episode contributes to our understanding of Gwyn Dorado&apos;s artistic development, studio collaborations, and OST releases.
            </p>
          </div>

          <div className="episode-grid" style={{ marginTop: '2rem' }}>
            {gwynEpisodes.map((ep) => (
              <EpisodeCard key={ep.id} episode={ep} headingLevel="h2" showCategory />
            ))}
          </div>

          <div className="disclaimer-block" style={{ marginTop: '3rem' }}>
            <p>
              <strong>Independence notice:</strong> {site.disclaimer} Future_Music&apos;s own
              AI-assisted production episodes are published separately under{' '}
              <Link href="/originals">Originals</Link>.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
