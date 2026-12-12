import React, { useState } from 'react';
import {
  getPodcastThumbnail,
  getPodcastYouTubeUrl,
  hasPlayablePodcast,
} from '../../lib/podcasts';
import YouTubeEmbed from '../media/YouTubeEmbed';
import styles from './PodcastGrid.module.css';

function PodcastCard({ podcast }) {
  const [playing, setPlaying] = useState(false);
  const url = getPodcastYouTubeUrl(podcast);
  const thumbnail = getPodcastThumbnail(podcast);
  const playable = hasPlayablePodcast(podcast);

  const startPlayback = () => {
    if (playable) {
      setPlaying(true);
    }
  };

  return (
    <article className={`${styles.card} ${!playable ? styles.cardDisabled : ''}`}>
      <div className={styles.cover}>
        {playing ? (
          <YouTubeEmbed youtubeId={podcast.youtubeId} title={podcast.title} />
        ) : (
          <button
            type="button"
            className={styles.posterButton}
            onClick={startPlayback}
            disabled={!playable}
            aria-label={playable ? `Play ${podcast.title} on this page` : `${podcast.title} is in production`}
          >
            {thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className={styles.coverImage} src={thumbnail} alt="" loading="lazy" />
            ) : (
              <div className={styles.coverPlaceholder} aria-hidden="true">
                <span className={styles.waveform}>▮▮▮▮▮</span>
              </div>
            )}
            {playable && <span className={styles.playBadge} aria-hidden="true">▶</span>}
          </button>
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.meta}>
          <span className={styles.topic}>{podcast.category || podcast.topic}</span>
          <span className={styles.date}>{podcast.published}</span>
        </div>
        <h3 className={styles.title}>{podcast.title}</h3>
        {podcast.description && <p className={styles.description}>{podcast.description}</p>}

        <div className={styles.footer}>
          {playable ? (
            <>
              {playing ? (
                <span className={styles.playing}>Now playing</span>
              ) : (
                <button type="button" className={styles.playLink} onClick={startPlayback}>
                  Listen here
                </button>
              )}
              <a
                className={styles.externalLink}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                YouTube ↗
              </a>
            </>
          ) : (
            <span className={styles.action}>
              In production
              {podcast.duration ? ` · ${podcast.duration}` : ''}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function PodcastGrid({
  podcasts = [],
  title = 'Latest Podcasts',
  description = 'Play audio briefings right here. Media stays on YouTube.',
  className = '',
}) {
  if (!podcasts.length) {
    return null;
  }

  return (
    <section className={`${styles.section} ${className}`}>
      {title && <h2 className={styles.sectionTitle}>{title}</h2>}
      {description && <p className={styles.sectionDescription}>{description}</p>}
      <div className={styles.grid}>
        {podcasts.map((podcast) => (
          <PodcastCard key={podcast.id} podcast={podcast} />
        ))}
      </div>
    </section>
  );
}
