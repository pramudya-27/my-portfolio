import Link from 'next/link';
import type { BlogSummary } from '@/lib/types';

export function BlogCard({ post }: { post: BlogSummary }) {
  return (
    <article className="card-aws flex flex-col gap-4 p-6">
      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-white/60">
        <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
        <div className="flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-[10px] text-white/70">
              {tag}
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="text-2xl font-semibold text-white">{post.title}</h3>
        <p className="text-white/70">{post.excerpt}</p>
      </div>
      <div className="mt-auto">
        <Link href={`/blog/${post.slug}`} className="text-sm font-semibold text-accent">
          Read more →
        </Link>
      </div>
    </article>
  );
}
