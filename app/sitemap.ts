import type { MetadataRoute } from 'next';

const baseUrl = 'https://www.grandstrategy.llc';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    { path: '/', priority: 1, changeFrequency: 'monthly' as const },
    { path: '/ai-readiness', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/ai-workflow-solutions', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/copilot-training', priority: 0.9, changeFrequency: 'weekly' as const },
    { path: '/emotional-intelligence/p/emotional-intelligence-msceit-assessment-coaching-session-e9g35', priority: 0.8, changeFrequency: 'monthly' as const },
    { path: '/orchestra-workforce-culture', priority: 0.9, changeFrequency: 'monthly' as const },
    { path: '/capabilitystatement', priority: 0.7, changeFrequency: 'monthly' as const },
    { path: '/faq', priority: 0.8, changeFrequency: 'monthly' as const },
  ];

  return routes.map(({ path, priority, changeFrequency }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date('2026-12-07'),
    changeFrequency,
    priority,
  }));
}
