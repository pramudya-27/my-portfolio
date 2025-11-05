import type { Note } from '@/lib/types';

export function NoteCard({ note }: { note: Note }) {
  return (
    <article className="card-aws p-6">
      <div className="flex items-center justify-between text-xs uppercase tracking-wide text-white/60">
        <span>{new Date(note.createdAt).toLocaleDateString()}</span>
        <span className="rounded-full border border-white/10 px-2 py-1 text-[10px] text-white/60">
          {note.visibility === 'PUBLIC' ? 'Public' : 'Private'}
        </span>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-white">{note.title}</h3>
      <p className="mt-2 text-white/70">{note.content}</p>
    </article>
  );
}
