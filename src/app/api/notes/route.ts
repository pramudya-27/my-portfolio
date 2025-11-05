import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const notes = await prisma.note.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json(notes);
}

export async function POST(request: Request) {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const data = await request.json();
  const note = await prisma.note.create({
    data: {
      title: data.title,
      content: data.content,
      visibility: data.visibility ?? 'PUBLIC'
    }
  });
  return NextResponse.json(note, { status: 201 });
}
