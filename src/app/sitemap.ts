import type { MetadataRoute } from 'next';
import { getAllBlogSummaries } from '@/lib/blog';
import { getProjects } from '@/lib/projects';

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://daimyo713-portfolio.example.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([getAllBlogSummaries(), getProjects()]);

  const staticRoutes: MetadataRoute.Sitemap = ['/', '/projects', '/blog', '/notes', '/contact'].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly',
    priority: path === '/' ? 1 : 0.7
  }));

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt).toISOString(),
    changeFrequency: 'weekly',
    priority: 0.6
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${baseUrl}/projects#${project.id}`,
    lastModified: project.updatedAt,
    changeFrequency: 'monthly',
    priority: 0.5
  }));

  return [...staticRoutes, ...postRoutes, ...projectRoutes];
}
