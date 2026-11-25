import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://tavlanguagehub.com';

  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/about', '/courses', '/courses/'],
        disallow: ['/admin', '/dashboard', '/learn', '/api', '/auth', '/checkout'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
