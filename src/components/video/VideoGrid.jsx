import React, { useState } from 'react';
import { getYouTubeThumbnail, getYouTubeUrl, hasPlayableVideo } from '../../lib/videos';
import YouTubeEmbed from '../media/YouTubeEmbed';
import styles from './VideoGrid.module.css';

function VideoCard({ video }) {
  const [playing, setPlaying] = useState(false);
  const url = getYouTubeUrl(video);
  const thumbnail = getYouTubeThumbnail(video);
  const playable = hasPlayableVideo(video);

  const startPlayback = () => {
    if (playable) {
      setPlaying(true);
    }
  };

  return (
    <article className={`${styles.card} ${!playable ? styles.cardDisabled : ''}`}>
      <div className={styles.thumbnailWrapper}>
        {playing ? (
          <YouTubeEmbed youtubeId={video.youtubeId} title={video.title} />
        ) : (
          <button
            type="button"
            className={styles.posterButton}
            onClick={startPlayback}
            disabled={!playable}
            aria-label={playable ? `Play ${video.title} on this page` : `${video.title} is in production`}
          >
            {thumbnail ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className={styles.thumbnail} src={thumbnail} alt="" loading="lazy" />
            ) : (
              <div className={styles.placeholder} aria-hidden="true">
                <span className={styles.placeholderLabel}>Coming soon</span>
              </div>
            )}
            {playable && <span className={styles.playBadge} aria-hidden="true">▶</span>}
          </button>
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.meta}>
          <span className={styles.topic}>{video.category || video.topic}</span>
          {video.duration && <span className={styles.duration}>{video.duration}</span>}
        </div>
        <h3 className={styles.title}>{video.title}</h3>
        {video.description && <p className={styles.description}>{video.description}</p>}

        <div className={styles.footer}>
          {playable ? (
            <>
              {playing ? (
                <span className={styles.playing}>Now playing</span>
              ) : (
                <button type="button" className={styles.playLink} onClick={startPlayback}>
                  Play here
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
            <span className={styles.action}>In production</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function VideoGrid({
  videos = [],
  title = 'Educational Videos',
  description = 'Explainers and deep dives from the OpenSemiconductor video studio.',
  className = '',
}) {
  if (!videos.length) {
    return null;
  }

  return (
    <section className={`${styles.section} ${className}`}>
      {title && <h2 className={styles.sectionTitle}>{title}</h2>}
      {description && <p className={styles.sectionDescription}>{description}</p>}
      <div className={styles.grid}>
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </section>
  );
}
