import Link from 'next/link';
import { PageTransition } from '@/components/PageTransition';
import { getProjects } from '@/lib/projects';
import { getAllBlogSummaries } from '@/lib/blog';

export const revalidate = 3600;

export default async function HomePage() {
  const [projects, posts] = await Promise.all([getProjects(), getAllBlogSummaries()]);
  const featuredProjects = projects.slice(0, 3);
  const featuredPosts = posts.slice(0, 3);

  return (
    <PageTransition>
      <section className="mx-auto flex max-w-6xl flex-col gap-16 px-6">
        <div className="flex flex-col items-start gap-8 pt-8 text-left">
          <p className="rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Daimyo713 Portfolio
          </p>
          <h1 className="text-4xl font-bold leading-tight text-white md:text-6xl">
            Empower Ideas. Automate. Deploy with Confidence.
          </h1>
          <p className="max-w-2xl text-lg text-white/70 md:text-xl">
            Cloud architect and automation specialist building scalable, reliable solutions inspired by AWS best practices.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/projects" className="button-aws">
              View Projects
            </Link>
            <Link href="/contact" className="button-aws bg-transparent text-accent ring-2 ring-accent hover:scale-105">
              Contact Me
            </Link>
          </div>
        </div>

        <section className="space-y-8">
          <div>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-subtitle">Scalable solutions with automation, observability, and security at the core.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProjects.length ? (
              featuredProjects.map((project) => (
                <div key={project.id} className="card-aws p-6">
                  <h3 className="text-2xl font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 text-white/70">{project.description}</p>
                  <Link href={project.githubUrl ?? '#'} className="mt-6 inline-flex items-center text-accent">
                    Explore →
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-white/60">Projects coming soon.</p>
            )}
          </div>
        </section>

        <section className="space-y-8">
          <div>
            <h2 className="section-title">Latest Insights</h2>
            <p className="section-subtitle">Thoughts on cloud, automation, and technical leadership.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredPosts.length ? (
              featuredPosts.map((post) => (
                <div key={post.id} className="card-aws p-6">
                  <p className="text-xs uppercase tracking-widest text-white/60">
                    {new Date(post.publishedAt).toLocaleDateString()}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{post.title}</h3>
                  <p className="mt-2 text-white/70">{post.excerpt}</p>
                  <Link href={`/blog/${post.slug}`} className="mt-6 inline-flex items-center text-accent">
                    Read More →
                  </Link>
                </div>
              ))
            ) : (
              <p className="text-white/60">Insights coming soon.</p>
            )}
          </div>
        </section>
      </section>
    </PageTransition>
  );
}
