import Link from 'next/link';
import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { discography } from '@/content/gwyn-dorado';

export const metadata: Metadata = {
  title: 'Discography — Gwyn Dorado',
};

export default function DiscographyPage() {
  return (
    <div className="shell">
      <div className="section">
        <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Gwyn Dorado', href: '/gwyn-dorado' }, { label: 'Discography' }]} />
        <div className="page-header">
          <h1>Discography</h1>
        </div>

        <div className="archive-card-grid">
          {discography.map((entry: any, index: number) => {
            const isOST = entry.type === 'OST';
            const slug = entry.title.toLowerCase().replace(/\s+/g, '-');
            const cardContent = (
              <>
                <div className="pill">{entry.type}</div>
                <h2>{entry.title}</h2>
                <p><strong>{entry.releaseDate}</strong></p>
                <p>{entry.description}</p>
                {entry.platforms && (
                  <div className="platform-list">
                    {entry.platforms.map((p: any, i: number) => (
                      <span key={i}>{p.name} </span>
                    ))}
                  </div>
                )}
              </>
            );

            return isOST ? (
              <Link key={index} href={`/gwyn-dorado/${slug}`} className="archive-card">
                {cardContent}
              </Link>
            ) : (
              <div key={index} className="archive-card">
                {cardContent}
              </div>
            );
          })}
        </div>

        <div className="disclaimer-block">
          <p>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
