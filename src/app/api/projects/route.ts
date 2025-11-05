import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(projects);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const data = await request.json();
  const project = await prisma.project.create({
    data: {
      title: data.title,
      description: data.description,
      githubUrl: data.githubUrl,
      imageUrl: data.imageUrl,
      tags: data.tags ?? []
    }
  });
  return NextResponse.json(project, { status: 201 });
}
