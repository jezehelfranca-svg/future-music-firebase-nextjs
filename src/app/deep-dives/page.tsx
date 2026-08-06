import type { Metadata } from "next";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Deep Dives",
  description:
    "Watch the Future_Music YouTube archive, including artist research, Gwyn Dorado deep dives, music commentary, and creative experiments.",
};

const channelHandle = "dxtrmst_Future_Music";
const channelUrl = `https://www.youtube.com/@${channelHandle}`;

export default function DeepDivesPage() {
  const configuredPlaylistId = process.env.NEXT_PUBLIC_YOUTUBE_PLAYLIST_ID?.trim();
  const playerUrl = configuredPlaylistId
    ? `https://www.youtube.com/embed?listType=playlist&list=${encodeURIComponent(configuredPlaylistId)}&rel=0`
    : null;
  const archiveUrl = configuredPlaylistId
    ? `https://www.youtube.com/playlist?list=${encodeURIComponent(configuredPlaylistId)}`
    : `${channelUrl}/videos`;

  return (
    <>
      <Header />
      <main className="shell">
        <div className="section">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Deep Dives" }]} />

          <div className="page-header">
            <p className="eyebrow">Future_Music video archive</p>
            <h1>Deep Dives</h1>
            <p className="page-subtitle">
              The published Future_Music YouTube catalog in one player: artist research,
              Gwyn Dorado episodes, music analysis, fan-made reinterpretations, and original
              creative experiments.
            </p>
          </div>

          <section aria-labelledby="youtube-archive-title" style={{ padding: "56px 0 24px" }}>
            <div className="section-heading" style={{ marginBottom: 28 }}>
              <p className="eyebrow">Watch continuously</p>
              <h2 id="youtube-archive-title">Future_Music on YouTube</h2>
              <p>
                This player follows the configured Future_Music playlist. Reorder the playlist on
                YouTube and the embedded archive follows the same sequence, so newly published
                videos appear without another website edit.
              </p>
            </div>

            {playerUrl ? (
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  overflow: "hidden",
                  border: "1px solid var(--line)",
                  background: "var(--ink)",
                  boxShadow: "0 20px 60px rgba(17, 23, 20, 0.14)",
                }}
              >
                <iframe
                  src={playerUrl}
                  title="Future_Music YouTube video archive"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    border: 0,
                  }}
                />
              </div>
            ) : (
              <div className="disclaimer-block">
                <p>
                  <strong>Player not configured yet.</strong> Set{" "}
                  <code>NEXT_PUBLIC_YOUTUBE_PLAYLIST_ID</code> to a YouTube playlist ID to embed the
                  archive here. Until then, the full catalog is one click away on the channel.
                </p>
              </div>
            )}

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
                padding: "24px 0 8px",
              }}
            >
              <p style={{ maxWidth: 720, margin: 0, color: "var(--ink-soft)" }}>
                The video order is controlled on YouTube. Reorder the playlist there and the embedded
                archive follows the same sequence after YouTube refreshes it.
              </p>
              <a
                href={archiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="button button-primary"
              >
                Open on YouTube
              </a>
            </div>
          </section>

          <div className="disclaimer-block">
            <p>
              Future_Music is an independent music research, commentary, and creative-production
              platform. It is not an official representative of Gwyn Dorado or any featured artist.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
