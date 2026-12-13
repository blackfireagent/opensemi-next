import podcastCatalog from '../../content/podcasts.json';
import { CATEGORIES, TOPIC_CATEGORY_MAP } from './constants';
import { withBasePath } from './utils';

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

function normalize(value) {
  return String(value || '').toLowerCase().replace(/[\s_&-]/g, '');
}

function resolveCategory(item) {
  const raw = item.category || item.topic || 'Device';
  const key = normalize(raw);
  const slug = TOPIC_CATEGORY_MAP[key] || key;
  const category = CATEGORIES.find((entry) => normalize(entry.slug) === normalize(slug));
  return category || { name: raw, slug };
}

export function hasPlayablePodcast(podcast) {
  return Boolean(podcast?.youtubeId && YOUTUBE_ID_PATTERN.test(podcast.youtubeId));
}

export function getPodcastYouTubeUrl(podcast) {
  return hasPlayablePodcast(podcast)
    ? `https://www.youtube.com/watch?v=${podcast.youtubeId}`
    : null;
}

export function getPodcastThumbnail(podcast, quality = 'hqdefault') {
  return hasPlayablePodcast(podcast)
    ? `https://i.ytimg.com/vi/${podcast.youtubeId}/${quality}.jpg`
    : null;
}

/**
 * Prefer the episode-specific local cover published with the catalog.
 * Fall back to the YouTube thumbnail for older episodes without cover art.
 */
export function getPodcastCover(podcast) {
  if (podcast?.cover) {
    return withBasePath(podcast.cover);
  }
  return getPodcastThumbnail(podcast);
}

export function getAllPodcasts() {
  return podcastCatalog
    .map((podcast) => {
      const category = resolveCategory(podcast);
      return {
        ...podcast,
        category: category.name,
        categorySlug: category.slug,
      };
    })
    .sort((a, b) => {
      const left = a.published || '';
      const right = b.published || '';
      return right.localeCompare(left);
    });
}

export function getFeaturedPodcasts(limit = 3) {
  return getAllPodcasts().slice(0, limit);
}
