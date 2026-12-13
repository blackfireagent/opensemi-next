import React from 'react';
import styles from './YouTubeEmbed.module.css';

/**
 * Privacy-enhanced inline YouTube player.
 * The media stays on YouTube, but playback happens inside the website.
 */
export default function YouTubeEmbed({ youtubeId, title, autoplay = false }) {
  if (!youtubeId) {
    return null;
  }

  return (
    <div className={styles.frame}>
      <iframe
        className={styles.iframe}
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&playsinline=1${autoplay ? '&autoplay=1' : ''}`}
        title={title || 'OpenSemiconductor media'}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
