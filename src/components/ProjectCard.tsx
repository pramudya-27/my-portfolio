import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/types';

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card-aws overflow-hidden">
      <div className="relative aspect-video">
        <Image
          src={project.imageUrl ?? '/images/projects/default.jpg'}
          alt={project.title}
          fill
          className="object-cover"
        />
      </div>
      <div className="space-y-3 p-6">
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="text-white/70">{project.description}</p>
        <div className="flex items-center justify-between">
          <Link href={project.githubUrl ?? '#'} className="text-sm font-semibold text-accent hover:text-orange-300">
            View on GitHub
          </Link>
          {project.tags?.length ? (
            <div className="flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </article>
  );
}
