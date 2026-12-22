import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/', '/dashboard', '/login', '/verify'],
      },
    ],
    sitemap: 'https://icchai.com/sitemap.xml',
  }
}
