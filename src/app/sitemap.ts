import type { MetadataRoute } from 'next';
import { getPublishedCourses } from '@/features/courses/queries';
import { getCulturalArticles, getPublishedStories } from '@/features/cultural/queries';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://tavlanguagehub.com';

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/courses`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/translate`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/daily`, changeFrequency: 'daily', priority: 0.85 },
    { url: `${baseUrl}/stories`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/proverbs`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/explore`, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${baseUrl}/library`, changeFrequency: 'weekly', priority: 0.85 },
  ];

  const [courses, stories, articles] = await Promise.all([
    getPublishedCourses(),
    getPublishedStories(),
    getCulturalArticles(),
  ]);

  const courseRoutes: MetadataRoute.Sitemap = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const storyRoutes: MetadataRoute.Sitemap = stories.map((story) => ({
    url: `${baseUrl}/stories/${story.slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${baseUrl}/explore/${article.slug}`,
    changeFrequency: 'monthly',
    priority: 0.75,
  }));

  return [...staticRoutes, ...courseRoutes, ...storyRoutes, ...articleRoutes];
}
