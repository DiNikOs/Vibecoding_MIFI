import type { Product } from '../types';
import { ProductList } from '../components/ProductList';
import { RequestState, type RequestStatus } from '../components/RequestState';

interface FavoritesPageProps {
  products: Product[];
  status: RequestStatus;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export function FavoritesPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: FavoritesPageProps) {
  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id)
  );

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        Избранное
      </h1>

      {status !== 'ready' ? (
        <RequestState status={status} />
      ) : (
        <ProductList
          products={favoriteProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
          emptyMessage="В избранном пока ничего нет"
        />
      )}
    </section>
  );
}
