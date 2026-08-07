import type { Metadata } from "next";
import { site } from "@/content/site";
import { jsonLdScript, organizationJsonLd } from "@/lib/structured-data";
import "./globals.css";

const siteUrl = site.siteUrl;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Future_Music",
    template: "%s | Future_Music",
  },
  description:
    "Future_Music is an independent music research, commentary, and creative-production platform covering artist timelines, streaming analysis, deep-dive commentary, and AI-assisted original music.",
  keywords: [
    "Future_Music",
    "Gwyn Dorado",
    "music research",
    "career timeline",
    "OST tracker",
    "music analysis",
    "deep dive podcast",
    "AI music",
    "genre fusion",
  ],
  openGraph: {
    type: "website",
    siteName: "Future_Music",
    title: "Future_Music",
    description:
      "Independent music research, commentary, and creative production. Artist timelines, streaming analysis, deep dives, and AI-assisted originals.",
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "Future_Music",
    description:
      "Independent music research, commentary, and creative production. Artist timelines, streaming analysis, deep dives, and AI-assisted originals.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(organizationJsonLd()) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
