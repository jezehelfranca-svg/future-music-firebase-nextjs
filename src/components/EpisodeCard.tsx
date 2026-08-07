import { deepDiveWatchLink, type DeepDiveEpisode } from '@/content/deep-dives';

/**
 * One row of `.episode-grid`.
 *
 * `.episode-card` is a three-column grid (badge / body / link), so this renders
 * exactly three direct children — everything else nests inside `.episode-body`.
 */
export function EpisodeCard({
  episode,
  headingLevel = 'h3',
  showCategory = false,
}: {
  episode: DeepDiveEpisode;
  headingLevel?: 'h2' | 'h3';
  showCategory?: boolean;
}) {
  const Heading = headingLevel;
  const watch = deepDiveWatchLink(episode);

  return (
    <article className="episode-card">
      <div className="episode-number-badge" aria-hidden="true">
        {episode.chapterNumber}
      </div>

      <div className="episode-body">
        <div className="episode-meta">
          <span className="pill">Chapter {episode.chapterNumber}</span>
          {showCategory && <span className="pill">{episode.category}</span>}
          <span className="pill">{episode.duration}</span>
          <span className="pill">{episode.date}</span>
        </div>

        <Heading>{episode.title}</Heading>

        <p>{episode.summary}</p>

        {episode.keyTakeaways.length > 0 && (
          <div className="episode-takeaways">
            <strong>Key analysis takeaways</strong>
            <ul>
              {episode.keyTakeaways.map((takeaway) => (
                <li key={takeaway}>{takeaway}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="episode-topics">
          {episode.topics.map((topic) => (
            <span key={topic} className="pill">
              {topic}
            </span>
          ))}
        </div>
      </div>

      <a
        href={watch.href}
        target="_blank"
        rel="noopener noreferrer"
        className="episode-link"
        title={
          watch.isDirect
            ? undefined
            : 'The video ID for this episode is not confirmed yet — this opens the Future_Music channel.'
        }
      >
        {watch.label} <span aria-hidden="true">↗</span>
      </a>
    </article>
  );
}
