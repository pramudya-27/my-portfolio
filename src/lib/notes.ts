import { prisma } from './prisma';
import type { Note } from './types';

export async function getPublicNotes(): Promise<Note[]> {
  const notes = await prisma.note.findMany({
    where: { visibility: 'PUBLIC' },
    orderBy: { createdAt: 'desc' }
  });

  return notes.map((note) => ({
    id: note.id,
    title: note.title,
    content: note.content,
    visibility: note.visibility,
    createdAt: note.createdAt.toISOString(),
    updatedAt: note.updatedAt.toISOString()
  }));
}
