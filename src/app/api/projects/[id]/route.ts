import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const data = await request.json();
  const project = await prisma.project.update({
    where: { id: params.id },
    data: {
      title: data.title,
      description: data.description,
      githubUrl: data.githubUrl,
      imageUrl: data.imageUrl,
      tags: data.tags ?? []
    }
  });
  return NextResponse.json(project);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  await prisma.project.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
