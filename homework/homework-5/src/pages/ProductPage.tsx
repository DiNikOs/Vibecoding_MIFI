import { Link, useParams } from 'react-router-dom';
import type { Product } from '../types';
import { RequestState, type RequestStatus } from '../components/RequestState';

interface ProductPageProps {
  products: Product[];
  status: RequestStatus;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export function ProductPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: ProductPageProps) {
  const { id } = useParams();

  if (status !== 'ready') {
    return <RequestState status={status} />;
  }

  const productId = Number(id);
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return (
      <section className="rounded border bg-white p-6 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Товар не найден</h1>
        <p className="mt-2 text-slate-600">
          Запрашиваемый товар отсутствует в каталоге.
        </p>
        <Link
          to="/"
          className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Вернуться в каталог
        </Link>
      </section>
    );
  }

  const isFavorite = favoriteIds.includes(product.id);

  return (
    <section className="rounded border bg-white p-6">
      <div className="mb-4">
        <Link
          to="/"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Назад в каталог
        </Link>
      </div>

      <span className="inline-block rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">
        {product.category}
      </span>

      <h1 className="mt-3 break-words text-2xl font-bold text-slate-900 sm:text-3xl">
        {product.title}
      </h1>

      <p className="mt-4 text-2xl font-bold text-slate-800">{product.price}</p>

      <div className="mt-6">
        <button
          type="button"
          aria-pressed={isFavorite}
          onClick={() => onToggleFavorite(product.id)}
          className={
            isFavorite
              ? 'rounded border border-red-300 bg-red-50 px-4 py-2 font-medium text-red-700 hover:bg-red-100'
              : 'rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700'
          }
        >
          {isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'}
        </button>
      </div>
    </section>
  );
}
