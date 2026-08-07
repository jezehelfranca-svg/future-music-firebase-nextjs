import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { site } from '@/content/site';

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
              Future_Music is a statically generated editorial publication. Every page is pre-rendered HTML: there is no account system, no login, no contact form, and no server-side processing of visitor data.
            </p>

            <h2>Information Collection</h2>
            <p>
              This site does not run an analytics product, does not set cookies of its own, and does not use local storage or any other client-side tracker. We do not collect names, email addresses, or behavioural profiles from visitors. If analytics are ever added, this page will be updated before they go live.
            </p>

            <h2>Third-Party Services</h2>
            <p>
              The site is served from Firebase Hosting (Google Cloud Platform), which keeps standard server request logs, including IP addresses, as part of delivering the site. Web fonts are requested from Google Fonts. Outbound links to YouTube, streaming platforms, and source material are ordinary links: those services apply their own privacy policies once you follow a link to them.
            </p>

            <h2>Cookies</h2>
            <p>
              Future_Music sets no cookies. Third-party services you navigate to from here may set their own; that behaviour is governed by their policies, not this one.
            </p>

            <h2>Contact</h2>
            <p>
              For privacy-related questions or data inquiries, please email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
