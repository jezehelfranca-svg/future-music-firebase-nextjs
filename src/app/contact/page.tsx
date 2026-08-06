import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Contact Future_Music',
  description: 'Get in touch with the Future_Music team.',
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main className="shell section">
        <div className="page-header section-heading">
          <span className="eyebrow">Get in touch</span>
          <h1>Contact Us</h1>
        </div>

        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Contact' }
          ]}
        />

        <div className="prose">
          <p>
            Whether you have a question about our research, want to submit a correction, or are interested in collaborating on a creative project, we'd love to hear from you. Future_Music thrives on community interaction and shared passion for music analysis.
          </p>

          <blockquote className="disclaimer-block statement" style={{ padding: '2rem', margin: '2rem 0', color: 'var(--white)' }}>
            <strong>Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.</strong>
          </blockquote>

          <div className="contact-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginTop: '2rem' }}>
            <div>
              <h3>General Inquiries & Collaborations</h3>
              <p>
                For general questions, editorial feedback, or partnership opportunities, please email us at:<br />
                <a href="mailto:futuremusic.archive@gmail.com" style={{ color: 'var(--coral)' }}>futuremusic.archive@gmail.com</a>
              </p>
            </div>

            <div>
              <h3>Corrections</h3>
              <p>
                Noticed an error in one of our artist timelines or deep dives? Please send an email with the subject line "Correction: [Article Title]" along with a link to your source, and our editorial team will review it promptly.
              </p>
            </div>

            <div>
              <h3>Community & Socials</h3>
              <p>
                Join the conversation and stay updated on our latest deep dives and original productions.
              </p>
              <ul>
                <li><strong>YouTube:</strong> <a href="https://youtube.com/@FutureMusicArchivePlaceholder" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--coral)' }}>Future_Music Channel</a></li>
                <li><strong>Discord:</strong> <a href="https://discord.gg/placeholder" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--coral)' }}>Join our Community</a></li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
