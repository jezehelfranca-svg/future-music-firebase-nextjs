import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'Privacy Policy — Future_Music',
  description: 'Privacy Policy for Future_Music independent publication platform.',
};

export default function PrivacyPage() {
  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Privacy Policy' }]} />

          <div className="page-header">
            <span className="eyebrow">Legal & Compliance</span>
            <h1>Privacy Policy</h1>
            <p className="hero-description">
              How Future_Music respects reader privacy and handles analytical data. Last updated: August 2026.
            </p>
          </div>

          <div className="prose" style={{ marginTop: '2.5rem' }}>
            <h2>Overview</h2>
            <p>
              Future_Music operates as a static editorial publication. We respect visitor privacy and operate with minimal data collection principles.
            </p>

            <h2>Information Collection</h2>
            <p>
              We do not require user accounts, passwords, or personal login information to access our research archives. Basic aggregate usage data (such as page views, country region, and referral sources) may be collected via Google Analytics to help us understand which topics resonate with our audience.
            </p>

            <h2>Third-Party Services</h2>
            <p>
              Our website is hosted on Firebase Hosting (Google Cloud Platform) and includes embedded content from YouTube. These services may collect standard web logs or use cookies according to their respective privacy policies.
            </p>

            <h2>Cookies</h2>
            <p>
              Cookies used on this site are restricted to essential performance, caching, and standard web analytics. You can disable cookies at any time through your browser settings.
            </p>

            <h2>Contact</h2>
            <p>
              For privacy-related questions or data inquiries, please email <a href="mailto:futuremusic.archive@gmail.com">futuremusic.archive@gmail.com</a>.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
