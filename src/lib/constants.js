// Site information
export const SITE_NAME = 'OpenSemiconductor';
export const SITE_DESCRIPTION = 'Daily intelligence, research breakthroughs, and technical analysis on semiconductors, lithography, etch, and devices.';
export const SITE_URL = 'https://opensemi.org';

// Categories
export const CATEGORIES = [
  {
    id: 1,
    name: 'Device',
    slug: 'device',
    description: 'Novel device designs, memory cells, transistors, and device physics.',
    color: '#8b5cf6'
  },
  {
    id: 2,
    name: 'EDA',
    slug: 'eda',
    description: 'Tools and methods that assist or accelerate chip design and verification.',
    color: '#3b82f6'
  },
  {
    id: 3,
    name: 'Manufacturing',
    slug: 'manufacturing',
    description: 'Fabrication, packaging, yield, test, and production improvements.',
    color: '#06b6d4'
  },
  {
    id: 4,
    name: 'Litho',
    slug: 'litho',
    description: 'EUV/DUV lithography, masks, resists, and patterning.',
    color: '#0ea5e9'
  },
  {
    id: 5,
    name: 'Etch & Deposition',
    slug: 'etch-deposition',
    description: 'Etch, deposition, cleaning, and process modules.',
    color: '#ec4899'
  },
  {
    id: 6,
    name: 'Algorithm',
    slug: 'algorithm',
    description: 'Novel algorithms that enable devices, computation, design, or manufacturing.',
    color: '#10b981'
  }
];

// Legacy post categories map to the current taxonomy.
export const LEGACY_CATEGORY_MAP = {
  semiconductor: 'manufacturing',
  machinelearning: 'algorithm',
  lithography: 'litho',
  etch: 'etch-deposition',
  device: 'device'
};

// Media topic aliases (topics are not categories, but need a display category).
export const TOPIC_CATEGORY_MAP = {
  ...LEGACY_CATEGORY_MAP,
  memory: 'device'
};

// Navigation links
export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/posts', label: 'Posts' },
  { href: '/podcasts', label: 'Podcasts' },
  { href: '/videos', label: 'Videos' },
  { href: '/about', label: 'About' }
];

// Footer links
export const FOOTER_LINKS = [
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/contact', label: 'Contact' }
];

// Social links
export const SOCIAL_LINKS = [
  { href: 'https://twitter.com', label: 'Twitter', icon: 'twitter' },
  { href: 'https://linkedin.com', label: 'LinkedIn', icon: 'linkedin' },
  { href: 'https://instagram.com', label: 'Instagram', icon: 'instagram' }
]; 