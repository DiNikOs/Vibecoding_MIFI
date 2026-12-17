import { useEffect, useState } from 'react'
import type { Product } from './types'
import { SearchForm } from './components/SearchForm'
import { RequestState } from './components/RequestState'
import { ProductList } from './components/ProductList'

interface ProductsResponse {
  products: Product[]
}

const API_URL = " https://fakestoreapi.com/products";
// Для локальной отладки при недоступности API временно используйте:
// const API_URL = '/data/products-fallback.json';

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    async function loadProducts() {
      setStatus('loading')
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data: Product[] = await response.json()
        setProducts(data)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }

    void loadProducts()
  }, [])

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Каталог товаров</h1>
      </header>

      <SearchForm onSearch={setSearchQuery} />

      <RequestState status={status}>
        <ProductList products={filteredProducts} />
      </RequestState>
    </main>
  )
}
