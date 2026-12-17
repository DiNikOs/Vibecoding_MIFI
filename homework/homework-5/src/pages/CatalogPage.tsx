import { useState } from 'react';
import type { Product } from '../types';
import { SearchForm } from '../components/SearchForm';
import { ProductList } from '../components/ProductList';
import { RequestState, type RequestStatus } from '../components/RequestState';

interface CatalogPageProps {
  products: Product[];
  status: RequestStatus;
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
}

export function CatalogPage({
  products,
  status,
  favoriteIds,
  onToggleFavorite,
}: CatalogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section>
      <h1 className="mb-6 text-2xl font-bold text-slate-900 sm:text-3xl">
        Каталог товаров
      </h1>

      <SearchForm onSearch={setSearchQuery} />

      {status !== 'ready' ? (
        <RequestState status={status} />
      ) : (
        <ProductList
          products={filteredProducts}
          favoriteIds={favoriteIds}
          onToggleFavorite={onToggleFavorite}
        />
      )}
    </section>
  );
}
