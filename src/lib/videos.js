import videoCatalog from '../../content/videos.json';
import { CATEGORIES, LEGACY_CATEGORY_MAP } from './constants';

const YOUTUBE_ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;

function normalize(value) {
  return String(value || '').toLowerCase().replace(/[\s_&-]/g, '');
}

function resolveCategory(item) {
  const raw = item.category || item.topic || 'Device';
  const key = normalize(raw);
  const slug = LEGACY_CATEGORY_MAP[key] || key;
  const category = CATEGORIES.find((entry) => normalize(entry.slug) === normalize(slug));
  return category || { name: raw, slug };
}

export function hasPlayableVideo(video) {
  return Boolean(video?.youtubeId && YOUTUBE_ID_PATTERN.test(video.youtubeId));
}

export function getYouTubeUrl(video) {
  return hasPlayableVideo(video) ? `https://www.youtube.com/watch?v=${video.youtubeId}` : null;
}

export function getYouTubeThumbnail(video, quality = 'hqdefault') {
  return hasPlayableVideo(video)
    ? `https://i.ytimg.com/vi/${video.youtubeId}/${quality}.jpg`
    : null;
}

export function getAllVideos() {
  return videoCatalog
    .map((video) => {
      const category = resolveCategory(video);
      return {
        ...video,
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

export function getFeaturedVideos(limit = 3) {
  return getAllVideos().slice(0, limit);
}

export function getVideosByCategory(categoryName) {
  if (!categoryName) {
    return getAllVideos();
  }
  return getAllVideos().filter((video) => video.category === categoryName);
}
