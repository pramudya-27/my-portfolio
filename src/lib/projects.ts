import { prisma } from './prisma';
import type { Project } from './types';

export async function getProjects(): Promise<Project[]> {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  return projects.map((project) => ({
    id: project.id,
    title: project.title,
    description: project.description,
    githubUrl: project.githubUrl ?? undefined,
    imageUrl: project.imageUrl ?? undefined,
    tags: project.tags,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString()
  }));
}
