import Link from 'next/link';

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

export function Breadcrumb({ items }: { items: BreadcrumbItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.label,
      "item": item.href ? `https://futuremusic.com${item.href}` : undefined
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <ol style={{ listStyle: 'none', padding: 0, margin: '0 0 1rem 0', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.875rem' }}>
          {items.map((item, index) => (
            <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {item.href ? (
                <Link href={item.href} style={{ color: 'var(--green)', textDecoration: 'none' }}>
                  {item.label}
                </Link>
              ) : (
                <span aria-current="page" style={{ color: 'var(--ink)' }}>
                  {item.label}
                </span>
              )}
              {index < items.length - 1 && (
                <span className="separator" style={{ color: 'var(--gold)' }}>
                  /
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
