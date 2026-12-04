import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bharatbn.com';
  const now = new Date();

  const staticRoutes = [
    '',
    '/get-listed',
    '/people',
    '/search',
    '/claim',
    '/enterprise',
    '/jobs',
    '/equipment',
    '/connect',
    '/gov',
    '/associations',
    '/institutions',
    '/communities',
    '/pay-as-you-rank',
    '/sdm-dadri',
  ];

  return staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1.0 : 0.8,
  }));
}
