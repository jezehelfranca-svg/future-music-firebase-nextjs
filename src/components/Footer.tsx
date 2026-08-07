import Link from 'next/link';
import { FirebaseBadge } from '@/components/FirebaseBadge';
import { site } from '@/content/site';

const footerLinks = [
  { href: '/gwyn-dorado', label: 'Gwyn Dorado' },
  { href: '/deep-dives', label: 'Deep Dives' },
  { href: '/originals', label: 'Originals' },
  { href: '/about', label: 'About' },
  { href: '/sources', label: 'Sources' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy' },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>{site.name}</h2>
            <p>An independent music research, commentary, and creative-production platform.</p>
            <FirebaseBadge />
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="footer-disclaimer">
            <p>{site.disclaimer}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 Future_Music. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
