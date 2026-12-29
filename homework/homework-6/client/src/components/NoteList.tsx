import type { Note } from '../types';

interface NoteListProps {
  notes: Note[];
  totalCount: number;
}

export function NoteList({ notes, totalCount }: NoteListProps) {
  if (totalCount === 0) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-6 text-center text-slate-500">
        Заметок пока нет
      </p>
    );
  }

  if (notes.length === 0) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-6 text-center text-slate-500">
        Ничего не найдено
      </p>
    );
  }

  return (
    <div>
      <p className="mb-3 text-sm text-slate-500">Всего заметок: {totalCount}</p>
      <ul className="flex flex-col gap-3">
        {notes.map((note) => (
          <li
            key={note.id}
            className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm"
          >
            <h2 className="text-base font-semibold text-slate-900">
              {note.title}
            </h2>
            {note.category && (
              <p className="mt-1 text-sm text-slate-500">{note.category}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
