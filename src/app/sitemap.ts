import type { MetadataRoute } from 'next';
import { SITE } from '../lib/site';

const ROUTES = [
  { path: '', priority: 1 },
  { path: '/projects', priority: 0.9 },
  { path: '/about', priority: 0.8 },
  { path: '/contact', priority: 0.7 },
  { path: '/memories', priority: 0.5 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return ROUTES.map(({ path, priority }) => ({
    url: `${SITE.url}${path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority,
  }));
}
