import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { marked } from 'marked';
import { calculateReadTime, formatDate, slugify, withBasePath, withBasePathInHtml } from './utils';
import { CATEGORIES, LEGACY_CATEGORY_MAP } from './constants';

function resolveCategory(rawCategory) {
  const clean = String(rawCategory || 'Device').toLowerCase().replace(/[\s_&-]/g, '');
  const direct = CATEGORIES.find(
    (category) => category.slug.toLowerCase().replace(/[\s_&-]/g, '') === clean
  );
  if (direct) return direct;

  const mapped = LEGACY_CATEGORY_MAP[clean] || clean;
  const target = String(mapped).toLowerCase().replace(/[\s_&-]/g, '');
  return CATEGORIES.find(
    (category) => category.slug.toLowerCase().replace(/[\s_&-]/g, '') === target
  ) || {
    name: rawCategory || 'Device',
    slug: mapped,
    color: '#06b6d4'
  };
}

const postsDirectory = path.join(process.cwd(), 'content', 'posts');

function extractSummary(markdownText) {
  if (!markdownText) return '';
  // Remove markdown headers, links, images, HTML tags
  const clean = markdownText
    .replace(/<[^>]*>/g, '')
    .replace(/^#+\s+.*$/gm, '')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1')
    .replace(/[*_~`]/g, '')
    .replace(/---/g, '')
    .trim();
  const firstSentence = clean.split('\n').filter(Boolean)[0] || '';
  return firstSentence.length > 160 ? firstSentence.slice(0, 157) + '...' : firstSentence;
}

export function getAllPosts() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(postsDirectory).filter(file => file.endsWith('.md'));
  const allPostsData = fileNames.map(fileName => {
    const slug = fileName.replace(/\.md$/, '');
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const categoryRaw = (Array.isArray(data.categories) && data.categories.length > 0)
      ? data.categories[0]
      : (data.category || 'Semiconductor');

    const rawDate = data.date
      ? (typeof data.date === 'string' ? data.date : data.date.toISOString().slice(0, 10))
      : '2025-12-01';

    // Normalize category slug and map legacy categories to the current taxonomy.
    const matchedCat = resolveCategory(categoryRaw);

    const imageUrl = withBasePath(data.featuredImage || data.image || data.thumbnail || (Array.isArray(data.photos) && data.photos[0]) || null);
    const description = data.subtitle || data.description || extractSummary(content) || 'Latest technical analysis and industry developments.';

    return {
      id: slug,
      slug,
      title: data.title || slug.replace(/^\d{8}_/, '').replace(/-/g, ' '),
      date: formatDate(rawDate),
      rawDate,
      category: matchedCat.name,
      categorySlug: matchedCat.slug,
      categoryObj: matchedCat,
      tags: Array.isArray(data.tags) ? data.tags : [],
      imageUrl,
      description,
      readTime: calculateReadTime(content),
      style: data.style || 'minimal'
    };
  });

  // Sort posts by date descending
  return allPostsData.sort((a, b) => (a.rawDate < b.rawDate ? 1 : -1));
}

export function getAllPostSlugs() {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }
  const fileNames = fs.readdirSync(postsDirectory).filter(file => file.endsWith('.md'));
  return fileNames.map(fileName => ({
    params: {
      slug: fileName.replace(/\.md$/, '')
    }
  }));
}

export function getPostBySlug(slug) {
  if (!fs.existsSync(postsDirectory)) {
    return null;
  }

  // Find file matching slug directly or decoded
  const fileNames = fs.readdirSync(postsDirectory).filter(file => file.endsWith('.md'));
  const targetFile = fileNames.find(file => {
    const stem = file.replace(/\.md$/, '');
    return stem === slug || decodeURIComponent(slug) === stem;
  });

  if (!targetFile) {
    return null;
  }

  const fullPath = path.join(postsDirectory, targetFile);
  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const { data, content } = matter(fileContents);

  // Extract headings for Table of Contents
  const headings = [];
  const headingRegex = /^##\s+(?:\[([^\]]+)\]\([^)]+\)|(.+))$/gm;
  let match;
  while ((match = headingRegex.exec(content)) !== null) {
    const text = (match[1] || match[2] || '').trim();
    if (text) {
      const id = slugify(text);
      headings.push({ id, text, level: 2 });
    }
  }

  // Configure marked renderer to add IDs to headings for TOC
  const renderer = new marked.Renderer();
  renderer.heading = function({ tokens, depth }) {
    const text = this.parser.parseInline(tokens);
    const id = slugify(text.replace(/<[^>]*>/g, ''));
    return `<h${depth} id="${id}">${text}</h${depth}>\n`;
  };

  // Strip audio players from post content
  const cleanContent = content
    .replace(/<div[^>]*>\s*<audio[\s\S]*?<\/audio>\s*<\/div>/gi, '')
    .replace(/<audio[\s\S]*?<\/audio>/gi, '');

  const contentHtml = withBasePathInHtml(marked.parse(cleanContent, { renderer }));

  const categoryRaw = (Array.isArray(data.categories) && data.categories.length > 0)
    ? data.categories[0]
    : (data.category || 'Semiconductor');

  const rawDate = data.date
    ? (typeof data.date === 'string' ? data.date : data.date.toISOString().slice(0, 10))
    : '2025-12-01';

  const matchedCat = resolveCategory(categoryRaw);

  const imageUrl = withBasePath(data.featuredImage || data.image || data.thumbnail || (Array.isArray(data.photos) && data.photos[0]) || null);
  const description = data.subtitle || data.description || extractSummary(cleanContent) || 'Latest technical analysis and industry developments.';

  return {
    slug: targetFile.replace(/\.md$/, ''),
    title: data.title || targetFile.replace(/^\d{8}_/, '').replace(/-/g, ' '),
    date: formatDate(rawDate),
    rawDate,
    category: matchedCat,
    categorySlug: matchedCat.slug,
    style: data.style || 'minimal',
    tags: Array.isArray(data.tags) ? data.tags : [],
    featuredImage: imageUrl,
    featuredImageCaption: data.imageCaption || data.title,
    imageUrl,
    description,
    readTime: calculateReadTime(cleanContent),
    content: contentHtml,
    headings,
    author: {
      name: data.author || 'OpenSemiconductor Editorial Team',
      avatar: withBasePath('/images/author-photo.jpg'),
      bio: 'OpenSemiconductor delivers daily engineering intelligence, research breakthroughs, and supply chain analysis across the semiconductor ecosystem.'
    }
  };
}

export function getPostsByCategory(categorySlug) {
  const allPosts = getAllPosts();
  const cleanTarget = categorySlug.toLowerCase().replace(/[\s_-]/g, '');
  return allPosts.filter(post => {
    const postCat = post.categorySlug.toLowerCase().replace(/[\s_-]/g, '');
    return postCat === cleanTarget;
  });
}

export function getRelatedPosts(currentSlug, categorySlug, limit = 3) {
  const allPosts = getAllPosts();
  const cleanCat = (categorySlug || '').toLowerCase().replace(/[\s_-]/g, '');
  const sameCat = allPosts.filter(p => p.slug !== currentSlug && p.categorySlug.toLowerCase().replace(/[\s_-]/g, '') === cleanCat);
  if (sameCat.length >= limit) {
    return sameCat.slice(0, limit);
  }
  const others = allPosts.filter(p => p.slug !== currentSlug && !sameCat.includes(p));
  return [...sameCat, ...others].slice(0, limit);
}
