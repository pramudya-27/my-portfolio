'use client';

import { useState, useTransition, type FormEvent } from 'react';
import { signOut } from 'next-auth/react';

type ProjectEntity = {
  id: string;
  title: string;
  description: string;
  githubUrl: string | null;
  imageUrl: string | null;
  tags: string[];
  createdAt: string;
  updatedAt: string;
};

type BlogPostEntity = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

type NoteEntity = {
  id: string;
  title: string;
  content: string;
  visibility: 'PUBLIC' | 'PRIVATE';
  createdAt: string;
  updatedAt: string;
};

interface AdminDashboardProps {
  projects: ProjectEntity[];
  posts: BlogPostEntity[];
  notes: NoteEntity[];
}

export function AdminDashboard({ projects, posts, notes }: AdminDashboardProps) {
  const [projectList, setProjectList] = useState(projects);
  const [postList, setPostList] = useState(posts);
  const [noteList, setNoteList] = useState(notes);
  const [isPending, startTransition] = useTransition();

  async function handleCreate(url: string, payload: unknown, updater: (data: any) => void) {
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!response.ok) {
      throw new Error('Request failed');
    }
    const data = await response.json();
    updater(data);
  }

  const onCreateProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const payload = {
        title: formData.get('title'),
        description: formData.get('description'),
        githubUrl: formData.get('githubUrl'),
        imageUrl: formData.get('imageUrl'),
        tags: (formData.get('tags') as string)?.split(',').map((tag) => tag.trim()).filter(Boolean)
      };
      await handleCreate('/api/projects', payload, (project) => setProjectList((prev) => [project, ...prev]));
      event.currentTarget.reset();
    });
  };

  const onCreatePost = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const payload = {
        slug: formData.get('slug'),
        title: formData.get('title'),
        excerpt: formData.get('excerpt'),
        content: formData.get('content'),
        tags: (formData.get('tags') as string)?.split(',').map((tag) => tag.trim()).filter(Boolean),
        publishedAt: formData.get('publishedAt')
      };
      await handleCreate('/api/posts', payload, (post) => setPostList((prev) => [post, ...prev]));
      event.currentTarget.reset();
    });
  };

  const onCreateNote = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const payload = {
        title: formData.get('title'),
        content: formData.get('content'),
        visibility: formData.get('visibility')
      };
      await handleCreate('/api/notes', payload, (note) => setNoteList((prev) => [note, ...prev]));
      event.currentTarget.reset();
    });
  };

  async function handleDelete(url: string, id: string, setter: (fn: (items: any[]) => any[]) => void) {
    const response = await fetch(`${url}/${id}`, { method: 'DELETE' });
    if (!response.ok) throw new Error('Delete failed');
    setter((prev) => prev.filter((item: any) => item.id !== id));
  }

  return (
    <div className="space-y-10">
      <div className="flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#1c2733] p-6 shadow-aws md:flex-row">
        <div>
          <h1 className="text-3xl font-bold text-white">Admin Console</h1>
          <p className="text-white/60">Manage projects, blog posts, and learning notes in one place.</p>
        </div>
        <button onClick={() => signOut({ callbackUrl: '/' })} className="button-aws bg-transparent text-accent ring-2 ring-accent">
          Sign Out
        </button>
      </div>

      <section className="grid gap-8 lg:grid-cols-3">
        <div className="rounded-2xl bg-[#1c2733] p-6 shadow-aws lg:col-span-1">
          <h2 className="text-xl font-semibold text-white">New Project</h2>
          <form action={onCreateProject} className="mt-4 space-y-4">
            <input name="title" placeholder="Title" required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <textarea name="description" placeholder="Description" required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <input name="githubUrl" placeholder="GitHub URL" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <input name="imageUrl" placeholder="Image URL" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <input name="tags" placeholder="Tags (comma separated)" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <button type="submit" className="button-aws w-full" disabled={isPending}>
              {isPending ? 'Saving...' : 'Create Project'}
            </button>
          </form>
        </div>
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-white">Projects</h3>
          <ul className="space-y-3">
            {projectList.map((project) => (
              <li key={project.id} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-white/80">
                <span>{project.title}</span>
                <button onClick={() => handleDelete('/api/projects', project.id, setProjectList)} className="text-sm text-red-400 hover:text-red-300">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        <div className="rounded-2xl bg-[#1c2733] p-6 shadow-aws lg:col-span-1">
          <h2 className="text-xl font-semibold text-white">New Blog Post</h2>
          <form action={onCreatePost} className="mt-4 space-y-4">
            <input name="slug" placeholder="Slug" required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <input name="title" placeholder="Title" required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <textarea name="excerpt" placeholder="Excerpt" required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <textarea name="content" placeholder="Markdown Content" required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" rows={6} />
            <input name="tags" placeholder="Tags (comma separated)" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <input name="publishedAt" type="datetime-local" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <button type="submit" className="button-aws w-full" disabled={isPending}>
              {isPending ? 'Saving...' : 'Publish Post'}
            </button>
          </form>
        </div>
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-white">Blog Posts</h3>
          <ul className="space-y-3">
            {postList.map((post) => (
              <li key={post.id} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-white/80">
                <div>
                  <p className="font-semibold text-white">{post.title}</p>
                  <p className="text-xs text-white/60">/{post.slug}</p>
                </div>
                <button onClick={() => handleDelete('/api/posts', post.id, setPostList)} className="text-sm text-red-400 hover:text-red-300">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-3">
        <div className="rounded-2xl bg-[#1c2733] p-6 shadow-aws lg:col-span-1">
          <h2 className="text-xl font-semibold text-white">New Note</h2>
          <form action={onCreateNote} className="mt-4 space-y-4">
            <input name="title" placeholder="Title" required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" />
            <textarea name="content" placeholder="Content" required className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white" rows={4} />
            <select name="visibility" defaultValue="PUBLIC" className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-white">
              <option value="PUBLIC">Public</option>
              <option value="PRIVATE">Private</option>
            </select>
            <button type="submit" className="button-aws w-full" disabled={isPending}>
              {isPending ? 'Saving...' : 'Add Note'}
            </button>
          </form>
        </div>
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-white">Notes</h3>
          <ul className="space-y-3">
            {noteList.map((note) => (
              <li key={note.id} className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3 text-white/80">
                <div>
                  <p className="font-semibold text-white">{note.title}</p>
                  <p className="text-xs text-white/60">{note.visibility}</p>
                </div>
                <button onClick={() => handleDelete('/api/notes', note.id, setNoteList)} className="text-sm text-red-400 hover:text-red-300">
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
