import { Link } from 'react-router-dom';
import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({
  product,
}: ProductCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div>
        <span className="inline-block rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
          {product.category}
        </span>

        <h2 className="mt-3 break-words text-lg font-semibold text-slate-900">
          <Link
            to={`/products/${product.id}`}
            className="rounded hover:text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            {product.title}
          </Link>
        </h2>
      </div>

      <div className="mt-4">
        <p className="mb-4 text-xl font-bold text-slate-800">{product.price}</p>

        <div className="flex flex-wrap items-center justify-between gap-2">
           
        </div>
      </div>
    </article>
  );
}

