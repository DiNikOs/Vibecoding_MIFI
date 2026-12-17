import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import type { Product } from "./types";
import { Navigation } from "./components/Navigation";
import { CatalogPage } from "./pages/CatalogPage";
import { FavoritesPage } from "./pages/FavoritesPage";
import { ProductPage } from "./pages/ProductPage";
import { NotFoundPage } from "./pages/NotFoundPage";

const API_URL = "https://fakestoreapi.com/products";
// Для локальной отладки при недоступности API временно используйте:
// const API_URL = '/data/products-fallback.json';

export default function App() {
  const [products, setProducts] = useState<Product[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "error">(
    "loading",
  );
  const [favoriteIds, setFavoriteIds] = useState<number[]>([]);
  const [catalogResetKey, setCatalogResetKey] = useState(0);
  const handleResetCatalog = () => {
    setCatalogResetKey((prev) => prev + 1);
  };

  useEffect(() => {
    async function loadProducts() {
      setStatus("loading");
      try {
        const response = await fetch(API_URL);
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        const data: Product[] = await response.json();
        setProducts(data);
        setStatus("ready");
      } catch {
        setStatus("error");
      }
    }

    void loadProducts();
  }, []);

  const handleToggleFavorite = (id: number) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation
        favoritesCount={favoriteIds.length}
        onResetCatalog={handleResetCatalog}
      />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <Routes>
          <Route
            path="/" // Каталог и поиск
            element={
              <CatalogPage
                key={catalogResetKey}
                products={products}
                status={status}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/favorites" // Избранное
            element={
              <FavoritesPage
                products={products}
                status={status}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="/products/:id" // Один товар
            element={
              <ProductPage
                products={products}
                status={status}
                favoriteIds={favoriteIds}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route
            path="*" // «Маршрут не найден»
            element={<NotFoundPage />}
          />
        </Routes>
      </main>
    </div>
  );
}
