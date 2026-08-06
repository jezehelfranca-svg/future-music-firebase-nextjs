import Link from 'next/link';

export function Footer() {
  return (
    <footer className="footer section statement">
      <div className="shell">
        <div className="footer-content" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
          
          <div className="footer-brand">
            <h2 style={{ fontFamily: 'Georgia, serif', color: 'var(--gold)', marginBottom: '1rem' }}>FUTURE_MUSIC</h2>
            <p style={{ color: 'var(--paper)' }}>An independent music research, commentary, and creative-production platform.</p>
          </div>

          <div className="footer-links">
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <Link href="/about" style={{ color: 'var(--white)' }}>About</Link>
              <Link href="/sources" style={{ color: 'var(--white)' }}>Sources</Link>
              <Link href="/contact" style={{ color: 'var(--white)' }}>Contact</Link>
              <Link href="/privacy" style={{ color: 'var(--white)' }}>Privacy</Link>
              <Link href="/gwyn-dorado" style={{ color: 'var(--white)' }}>Gwyn Dorado</Link>
              <Link href="/deep-dives" style={{ color: 'var(--white)' }}>Deep Dives</Link>
              <Link href="/originals" style={{ color: 'var(--white)' }}>Originals</Link>
            </nav>
          </div>

          <div className="footer-disclaimer">
            <blockquote className="disclaimer-block" style={{ color: 'var(--paper)', fontSize: '0.9rem', borderLeft: '3px solid var(--coral)', paddingLeft: '1rem' }}>
              Future_Music is an independent music research, commentary, and creative-production platform.
              It is not an official representative of Gwyn Dorado or any featured artist.
            </blockquote>
          </div>

        </div>
        <div className="footer-bottom" style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--green)', color: 'var(--paper)', fontSize: '0.875rem', textAlign: 'center' }}>
          <p>&copy; 2026 Future_Music. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
