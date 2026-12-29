import { useState, type SubmitEvent } from 'react';

interface NoteFormProps {
  onCreate: (title: string) => Promise<void>;
}

export function NoteForm({ onCreate }: NoteFormProps) {
  const [title, setTitle] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Пустая строка или строка из одних пробелов — запрос не отправляем.
    if (title.trim().length === 0) {
      setValidationError('Введите название заметки');
      return;
    }

    setValidationError(null);
    setSubmitError(null);
    setSubmitting(true);
    try {
      await onCreate(title.trim());
      // Успешная отправка: очищаем поле ввода.
      setTitle('');
    } catch {
      setSubmitError('Не удалось сохранить заметку. Проверьте, запущен ли сервер.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6" noValidate>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1">
          <label htmlFor="note-title" className="sr-only">
            Название заметки
          </label>
          <input
            id="note-title"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (validationError) setValidationError(null);
            }}
            placeholder="Название заметки"
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="rounded bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Сохранение…' : 'Добавить'}
        </button>
      </div>

      {validationError && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {validationError}
        </p>
      )}
      {submitError && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {submitError}
        </p>
      )}
    </form>
  );
}
