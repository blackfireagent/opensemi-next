/**
 * Prefix local asset paths with the Next.js basePath used on GitHub Pages.
 * External URLs, data URLs, and already-prefixed paths are returned unchanged.
 */
const BASE_PATH = (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, '');

export function withBasePath(path) {
  if (!path || typeof path !== 'string') return path;
  if (/^(https?:)?\/\//.test(path) || path.startsWith('data:') || path.startsWith('mailto:') || path.startsWith('#')) {
    return path;
  }
  if (!BASE_PATH) return path;
  if (path.startsWith(`${BASE_PATH}/`)) return path;
  return `${BASE_PATH}${path.startsWith('/') ? '' : '/'}${path}`;
}

export function withBasePathInHtml(html) {
  if (!html || !BASE_PATH) return html;
  return html.replace(/\b(src|href)="(\/(?!\/)[^"]*)"/g, (match, attr, path) => {
    if (path.startsWith(`${BASE_PATH}/`)) return match;
    return `${attr}="${BASE_PATH}${path}"`;
  });
}

/**
 * Format a date string
 * @param {string|Date} date - The date to format
 * @returns {string} Formatted date (e.g. "June 12, 2023")
 */
export function formatDate(date) {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  return dateObj.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

/**
 * Calculate reading time for a text
 * @param {string} text - The content to analyze
 * @param {number} wordsPerMinute - Words per minute reading speed (default: 200)
 * @returns {string} Formatted reading time (e.g. "5 min read")
 */
export function calculateReadTime(text, wordsPerMinute = 200) {
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  
  return `${minutes} min read`;
}

/**
 * Truncate text to a specified length
 * @param {string} text - The text to truncate
 * @param {number} length - Maximum length (default: 100)
 * @returns {string} Truncated text with ellipsis if needed
 */
export function truncateText(text, length = 100) {
  if (text.length <= length) return text;
  
  return text.slice(0, length).trim() + '...';
}

/**
 * Generate a slug from a string
 * @param {string} text - The text to convert to a slug
 * @returns {string} URL-friendly slug
 */
export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/\s+/g, '-')    // Replace spaces with hyphens
    .replace(/-+/g, '-')     // Replace multiple hyphens with a single one
    .trim();
}
