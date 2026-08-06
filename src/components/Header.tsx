import Link from "next/link";

export function Header() {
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
      </nav>

      <Link className="header-cta" href="/gwyn-dorado">
        Enter archive
      </Link>
    </header>
  );
}
