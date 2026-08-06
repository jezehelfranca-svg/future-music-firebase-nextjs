import { Metadata } from 'next';
import Link from 'next/link';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'Editorial Standards and Sources — Future_Music',
  description: 'Our policies on sourcing, verifying information, and editorial standards.',
};

export default function SourcesPage() {
  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Sources' }]} />

          <div className="page-header">
            <span className="eyebrow">Editorial Policy</span>
            <h1>Standards & Sources</h1>
            <p className="hero-description">
              Our framework for verifying timeline milestones, primary source selection, and editorial corrections.
            </p>
          </div>

          <div className="prose" style={{ marginTop: '2.5rem' }}>
            <h2>Verifying Milestones</h2>
            <p>
              At Future_Music, we are committed to maintaining a high standard of accuracy in all our research and commentary. When documenting artist timelines, release dates, and career milestones, we employ a rigorous verification process. A single data point is generally cross-referenced against at least two primary or high-tier secondary sources before being published as fact.
            </p>

            <h2>Primary Source Types</h2>
            <p>
              To ensure the integrity of our deep dives and artist histories, we prioritize the following types of sources:
            </p>
            <ul>
              <li><strong>Official Artist Channels:</strong> Verified social media accounts, official websites, and direct press releases from the artist or their management.</li>
              <li><strong>Streaming Platform Data:</strong> Release dates, tracklists, and credit metadata directly from major platforms (Spotify, Apple Music, Melon, Genie).</li>
              <li><strong>Broadcast Records:</strong> Verified performance dates, interview transcripts, and media appearances.</li>
              <li><strong>Chart Aggregators:</strong> Official chart data from recognized industry bodies (Circle Chart, Kworb, Spotify Charts).</li>
            </ul>

            <div className="disclaimer-block">
              <p>
                <strong>Independence notice:</strong> Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.
              </p>
            </div>

            <h2>What We Do Not Claim</h2>
            <p>
              Transparency is key to our editorial approach. We want our readers to understand the boundaries of our reporting:
            </p>
            <ul>
              <li><strong>Official Representation:</strong> We do not speak for any artist, label, or management company.</li>
              <li><strong>Insider Access:</strong> While we conduct thorough research, we do not claim to possess leaked, unreleased, or proprietary insider information unless explicitly stated and verified.</li>
              <li><strong>Infallibility:</strong> Music history is often messy and contradictory. We present the best available verified data, but acknowledge that new information may alter past narratives.</li>
            </ul>

            <h2>Correction Policy</h2>
            <p>
              We actively encourage our community to help us maintain accuracy. If you spot a factual error, a misattributed quote, or an incorrect date in any of our articles, please reach out. Once a correction is verified, we will update the relevant article and append a correction note detailing the change and the date it was made. You can submit corrections via our <Link href="/contact">Contact page</Link>.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
