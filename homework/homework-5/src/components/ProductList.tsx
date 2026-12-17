import type { Product } from '../types';
import { ProductCard } from './ProductCard';

interface ProductListProps {
  products: Product[];
  favoriteIds: number[];
  onToggleFavorite: (id: number) => void;
  emptyMessage?: string;
}

export function ProductList({
  products,
  favoriteIds,
  onToggleFavorite,
  emptyMessage = 'Ничего не найдено',
}: ProductListProps) {
  if (products.length === 0) {
    return (
      <p className="py-8 text-center text-base font-medium text-slate-600">
        {emptyMessage}
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isFavorite={favoriteIds.includes(product.id)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}
