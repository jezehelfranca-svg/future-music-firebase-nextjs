import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for Future_Music.',
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="shell section">
        <div className="page-header section-heading">
          <span className="eyebrow">Legal</span>
          <h1>Privacy Policy</h1>
        </div>

        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Privacy Policy' }
          ]}
        />

        <div className="prose">
          <p><em>Last Updated: August 6, 2026</em></p>

          <p>
            At Future_Music, we value your privacy and are committed to protecting any personal information you may share with us while interacting with our platform. This Privacy Policy outlines our practices regarding the collection, use, and safeguarding of your data.
          </p>

          <blockquote className="disclaimer-block statement" style={{ padding: '2rem', margin: '2rem 0', color: 'var(--white)' }}>
            <strong>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</strong>
          </blockquote>

          <h2>Information We Collect</h2>
          <p>
            Currently, Future_Music operates primarily as an informational and editorial platform. We do not require users to create personal accounts, and therefore, we do not collect personal identifiers such as names, addresses, or phone numbers for general browsing.
          </p>
          <p>
            We may collect standard, non-personally identifiable analytics data when you visit our site. This includes information such as your browser type, device type, operating system, pages visited, and the time spent on our platform.
          </p>

          <h2>How Data is Used</h2>
          <p>
            The non-personally identifiable information we gather is used solely for the purpose of improving the Future_Music experience. By analyzing which deep dives and articles are most popular, we can tailor our future editorial and creative content to better serve our audience. We do not sell, rent, or lease this data to third parties.
          </p>

          <h2>Third-Party Services</h2>
          <p>
            Our website may utilize third-party services to help us operate and analyze our platform. These services include:
          </p>
          <ul>
            <li><strong>Firebase:</strong> Used for our backend infrastructure and hosting.</li>
            <li><strong>Google Analytics:</strong> Used to track website traffic and user engagement patterns.</li>
          </ul>
          <p>
            These third-party providers have their own privacy policies addressing how they use such information.
          </p>

          <h2>Cookies</h2>
          <p>
            Future_Music may use "cookies" to enhance user experience. Cookies are small text files placed on your device to track usage patterns and preferences. You can choose to set your web browser to refuse cookies, or to alert you when cookies are being sent. If you do so, note that some parts of the site may not function optimally.
          </p>

          <h2>Contacting Us</h2>
          <p>
            If you have any questions about this Privacy Policy, the practices of this site, or your dealings with this site, please contact us at <a href="mailto:futuremusic.archive@gmail.com" style={{ color: 'var(--coral)' }}>futuremusic.archive@gmail.com</a>.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
