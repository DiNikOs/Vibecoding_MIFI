import { useState, type SubmitEvent } from 'react';

interface SearchFormProps {
  onSearch: (query: string) => void;
}

export function SearchForm({ onSearch }: SearchFormProps) {
  const [inputValue, setInputValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = inputValue.trim();

    if (trimmed.length === 0) {
      setValidationError('Введите название товара');
      return;
    }

    if (trimmed.length === 1) {
      setValidationError('Введите минимум 2 символа');
      return;
    }

    setValidationError(null);
    onSearch(trimmed);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="flex-1">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Поиск по названию товара..."
            className="w-full rounded border border-slate-300 bg-white px-3 py-2 text-slate-900"
          />
          {validationError && (
            <p className="mt-1 text-sm text-red-600">
              {validationError}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="rounded bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700"
        >
          Найти
        </button>
      </div>
    </form>
  );
}

