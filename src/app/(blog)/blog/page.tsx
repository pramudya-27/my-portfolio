import { Suspense } from 'react';
import { BlogList } from '@/components/blog/BlogList';
import { PageTransition } from '@/components/PageTransition';

export const metadata = {
  title: 'Blog'
};

export const revalidate = 300;

export default function BlogPage({ searchParams }: { searchParams: { q?: string; tag?: string } }) {
  const query = searchParams.q ?? '';
  const tag = searchParams.tag ?? '';

  return (
    <PageTransition>
      <section className="mx-auto max-w-6xl px-6">
        <header className="mb-12 space-y-4 text-center md:text-left">
          <h1 className="section-title">Blog</h1>
          <p className="section-subtitle">
            Field notes from building automation, cloud-native architectures, and developer platforms.
          </p>
        </header>
        <Suspense key={`${query}-${tag}`}>
          <BlogList query={query} tag={tag} />
        </Suspense>
      </section>
    </PageTransition>
  );
}
