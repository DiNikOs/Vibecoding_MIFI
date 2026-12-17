import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="rounded border bg-white p-6 text-center">
      <h1 className="text-2xl font-bold text-slate-900">Маршрут не найден</h1>
      <p className="mt-2 text-slate-600">
        Страница по этому адресу не существует.
      </p>
      <Link
        to="/"
        className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
      >
        Перейти в каталог
      </Link>
    </section>
  );
}
