import React, { useEffect, useMemo, useState } from 'react';
import {
  getPodcastCover,
  getPodcastYouTubeUrl,
  hasPlayablePodcast,
} from '../../lib/podcasts';
import YouTubeAudio from '../media/YouTubeAudio';
import styles from './PodcastGrid.module.css';

function Waveform({ className = '' }) {
  return (
    <span className={`${styles.waveform} ${className}`} aria-hidden="true">
      {Array.from({ length: 18 }).map((_, index) => (
        <span
          key={index}
          className={styles.bar}
          style={{ height: `${18 + ((index * 13) % 30)}px` }}
        />
      ))}
    </span>
  );
}

export default function PodcastGrid({
  podcasts = [],
  title = 'Latest Podcasts',
  description = 'Audio briefings on the silicon stack. Listen here; media stays on YouTube.',
  className = '',
}) {
  const firstPlayable = useMemo(
    () => podcasts.find((podcast) => hasPlayablePodcast(podcast)) || podcasts[0],
    [podcasts]
  );
  const [activeId, setActiveId] = useState(firstPlayable?.id || null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!podcasts.some((podcast) => podcast.id === activeId)) {
      setActiveId(firstPlayable?.id || null);
      setPlaying(false);
    }
  }, [podcasts, activeId, firstPlayable]);

  if (!podcasts.length) {
    return null;
  }

  const active = podcasts.find((podcast) => podcast.id === activeId) || firstPlayable;
  const activePlayable = hasPlayablePodcast(active);
  const activeCover = getPodcastCover(active);
  const activeUrl = getPodcastYouTubeUrl(active);

  const selectEpisode = (podcast) => {
    const playable = hasPlayablePodcast(podcast);
    if (podcast.id === activeId) {
      if (playable) {
        setPlaying((current) => !current);
      }
      return;
    }
    setActiveId(podcast.id);
    setPlaying(playable);
  };

  return (
    <section className={`${styles.section} ${className}`}>
      {title && <h2 className={styles.sectionTitle}>{title}</h2>}
      {description && <p className={styles.sectionDescription}>{description}</p>}

      <div className={styles.layout}>
        <article className={styles.featured}>
          <div className={styles.cover}>
            {activeCover ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img className={styles.coverImage} src={activeCover} alt={`${active.title} cover`} />
            ) : (
              <div className={styles.coverPlaceholder}>
                <Waveform className={styles.heroWaveform} />
              </div>
            )}
          </div>

          <div className={styles.featuredBody}>
            <span className={styles.eyebrow}>Now in focus</span>
            <h3 className={styles.featuredTitle}>{active.title}</h3>
            {active.description && <p className={styles.featuredDescription}>{active.description}</p>}

            <div className={styles.featuredMeta}>
              <span className={styles.topic}>{active.category || active.topic}</span>
              <span>{active.published}</span>
              {active.duration && <span>{active.duration}</span>}
            </div>

            <div className={styles.featuredActions}>
              <button
                type="button"
                className={styles.primaryButton}
                onClick={() => selectEpisode(active)}
                disabled={!activePlayable}
              >
                {!activePlayable ? 'In production' : playing ? '❚❚ Playing' : '▶ Listen here'}
              </button>
              {activePlayable && (
                <a
                  className={styles.secondaryLink}
                  href={activeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open on YouTube ↗
                </a>
              )}
            </div>

            {playing && activePlayable && (
              <>
                <p className={styles.audioNote}>Playing audio only. The video stays on YouTube.</p>
                <YouTubeAudio youtubeId={active.youtubeId} title={active.title} />
              </>
            )}
          </div>
        </article>

        <ol className={styles.episodeList} aria-label="Podcast episodes">
          {podcasts.map((podcast, index) => {
            const playable = hasPlayablePodcast(podcast);
            const isActive = podcast.id === activeId;
            const cover = getPodcastCover(podcast);
            return (
              <li key={podcast.id} className={isActive ? styles.episodeActive : ''}>
                <button
                  type="button"
                  className={styles.episodeButton}
                  onClick={() => selectEpisode(podcast)}
                  aria-current={isActive ? 'true' : undefined}
                >
                  <span className={styles.episodeNumber}>{String(index + 1).padStart(2, '0')}</span>
                  {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className={styles.episodeCover} src={cover} alt="" loading="lazy" />
                  ) : (
                    <span className={styles.episodeCoverPlaceholder} aria-hidden="true" />
                  )}
                  <span className={styles.episodeText}>
                    <span className={styles.episodeTitle}>{podcast.title}</span>
                    <span className={styles.episodeMeta}>
                      {podcast.category || podcast.topic}
                      {podcast.published ? ` · ${podcast.published}` : ''}
                      {podcast.duration ? ` · ${podcast.duration}` : ''}
                    </span>
                  </span>
                  <span className={styles.episodeState} aria-hidden="true">
                    {!playable ? '…' : isActive && playing ? '❚❚' : '▶'}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
