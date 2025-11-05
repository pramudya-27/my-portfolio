import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const data = await request.json();
  const note = await prisma.note.update({
    where: { id: params.id },
    data: {
      title: data.title,
      content: data.content,
      visibility: data.visibility ?? 'PUBLIC'
    }
  });
  return NextResponse.json(note);
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  await prisma.note.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
