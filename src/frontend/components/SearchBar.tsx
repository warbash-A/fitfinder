/**
 * SearchBar Component - Advanced search with multiple criteria
 * Includes text search, filters, and sorting options
 */

import React, { useState, useCallback } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import type { SearchCriteria, PaginationParams } from '@/types';
import { clsx } from 'clsx';

interface SearchBarProps {
  onSearch: (criteria: SearchCriteria, pagination?: Partial<PaginationParams>) => void;
  initialCriteria?: SearchCriteria;
  className?: string;
  showAdvancedFilters?: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  initialCriteria = {},
  className,
  showAdvancedFilters: initialShowAdvanced = false,
}) => {
  const [query, setQuery] = useState(initialCriteria.query || '');
  const [showAdvanced, setShowAdvanced] = useState(initialShowAdvanced);
  const [criteria, setCriteria] = useState<SearchCriteria>(initialCriteria);
  const [sortBy, setSortBy] = useState<PaginationParams['sortBy']>('relevance');

  const handleSearch = useCallback(() => {
    onSearch({ ...criteria, query }, { sortBy });
  }, [criteria, query, sortBy, onSearch]);

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const updateCriteria = (updates: Partial<SearchCriteria>) => {
    setCriteria((prev) => ({ ...prev, ...updates }));
  };

  const clearFilters = () => {
    setCriteria({});
    setQuery('');
    setSortBy('relevance');
    onSearch({}, { sortBy: 'relevance' });
  };

  const hasFilters = query || criteria.category || criteria.brand ||
    criteria.minPrice || criteria.maxPrice || criteria.minRating;

  return (
    <div className={clsx('bg-white rounded-lg shadow-sm border border-gray-200', className)}>
      {/* Main Search Bar */}
      <div className="flex items-center gap-2 p-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search products..."
            className={clsx(
              'w-full pl-10 pr-4 py-3 rounded-lg',
              'border border-gray-300 focus:border-primary-500 focus:ring-2 focus:ring-primary-200',
              'outline-none transition-all',
              'text-gray-900 placeholder-gray-400'
            )}
          />
        </div>

        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className={clsx(
            'p-3 rounded-lg border transition-colors',
            showAdvanced
              ? 'bg-primary-50 border-primary-300 text-primary-700'
              : 'bg-white border-gray-300 text-gray-600 hover:bg-gray-50'
          )}
          aria-label="Toggle advanced filters"
        >
          <SlidersHorizontal className="w-5 h-5" />
        </button>

        <button
          onClick={handleSearch}
          className={clsx(
            'px-6 py-3 rounded-lg font-medium transition-colors',
            'bg-primary-600 hover:bg-primary-700 text-white',
            'shadow-sm hover:shadow-md'
          )}
        >
          Search
        </button>
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="px-4 pb-4 space-y-4 border-t border-gray-100 pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Price Range */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Price Range</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  placeholder="Min"
                  value={criteria.minPrice || ''}
                  onChange={(e) => updateCriteria({ minPrice: Number(e.target.value) || undefined })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
                />
                <span className="text-gray-500">-</span>
                <input
                  type="number"
                  placeholder="Max"
                  value={criteria.maxPrice || ''}
                  onChange={(e) => updateCriteria({ maxPrice: Number(e.target.value) || undefined })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
                />
              </div>
            </div>

            {/* Brand */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Brand</label>
              <input
                type="text"
                placeholder="Enter brand name"
                value={criteria.brand || ''}
                onChange={(e) => updateCriteria({ brand: e.target.value || undefined })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
              />
            </div>

            {/* Minimum Rating */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Minimum Rating</label>
              <select
                value={criteria.minRating || ''}
                onChange={(e) => updateCriteria({ minRating: Number(e.target.value) || undefined })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
              >
                <option value="">Any Rating</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
                <option value="2">2+ Stars</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as PaginationParams['sortBy'])}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
              >
                <option value="relevance">Relevance</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest</option>
              </select>
            </div>

            {/* Stock Only */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">Availability</label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={criteria.inStockOnly || false}
                  onChange={(e) => updateCriteria({ inStockOnly: e.target.checked })}
                  className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
                />
                <span className="text-sm text-gray-700">In stock only</span>
              </label>
            </div>
          </div>

          {/* Clear Filters */}
          {hasFilters && (
            <div className="flex justify-end">
              <button
                onClick={clearFilters}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                <X className="w-4 h-4" />
                Clear all filters
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
