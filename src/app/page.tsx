import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroVisual } from "@/components/HeroVisual";

const sections = [
  {
    eyebrow: "Artist Research",
    title: "Gwyn Dorado Archive",
    description:
      "Career timeline, discography, OST dossiers, and deep-dive analysis of Gwyn Dorado's music journey.",
    href: "/gwyn-dorado",
  },
  {
    eyebrow: "Commentary",
    title: "Deep Dives",
    description:
      "Serialized analysis episodes covering career arcs, streaming data, collaboration dynamics, and industry patterns.",
    href: "/deep-dives",
  },
  {
    eyebrow: "Creative Production",
    title: "Future_Music Originals",
    description:
      "AI-assisted releases, genre-fusion experiments, visual albums, and fictional-band projects.",
    href: "/originals",
  },
];

const pillars = [
  {
    number: "01",
    title: "Career timeline",
    copy: "A sourced chronology that turns scattered appearances, releases, and collaborations into an intelligible career arc.",
  },
  {
    number: "02",
    title: "Deep-dive library",
    copy: "Every Future_Music episode receives a permanent page with context, references, transcript excerpts, and related chapters.",
  },
  {
    number: "03",
    title: "OST intelligence",
    copy: "Streaming links, chart snapshots, milestones, and visual trend reporting designed for fans and music-industry observers.",
  },
  {
    number: "04",
    title: "Original music",
    copy: "AI-assisted releases remain clearly labeled and organized as creative work rather than being mixed into artist reporting.",
  },
];

export default function Home() {
  const youtubeUrl =
    process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "https://www.youtube.com/@dxtrmst_Future_Music";

  return (
    <>
      <Header />
      <main>
        <section className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">Independent music research, commentary, and creative production</p>
            <h1>Research the music. Create possible futures.</h1>
            <p className="hero-description">
              Future_Music is an independent platform combining artist research, streaming analysis,
              deep-dive commentary, and AI-assisted original music production.
            </p>
            <div className="hero-actions">
              <Link className="button button-primary" href="/gwyn-dorado">
                Explore the archive
              </Link>
              <a className="button button-secondary" href={youtubeUrl} target="_blank" rel="noreferrer">
                Watch Future_Music
              </a>
            </div>
            <div className="hero-labels" aria-label="Site content categories">
              <span>Verified chronology</span>
              <span>Streaming intelligence</span>
              <span>Original analysis</span>
            </div>
          </div>
          <HeroVisual />
        </section>

        <section className="statement" aria-label="Editorial mission">
          <div className="shell statement-inner">
            <p>Not another link page.</p>
            <h2>
              A structured record of the work, the context, and the momentum around the music.
            </h2>
          </div>
        </section>

        <section className="section shell" id="archive">
          <div className="section-heading">
            <p className="eyebrow">Archive architecture</p>
            <h2>One destination. Four connected functions.</h2>
            <p>
              Future_Music connects artist research with original AI-assisted music, treating analysis
              and creation as two sides of the same studio.
            </p>
          </div>
          <div className="pillar-grid">
            {pillars.map((pillar) => (
              <article className="pillar-card" key={pillar.number}>
                <span>{pillar.number}</span>
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section shell">
          <div className="section-heading">
            <p className="eyebrow">Explore</p>
            <h2>Three zones. One editorial home.</h2>
          </div>
          <div className="home-sections">
            {sections.map((section) => (
              <Link
                className="home-section-card"
                href={section.href}
                key={section.href}
              >
                <p className="eyebrow">{section.eyebrow}</p>
                <h3>{section.title}</h3>
                <p>{section.description}</p>
                <span className="card-link">
                  Enter section <span aria-hidden="true">↗</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        <section className="section shell">
          <div className="disclaimer-block">
            <p>
              <strong>Independence notice.</strong> Future_Music is an independent music research,
              commentary, and creative-production platform. It is not an official representative of
              Gwyn Dorado or any featured artist. All milestones are verified against original sources
              before publication.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
