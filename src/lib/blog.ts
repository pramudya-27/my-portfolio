import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import MarkdownIt from 'markdown-it';
import { prisma } from './prisma';
import type { BlogPost, BlogSummary } from './types';

const postsDirectory = path.join(process.cwd(), 'posts');
const md = new MarkdownIt({ html: true, linkify: true, typographer: true });

function readMarkdownPosts(): BlogPost[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith('.md') || file.endsWith('.mdx'))
    .map((filename) => {
      const slug = filename.replace(/\.mdx?$/, '');
      const filePath = path.join(postsDirectory, filename);
      const fileContents = fs.readFileSync(filePath, 'utf-8');
      const { data, content } = matter(fileContents);

      const publishedAt = data.date ? new Date(data.date).toISOString() : new Date().toISOString();
      const excerpt = data.excerpt ?? content.slice(0, 180).replace(/\s+/g, ' ') + '...';
      const tags = Array.isArray(data.tags) ? data.tags : [];

      return {
        id: `markdown-${slug}`,
        slug,
        title: data.title ?? slug,
        excerpt,
        content: md.render(content),
        tags,
        publishedAt,
        source: 'markdown' as const
      };
    });
}

export async function getAllBlogSummaries(): Promise<BlogSummary[]> {
  const markdownPosts = readMarkdownPosts();
  const dbPosts = await prisma.blogPost.findMany({ orderBy: { publishedAt: 'desc' } });

  const mappedDbPosts: BlogPost[] = dbPosts.map((post) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    tags: post.tags,
    publishedAt: post.publishedAt.toISOString(),
    source: 'database'
  }));

  return [...markdownPosts, ...mappedDbPosts]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .map(({ content, ...summary }) => summary);
}

export async function getBlogPostBySlug(slug: string): Promise<BlogPost | null> {
  const markdownPosts = readMarkdownPosts();
  const markdownMatch = markdownPosts.find((post) => post.slug === slug);
  if (markdownMatch) return markdownMatch;

  const dbPost = await prisma.blogPost.findUnique({ where: { slug } });
  if (!dbPost) return null;

  return {
    id: dbPost.id,
    slug: dbPost.slug,
    title: dbPost.title,
    excerpt: dbPost.excerpt,
    content: md.render(dbPost.content),
    tags: dbPost.tags,
    publishedAt: dbPost.publishedAt.toISOString(),
    source: 'database'
  };
}
