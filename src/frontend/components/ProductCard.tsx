/**
 * ProductCard Component - Display individual product information
 * Mobile-first responsive design with modern UI
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ShoppingCart, Heart } from 'lucide-react';
import type { Product } from '@/types';
import { clsx } from 'clsx';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
  isFavorite?: boolean;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false,
  className,
}) => {
  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency || 'USD',
    }).format(price);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onAddToCart?.(product);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleFavorite?.(product);
  };

  return (
    <Link
      to={`/product/${product.id}`}
      className={clsx(
        'group block bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300',
        'border border-gray-200 hover:border-primary-300',
        'overflow-hidden',
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />

        {/* Stock Badge */}
        {!product.inStock && (
          <div className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-1 rounded">
            Out of Stock
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={handleToggleFavorite}
          className={clsx(
            'absolute top-2 right-2 p-2 rounded-full transition-all',
            'bg-white/80 backdrop-blur-sm hover:bg-white',
            'shadow-md hover:shadow-lg'
          )}
          aria-label="Toggle favorite"
        >
          <Heart
            className={clsx(
              'w-5 h-5 transition-colors',
              isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'
            )}
          />
        </button>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Brand */}
        <div className="text-xs font-medium text-primary-600 uppercase tracking-wide">
          {product.brand}
        </div>

        {/* Product Name */}
        <h3 className="font-semibold text-gray-900 line-clamp-2 min-h-[2.5rem] group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>

        {/* Category */}
        <p className="text-sm text-gray-500">
          {product.category}
          {product.subcategory && ` / ${product.subcategory}`}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="ml-1 text-sm font-medium text-gray-900">
              {product.rating.toFixed(1)}
            </span>
          </div>
          <span className="text-sm text-gray-500">
            ({product.reviewCount.toLocaleString()})
          </span>
        </div>

        {/* Tags */}
        {product.tags && product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {product.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="inline-block px-2 py-1 text-xs font-medium bg-gray-100 text-gray-700 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Price and Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-gray-100">
          <div>
            <div className="text-2xl font-bold text-gray-900">
              {formatPrice(product.price, product.currency)}
            </div>
          </div>

          {product.inStock && (
            <button
              onClick={handleAddToCart}
              className={clsx(
                'flex items-center gap-2 px-4 py-2 rounded-lg',
                'bg-primary-600 hover:bg-primary-700',
                'text-white font-medium text-sm',
                'transition-colors duration-200',
                'shadow-sm hover:shadow-md'
              )}
              aria-label="Add to cart"
            >
              <ShoppingCart className="w-4 h-4" />
              <span className="hidden sm:inline">Add</span>
            </button>
          )}
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
