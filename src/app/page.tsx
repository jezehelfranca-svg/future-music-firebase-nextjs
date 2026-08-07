import Link from "next/link";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroVisual } from "@/components/HeroVisual";
import { pillars, sections, site } from "@/content/site";

export default function Home() {
  const youtubeUrl = site.youtubeUrl;

  return (
    <main>
      <Header />

      <section className="hero shell">
        <div className="hero-copy">
          <p className="eyebrow">{site.eyebrow}</p>
          <h1>{site.headline}</h1>
          <p className="hero-description">{site.description}</p>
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
          <p>{site.mission}</p>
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
            <strong>Independence notice.</strong> {site.disclaimer} Entries that are still awaiting a
            citable primary source are labelled as such in the archive.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
