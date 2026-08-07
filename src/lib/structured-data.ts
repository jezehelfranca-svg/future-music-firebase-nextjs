import { site } from "@/content/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.siteUrl,
    logo: `${site.siteUrl}/logo.png`,
    description: site.description,
    sameAs: [site.youtubeUrl]
  };
}

export function articleJsonLd(title: string, description: string, datePublished: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description: description,
    datePublished: datePublished,
    url: url,
    publisher: organizationJsonLd()
  };
}

export function breadcrumbJsonLd(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  };
}

export function personJsonLd(name: string, description: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: name,
    description: description,
    url: url
  };
}

export function musicRecordingJsonLd(name: string, artist: string, album: string, datePublished: string, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    name: name,
    byArtist: {
      "@type": "MusicGroup",
      name: artist
    },
    inAlbum: {
      "@type": "MusicAlbum",
      name: album
    },
    datePublished: datePublished,
    url: url
  };
}

export function videoObjectJsonLd(name: string, description: string, uploadDate: string, embedUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: name,
    description: description,
    uploadDate: uploadDate,
    embedUrl: embedUrl,
    publisher: organizationJsonLd()
  };
}
