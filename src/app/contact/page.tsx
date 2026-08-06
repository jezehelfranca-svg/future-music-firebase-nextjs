import { Metadata } from 'next';
import { Breadcrumb } from '@/components/Breadcrumb';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';

export const metadata: Metadata = {
  title: 'Contact Future_Music',
  description: 'Get in touch with the Future_Music team for inquiries, research feedback, or correction submissions.',
};

export default function ContactPage() {
  return (
    <main>
      <Header />
      <div className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

          <div className="page-header">
            <span className="eyebrow">Communication</span>
            <h1>Contact Future_Music</h1>
            <p className="hero-description">
              Have a question, feedback on our research, or a correction submission? Connect with our editorial team.
            </p>
          </div>

          <div className="contact-grid" style={{ marginTop: '2.5rem' }}>
            <div className="contact-card">
              <h3>Editorial & Research Inquiries</h3>
              <p>For research feedback, episode suggestions, or detailed archival questions.</p>
              <a href="mailto:futuremusic.archive@gmail.com">futuremusic.archive@gmail.com</a>
            </div>

            <div className="contact-card">
              <h3>YouTube Channel</h3>
              <p>Watch our deep-dive video essays and commentary series directly on YouTube.</p>
              <a href="https://www.youtube.com/@dxtrmst_Future_Music" target="_blank" rel="noopener noreferrer">
                Visit YouTube Channel ↗
              </a>
            </div>

            <div className="contact-card">
              <h3>Correction Submissions</h3>
              <p>Help us maintain 100% data accuracy by submitting verified date or citation fixes.</p>
              <a href="mailto:futuremusic.archive@gmail.com?subject=Correction%20Submission">Submit a Correction</a>
            </div>
          </div>

          <div className="disclaimer-block">
            <p>
              <strong>Independence notice:</strong> Future_Music is an independent music research, commentary, and creative-production platform. It is not an official representative of Gwyn Dorado or any featured artist.
            </p>
          </div>
        </div>
        <Footer />
      </div>
    </main>
  );
}
