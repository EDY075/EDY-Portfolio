import type { MetadataRoute } from 'next';
import { projects, isIndexableProject } from '@/data/projects';
import { absoluteSiteUrl, siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteUrl) return [];

  const indexableProjects = projects.filter(isIndexableProject);
  const routes = ['/', '/about', '/work', '/capabilities', '/contact', '/privacidade', ...indexableProjects.map((project) => `/work/${project.slug}`)];
  return routes.map((route) => ({
    url: absoluteSiteUrl(route)!,
    changeFrequency: route === '/' ? 'monthly' : 'yearly',
    priority: route === '/' ? 1 : route === '/work' ? 0.9 : 0.7,
  }));
}
