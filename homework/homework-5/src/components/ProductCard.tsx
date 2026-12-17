import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isFavorite: boolean;
  onToggleFavorite: (id: number) => void;
}

export function ProductCard({
  product,
  isFavorite,
  onToggleFavorite,
}: ProductCardProps) {
  return (
    <article className="flex flex-col justify-between rounded border bg-white p-4">
      <div>
        <span className="inline-block rounded bg-slate-100 px-2 py-1 text-xs text-slate-600">
          {product.category}
        </span>

        <h2 className="mt-2 break-words text-lg font-semibold text-slate-900">
          <Link to={`/products/${product.id}`} className="hover:text-blue-600">
            {product.title}
          </Link>
        </h2>
      </div>

      <div className="mt-4">
        <p className="mb-3 text-lg font-bold text-slate-800">{product.price}</p>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            to={`/products/${product.id}`}
            className="text-sm font-medium text-blue-600 hover:underline"
          >
            Подробнее
          </Link>

          <button
            type="button"
            aria-pressed={isFavorite}
            onClick={() => onToggleFavorite(product.id)}
            className={
              isFavorite
                ? 'rounded border border-red-300 bg-red-50 px-3 py-1.5 text-sm text-red-700'
                : 'rounded border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700'
            }
          >
            {isFavorite ? 'Удалить из избранного' : 'В избранное'}
          </button>
        </div>
      </div>
    </article>
  );
}

