/**
 * Main App Component - FitFinder B2C Product Finder
 * Handles routing, state management, and layout
 */

import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { SearchBar } from '@/components/SearchBar';
import { ProductList } from '@/components/ProductList';
import { CategoryFilter } from '@/components/CategoryFilter';
import { RecommendationEngine } from '@/components/RecommendationEngine';
import { ProductDetail } from '@/components/ProductDetail';
import { useProducts } from '@/hooks/useProducts';
import type { Product, SearchCriteria, PaginationParams } from '@/types';
import { clsx } from 'clsx';
import { ShoppingCart, Menu, X } from 'lucide-react';

const HomePage: React.FC = () => {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [cart, setCart] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const {
    products,
    loading,
    error,
    searchResponse,
    pagination,
    updateCriteria,
    updatePagination,
    nextPage,
    prevPage,
    hasNextPage,
    hasPrevPage,
  } = useProducts({ autoFetch: true });

  const handleSearch = (criteria: SearchCriteria, paginationParams?: Partial<PaginationParams>) => {
    updateCriteria(criteria);
    if (paginationParams) {
      updatePagination(paginationParams);
    }
  };

  const handleCategorySelect = (categorySlug: string) => {
    setSelectedCategory(categorySlug);
    updateCriteria({ category: categorySlug });
    setShowMobileFilters(false);
  };

  const handleAddToCart = (product: Product) => {
    setCart((prev) => [...prev, product]);
    // TODO: Show toast notification
  };

  const handleToggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(product.id)) {
        next.delete(product.id);
      } else {
        next.add(product.id);
      }
      return next;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowMobileFilters(!showMobileFilters)}
                className="lg:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                {showMobileFilters ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              <h1 className="text-2xl font-bold text-primary-600">FitFinder</h1>
            </div>

            <button className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary-600 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        {/* Search Bar */}
        <div className="mb-6">
          <SearchBar onSearch={handleSearch} />
        </div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar - Categories */}
          <aside
            className={clsx(
              'lg:block',
              showMobileFilters ? 'block' : 'hidden'
            )}
          >
            <CategoryFilter
              selectedCategory={selectedCategory}
              onCategorySelect={handleCategorySelect}
            />
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3 space-y-6">
            {/* Results Header */}
            {searchResponse && (
              <div className="flex items-center justify-between">
                <p className="text-gray-600">
                  Showing {products.length} of {searchResponse.total.toLocaleString()} products
                </p>
              </div>
            )}

            {/* Recommendations */}
            <RecommendationEngine
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
              favorites={favorites}
            />

            {/* Product List */}
            <ProductList
              products={products}
              loading={loading}
              error={error}
              favorites={favorites}
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
            />

            {/* Pagination */}
            {searchResponse && searchResponse.totalPages > 1 && (
              <div className="flex items-center justify-center gap-4 py-8">
                <button
                  onClick={prevPage}
                  disabled={!hasPrevPage}
                  className={clsx(
                    'px-6 py-2 rounded-lg font-medium transition-colors',
                    hasPrevPage
                      ? 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  )}
                >
                  Previous
                </button>

                <span className="text-gray-600">
                  Page {pagination.page} of {searchResponse.totalPages}
                </span>

                <button
                  onClick={nextPage}
                  disabled={!hasNextPage}
                  className={clsx(
                    'px-6 py-2 rounded-lg font-medium transition-colors',
                    hasNextPage
                      ? 'bg-primary-600 text-white hover:bg-primary-700'
                      : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  )}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-12">
        <div className="container mx-auto px-4 py-8">
          <p className="text-center text-gray-600">
            &copy; 2025 FitFinder. Find the perfect product for your needs.
          </p>
        </div>
      </footer>
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:productId" element={<ProductDetail />} />
      </Routes>
    </Router>
  );
};

export default App;
