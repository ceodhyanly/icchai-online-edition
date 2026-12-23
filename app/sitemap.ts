import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://icchai.com'
  const now = new Date()
  return [
    { url: base, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/society`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/2026`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${base}/2026/schedule`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${base}/2026/inaugural`, lastModified: now, changeFrequency: 'yearly', priority: 0.5 },
    { url: `${base}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${base}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
