import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'About Future_Music',
  description: 'Learn about Future_Music, an independent music research, commentary, and creative-production platform.',
};

export default function AboutPage() {
  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
          
          <div className="page-header">
            <span className="eyebrow">Platform Mission</span>
            <h1>About Future_Music</h1>
            <p className="hero-description">
              Connecting artist research with original AI-assisted music, treating analysis and creation as two sides of the same studio.
            </p>
          </div>

          <div className="prose" style={{ marginTop: '2.5rem' }}>
            <h2>What is Future_Music?</h2>
            <p>
              Future_Music is a forward-thinking digital publication dedicated to exploring the evolving landscape of contemporary music. We blend deep-dive research with creative production to offer a unique perspective on artist trajectories, genre evolution, and the intersection of technology and art. Our mission is to document musical histories as they happen, providing fans, researchers, and creators with a rich repository of information and analysis.
            </p>
            <p>
              We believe that the stories behind the music are as important as the sounds themselves. By analyzing release timelines, charting stylistic shifts, and contextualizing artists within broader cultural movements, we aim to elevate music commentary from simple reviews to comprehensive cultural archiving.
            </p>

            <div className="disclaimer-block">
              <p>
                <strong>Independence notice:</strong> Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.
              </p>
            </div>

            <h2>What We Cover</h2>
            
            <h3>Research</h3>
            <p>
              Our research division focuses on meticulously documenting artist timelines, creating deep dives into discographies, and analyzing streaming data. We look beyond surface-level metrics to understand the strategic and creative decisions that shape an artist's career. Whether it's dissecting a surprise album drop or mapping out a multi-year genre pivot, our research aims to be thorough, accurate, and insightful.
            </p>

            <h3>Creative Production</h3>
            <p>
              Future_Music isn't just about observation; we are also active participants in the musical ecosystem. Our creative production arm explores AI-assisted original compositions, genre fusions, and experimental audio projects. By engaging directly with modern production tools, we gain a deeper understanding of the creative process, which in turn informs our analytical work.
            </p>

            <h2>Editorial Standards</h2>
            <p>
              Integrity and accuracy are the cornerstones of Future_Music. We rely on verifiable data, direct artist statements, and recognized chart aggregators for our research. We clearly distinguish between confirmed facts, informed speculation, and creative interpretation.
            </p>
            <p>
              For a detailed look at how we verify information and handle sources, please read our <Link href="/sources">Editorial Standards and Sources policy</Link>.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
