import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import ProductGrid from './components/ProductGrid';
import Pagination from './components/Pagination';
import { LoadingState, ErrorState, EmptyState } from './components/StateViews';
import { useDebounce } from './hooks/useDebounce';

const LIMIT = 8;

const App = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedSearch = useDebounce(search, 400);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const skip = (page - 1) * LIMIT;
    const url = debouncedSearch.trim()
      ? `https://dummyjson.com/products/search?q=${encodeURIComponent(debouncedSearch)}&limit=${LIMIT}&skip=${skip}`
      : `https://dummyjson.com/products?limit=${LIMIT}&skip=${skip}`;
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('Failed to fetch product data');
      const data = await res.json();
      setProducts(data.products || []);
      setTotal(data.total || 0);
    } catch (err) {
      setError(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, page]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Header search={search} onSearchChange={setSearch} total={total} page={page} totalPages={totalPages}/>
        <main>
          {isLoading ? (
            <LoadingState />
          ) : error ? (
            <ErrorState error={error} onRetry={fetchProducts} />
          ) : products.length === 0 ? (
            <EmptyState searchTerm={debouncedSearch} />
          ) : (
            <ProductGrid products={products} />
          )}
        </main>

        {!isLoading && !error && (
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage}/>
        )}
      </div>
    </div>
  );
};

export default App;