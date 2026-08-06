"use client";

import Link from "next/link";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Future Music home">
        <span className="brand-mark" aria-hidden="true">
          FM
        </span>
        <span>FUTURE_MUSIC</span>
      </Link>

      <nav className="nav" aria-label="Primary navigation">
        <Link href="/gwyn-dorado">Gwyn Dorado</Link>
        <Link href="/deep-dives">Deep Dives</Link>
        <Link href="/originals">Originals</Link>
        <Link href="/about">About</Link>
        <Link href="/sources">Sources</Link>
        <Link href="/contact">Contact</Link>
      </nav>

      <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Link className="header-cta button button-primary" style={{ minHeight: '38px', padding: '0 16px', fontSize: '0.72rem' }} href="/gwyn-dorado">
          Enter archive
        </Link>
        
        <button
          className="mobile-toggle"
          aria-label="Toggle mobile menu"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <span className="mobile-toggle-bar"></span>
          <span className="mobile-toggle-bar"></span>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div className="mobile-menu-content" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-menu-header">
              <span className="brand-mark">FM</span>
              <button className="close-button" onClick={() => setMobileMenuOpen(false)}>✕</button>
            </div>
            <nav className="mobile-nav">
              <Link href="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
              <Link href="/gwyn-dorado" onClick={() => setMobileMenuOpen(false)}>Gwyn Dorado Archive</Link>
              <Link href="/gwyn-dorado/timeline" onClick={() => setMobileMenuOpen(false)}>Career Timeline</Link>
              <Link href="/gwyn-dorado/discography" onClick={() => setMobileMenuOpen(false)}>Discography</Link>
              <Link href="/deep-dives" onClick={() => setMobileMenuOpen(false)}>Deep Dives</Link>
              <Link href="/originals" onClick={() => setMobileMenuOpen(false)}>Originals</Link>
              <Link href="/about" onClick={() => setMobileMenuOpen(false)}>About</Link>
              <Link href="/sources" onClick={() => setMobileMenuOpen(false)}>Editorial Sources</Link>
              <Link href="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
