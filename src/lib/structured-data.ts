import { absoluteUrl, site } from "@/content/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Future_Music",
    url: absoluteUrl("/"),
    description: site.disclaimer,
    sameAs: [site.youtubeUrl],
  };
}

/** Publisher reference without the nested `@context`, for embedding in other nodes. */
function publisherNode() {
  return {
    "@type": "Organization",
    name: "Future_Music",
    url: absoluteUrl("/"),
  };
}

export function articleJsonLd(options: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: options.headline,
    description: options.description,
    url: absoluteUrl(options.path),
    ...(options.datePublished ? { datePublished: options.datePublished } : {}),
    ...(options.dateModified ? { dateModified: options.dateModified } : {}),
    publisher: publisherNode(),
  };
}

export function breadcrumbJsonLd(items: { name: string; path?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.path ? { item: absoluteUrl(item.path) } : {}),
    })),
  };
}

export function personJsonLd(options: { name: string; description: string; path: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: options.name,
    description: options.description,
    url: absoluteUrl(options.path),
  };
}

export function musicRecordingJsonLd(options: {
  name: string;
  artist: string;
  inAlbum?: string;
  datePublished: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: options.name,
    byArtist: {
      "@type": "MusicGroup",
      name: options.artist,
    },
    ...(options.inAlbum
      ? { inAlbum: { "@type": "MusicAlbum", name: options.inAlbum } }
      : {}),
    datePublished: options.datePublished,
    url: absoluteUrl(options.path),
  };
}

export function videoObjectJsonLd(options: {
  name: string;
  description: string;
  uploadDate: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: options.name,
    description: options.description,
    uploadDate: options.uploadDate,
    url: options.url,
    publisher: publisherNode(),
  };
}

/** Serializes JSON-LD for `dangerouslySetInnerHTML`, escaping `<` so it cannot close the script tag. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
