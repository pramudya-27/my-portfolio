import { getPublicNotes } from '@/lib/notes';
import { PageTransition } from '@/components/PageTransition';
import { NoteCard } from '@/components/NoteCard';

export const metadata = { title: 'Notes' };

export const revalidate = 600;

export default async function NotesPage() {
  const notes = await getPublicNotes();

  return (
    <PageTransition>
      <section className="mx-auto max-w-6xl px-6">
        <header className="mb-12 space-y-4 text-center md:text-left">
          <h1 className="section-title">Learning Log</h1>
          <p className="section-subtitle">Quick notes from daily experiments, architecture reviews, and lessons learned.</p>
        </header>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {notes.length ? notes.map((note) => <NoteCard key={note.id} note={note} />) : <p className="text-white/60">No notes yet.</p>}
        </div>
      </section>
    </PageTransition>
  );
}
