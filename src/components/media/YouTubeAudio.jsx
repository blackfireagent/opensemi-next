import React from 'react';
import styles from './YouTubeEmbed.module.css';

/**
 * Hidden YouTube player used for audio-only podcast playback.
 *
 * The media stays on YouTube, but the podcast page shows the episode cover and
 * controls instead of an embedded video. The iframe is intentionally 1x1 and
 * transparent so the page remains an audio-first experience.
 */
export default function YouTubeAudio({ youtubeId, title }) {
  if (!youtubeId) {
    return null;
  }

  return (
    <iframe
      className={styles.audioOnly}
      src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&playsinline=1&autoplay=1&controls=0`}
      title={title ? `${title} audio` : 'OpenSemiconductor podcast audio'}
      allow="autoplay; encrypted-media"
      aria-hidden="true"
      tabIndex={-1}
    />
  );
}
