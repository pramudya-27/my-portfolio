import { redirect } from 'next/navigation';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { AdminDashboard } from '@/components/admin/AdminDashboard';

export const metadata = { title: 'Admin Dashboard' };

export default async function AdminPage() {
  const session = await auth();
  if (!session) {
    redirect('/admin/login');
  }

  const [projects, posts, notes] = await Promise.all([
    prisma.project.findMany({ orderBy: { createdAt: 'desc' } }),
    prisma.blogPost.findMany({ orderBy: { publishedAt: 'desc' } }),
    prisma.note.findMany({ orderBy: { createdAt: 'desc' } })
  ]);

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <AdminDashboard
        projects={projects.map((project) => ({
          ...project,
          createdAt: project.createdAt.toISOString(),
          updatedAt: project.updatedAt.toISOString()
        }))}
        posts={posts.map((post) => ({
          ...post,
          createdAt: post.createdAt.toISOString(),
          updatedAt: post.updatedAt.toISOString(),
          publishedAt: post.publishedAt.toISOString()
        }))}
        notes={notes.map((note) => ({
          ...note,
          createdAt: note.createdAt.toISOString(),
          updatedAt: note.updatedAt.toISOString()
        }))}
      />
    </div>
  );
}
