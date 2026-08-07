"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const primaryLinks = [
  { href: "/gwyn-dorado", label: "Gwyn Dorado" },
  { href: "/deep-dives", label: "Deep Dives" },
  { href: "/originals", label: "Originals" },
  { href: "/about", label: "About" },
  { href: "/sources", label: "Sources" },
  { href: "/contact", label: "Contact" },
];

const drawerLinks = [
  { href: "/", label: "Home" },
  { href: "/gwyn-dorado", label: "Gwyn Dorado Archive" },
  { href: "/gwyn-dorado/timeline", label: "Career Timeline" },
  { href: "/gwyn-dorado/discography", label: "Discography" },
  { href: "/deep-dives", label: "Deep Dives" },
  { href: "/originals", label: "Originals" },
  { href: "/about", label: "About" },
  { href: "/sources", label: "Editorial Sources" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close on Escape and lock background scrolling while the drawer is open.
  useEffect(() => {
    if (!mobileMenuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Future Music home">
        <span className="brand-mark" aria-hidden="true">
          FM
        </span>
        <span>FUTURE_MUSIC</span>
      </Link>

      <nav className="nav" aria-label="Primary navigation">
        {primaryLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="header-actions">
        <Link className="header-cta button button-primary" href="/gwyn-dorado">
          Enter archive
        </Link>

        <button
          type="button"
          className="mobile-toggle"
          aria-label="Open navigation menu"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileMenuOpen(true)}
        >
          <span className="mobile-toggle-bar" />
          <span className="mobile-toggle-bar" />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)}>
          <div
            id="mobile-navigation"
            className="mobile-menu-content"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mobile-menu-header">
              <span className="brand-mark">FM</span>
              <button
                type="button"
                className="close-button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
              >
                ✕
              </button>
            </div>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {drawerLinks.map((link) => (
                <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
