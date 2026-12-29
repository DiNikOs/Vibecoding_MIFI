import type { Note } from '../types';

const API_URL = '/api/items';

export interface CreateNoteInput {
  title: string;
}

/** GET /api/items — получить все заметки. */
export async function fetchNotes(): Promise<Note[]> {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return (await response.json()) as Note[];
}

/** POST /api/items — создать заметку и вернуть её с присвоенным id. */
export async function createNote(input: CreateNoteInput): Promise<Note> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  return (await response.json()) as Note;
}
