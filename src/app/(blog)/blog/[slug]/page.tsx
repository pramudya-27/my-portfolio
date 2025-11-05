import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getBlogPostBySlug, getAllBlogSummaries } from '@/lib/blog';
import { PageTransition } from '@/components/PageTransition';

export async function generateStaticParams() {
  const posts = await getAllBlogSummaries();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) return { title: 'Post not found' };
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article'
    }
  };
}

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getBlogPostBySlug(params.slug);
  if (!post) return notFound();

  return (
    <PageTransition>
      <article className="mx-auto max-w-4xl px-6">
        <header className="mb-12 space-y-4">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">
            {new Date(post.publishedAt).toLocaleDateString()}
          </p>
          <h1 className="text-4xl font-bold text-white">{post.title}</h1>
          <div className="flex flex-wrap gap-2 text-xs uppercase tracking-wide text-white/50">
            {post.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-white/10 px-3 py-1">
                {tag}
              </span>
            ))}
          </div>
        </header>
        <div className="prose prose-invert prose-lg max-w-none">
          <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </div>
      </article>
    </PageTransition>
  );
}
