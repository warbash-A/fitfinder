/**
 * RecommendationEngine Component - Display personalized product recommendations
 * Shows recommended products based on user behavior and preferences
 */

import React, { useState, useEffect } from 'react';
import { ProductCard } from './ProductCard';
import { apiService } from '@/services/api';
import type { Recommendation, Product } from '@/types';
import { clsx } from 'clsx';
import { Sparkles, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';

interface RecommendationEngineProps {
  userId?: string;
  limit?: number;
  title?: string;
  className?: string;
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (product: Product) => void;
  favorites?: Set<string>;
}

export const RecommendationEngine: React.FC<RecommendationEngineProps> = ({
  userId,
  limit = 10,
  title = 'Recommended for You',
  className,
  onAddToCart,
  onToggleFavorite,
  favorites = new Set(),
}) => {
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    fetchRecommendations();
  }, [userId, limit]);

  const fetchRecommendations = async () => {
    setLoading(true);
    setError(null);

    const response = await apiService.getRecommendations(userId, limit);

    if (response.success && response.data) {
      setRecommendations(response.data);
    } else {
      setError(response.error?.message || 'Failed to load recommendations');
    }

    setLoading(false);
  };

  const itemsPerPage = 4;
  const maxIndex = Math.max(0, recommendations.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const visibleRecommendations = recommendations.slice(
    currentIndex,
    currentIndex + itemsPerPage
  );

  if (loading) {
    return (
      <div className={clsx('bg-white rounded-lg shadow-sm border border-gray-200 p-6', className)}>
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        </div>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
        </div>
      </div>
    );
  }

  if (error || !recommendations.length) {
    return null; // Silently fail for recommendations
  }

  return (
    <div className={clsx('bg-white rounded-lg shadow-sm border border-gray-200 p-6', className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary-600" />
          <h2 className="text-xl font-bold text-gray-900">{title}</h2>
        </div>

        {/* Navigation */}
        {recommendations.length > itemsPerPage && (
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={clsx(
                'p-2 rounded-lg border transition-colors',
                currentIndex === 0
                  ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              )}
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className={clsx(
                'p-2 rounded-lg border transition-colors',
                currentIndex >= maxIndex
                  ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              )}
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Recommendations Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {visibleRecommendations.map((recommendation) => (
          <div key={recommendation.product.id} className="relative">
            <ProductCard
              product={recommendation.product}
              onAddToCart={onAddToCart}
              onToggleFavorite={onToggleFavorite}
              isFavorite={favorites.has(recommendation.product.id)}
            />

            {/* Recommendation Reason */}
            {recommendation.reason && (
              <div className="mt-2 px-3 py-2 bg-primary-50 rounded-lg border border-primary-100">
                <p className="text-xs text-primary-700">
                  <span className="font-medium">Why: </span>
                  {recommendation.reason}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination Dots */}
      {recommendations.length > itemsPerPage && (
        <div className="flex items-center justify-center gap-2 mt-6">
          {Array.from({ length: Math.ceil(recommendations.length / itemsPerPage) }).map(
            (_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={clsx(
                  'w-2 h-2 rounded-full transition-all',
                  Math.floor(currentIndex / itemsPerPage) === index
                    ? 'bg-primary-600 w-6'
                    : 'bg-gray-300 hover:bg-gray-400'
                )}
                aria-label={`Go to page ${index + 1}`}
              />
            )
          )}
        </div>
      )}
    </div>
  );
};

export default RecommendationEngine;
