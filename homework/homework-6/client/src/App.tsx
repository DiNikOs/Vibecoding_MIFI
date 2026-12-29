import { useEffect, useState } from 'react';
import type { Note, RequestStatus } from './types';
import { createNote, fetchNotes } from './api/notes';
import { NoteForm } from './components/NoteForm';
import { NoteList } from './components/NoteList';
import { RequestState } from './components/RequestState';

export default function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [status, setStatus] = useState<RequestStatus>('loading');
  const [searchQuery, setSearchQuery] = useState('');

  // GET /api/items при загрузке страницы.
  useEffect(() => {
    async function loadNotes() {
      setStatus('loading');
      try {
        const data = await fetchNotes();
        setNotes(data);
        setStatus('ready');
      } catch {
        setStatus('error');
      }
    }

    void loadNotes();
  }, []);

  // POST /api/items — при успехе добавляем заметку в состояние без перезагрузки.
  const handleCreate = async (title: string) => {
    const created = await createNote({ title });
    setNotes((prev) => [...prev, created]);
    // Если список ранее был в состоянии ошибки — показываем данные снова.
    setStatus('ready');
  };

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredNotes = normalizedQuery
    ? notes.filter(
        (note) =>
          note.title.toLowerCase().includes(normalizedQuery) ||
          note.category.toLowerCase().includes(normalizedQuery),
      )
    : notes;

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-6">
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Заметки
          </h1>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <NoteForm onCreate={handleCreate} />

        <div className="mb-6">
          <label htmlFor="notes-search" className="sr-only">
            Поиск заметок
          </label>
          <input
            id="notes-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Поиск по заметкам…"
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900"
          />
        </div>

        <RequestState
          status={status}
          loadingText="Загрузка заметок…"
          errorText="Не удалось загрузить заметки. Проверьте, запущен ли сервер."
        >
          <NoteList notes={filteredNotes} totalCount={notes.length} />
        </RequestState>
      </main>
    </div>
  );
}
