/**
 * ProductList Component - Responsive grid of products with filtering
 * Displays products in a mobile-first responsive grid layout
 */

import React from 'react';
import { ProductCard } from './ProductCard';
import type { Product } from '@/types';
import { clsx } from 'clsx';
import { Loader2, PackageX } from 'lucide-react';

interface ProductListProps {
  products: Product[];
  loading?: boolean;
  error?: string | null;
  favorites?: Set<string>;
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
  className?: string;
  emptyMessage?: string;
}

export const ProductList: React.FC<ProductListProps> = ({
  products,
  loading = false,
  error = null,
  favorites = new Set(),
  onAddToCart,
  onToggleFavorite,
  className,
  emptyMessage = 'No products found',
}) => {
  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
        <p className="mt-4 text-gray-600">Loading products...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-16 h-16 rounded-full bg-red-100 flex items-center justify-center">
          <PackageX className="w-8 h-8 text-red-600" />
        </div>
        <p className="mt-4 text-red-600 font-medium">Error loading products</p>
        <p className="mt-2 text-gray-600 text-sm">{error}</p>
      </div>
    );
  }

  // Empty state
  if (!products || products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
          <PackageX className="w-8 h-8 text-gray-400" />
        </div>
        <p className="mt-4 text-gray-600 font-medium">{emptyMessage}</p>
        <p className="mt-2 text-gray-500 text-sm">Try adjusting your filters or search criteria</p>
      </div>
    );
  }

  // Products grid
  return (
    <div
      className={clsx(
        'grid gap-4 sm:gap-6',
        'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
        className
      )}
    >
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={onAddToCart}
          onToggleFavorite={onToggleFavorite}
          isFavorite={favorites.has(product.id)}
        />
      ))}
    </div>
  );
};

export default ProductList;
