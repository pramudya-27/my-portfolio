import Link from 'next/link';
import { getAllBlogSummaries } from '@/lib/blog';
import { BlogCard } from '../BlogCard';

export async function BlogList({ query, tag }: { query: string; tag: string }) {
  const posts = await getAllBlogSummaries();

  const filtered = posts.filter((post) => {
    const matchesQuery = query
      ? [post.title, post.excerpt, post.tags.join(' ')].join(' ').toLowerCase().includes(query.toLowerCase())
      : true;
    const matchesTag = tag ? post.tags.includes(tag) : true;
    return matchesQuery && matchesTag;
  });

  const tags = Array.from(new Set(posts.flatMap((post) => post.tags))).sort();

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <form className="flex w-full flex-col gap-4 md:w-auto md:flex-row">
          <input
            type="search"
            name="q"
            defaultValue={query}
            placeholder="Search posts..."
            className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 focus:border-accent focus:outline-none"
          />
          <select
            name="tag"
            defaultValue={tag}
            className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none md:w-48"
          >
            <option value="">All tags</option>
            {tags.map((tagOption) => (
              <option key={tagOption} value={tagOption}>
                {tagOption}
              </option>
            ))}
          </select>
          <button type="submit" className="button-aws md:w-auto">
            Filter
          </button>
        </form>
        <Link href="/admin" className="text-sm text-white/50 hover:text-accent">
          Admin
        </Link>
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.length ? (
          filtered.map((post) => <BlogCard key={post.id} post={post} />)
        ) : (
          <p className="text-white/60">No posts found.</p>
        )}
      </div>
    </div>
  );
}
