/**
 * CategoryFilter Component - Filter products by categories
 * Displays hierarchical category structure with counts
 */

import React, { useState, useEffect } from 'react';
import { ChevronRight, ChevronDown, Loader2 } from 'lucide-react';
import { apiService } from '@/services/api';
import type { Category } from '@/types';
import { clsx } from 'clsx';

interface CategoryFilterProps {
  selectedCategory?: string;
  onCategorySelect: (categorySlug: string) => void;
  className?: string;
  showCounts?: boolean;
}

export const CategoryFilter: React.FC<CategoryFilterProps> = ({
  selectedCategory,
  onCategorySelect,
  className,
  showCounts = true,
}) => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    setLoading(true);
    setError(null);

    const response = await apiService.getCategories();

    if (response.success && response.data) {
      setCategories(response.data);
    } else {
      setError(response.error?.message || 'Failed to load categories');
    }

    setLoading(false);
  };

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  const handleCategoryClick = (category: Category) => {
    onCategorySelect(category.slug);
  };

  const renderCategory = (category: Category, level: number = 0) => {
    const isExpanded = expandedCategories.has(category.id);
    const isSelected = selectedCategory === category.slug;
    const hasSubcategories = category.subcategories && category.subcategories.length > 0;

    return (
      <div key={category.id}>
        <div
          className={clsx(
            'flex items-center gap-2 px-3 py-2 rounded-lg cursor-pointer transition-colors',
            'hover:bg-gray-100',
            isSelected && 'bg-primary-50 text-primary-700 font-medium'
          )}
          style={{ paddingLeft: `${level * 1.5 + 0.75}rem` }}
        >
          {hasSubcategories && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                toggleCategory(category.id);
              }}
              className="p-0.5 hover:bg-gray-200 rounded transition-colors"
            >
              {isExpanded ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronRight className="w-4 h-4" />
              )}
            </button>
          )}

          <button
            onClick={() => handleCategoryClick(category)}
            className="flex-1 flex items-center justify-between text-left"
          >
            <span className="text-sm">{category.name}</span>
            {showCounts && (
              <span className="text-xs text-gray-500">
                ({category.productCount.toLocaleString()})
              </span>
            )}
          </button>
        </div>

        {hasSubcategories && isExpanded && (
          <div className="mt-1">
            {category.subcategories!.map((sub) => renderCategory(sub, level + 1))}
          </div>
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className={clsx('bg-white rounded-lg shadow-sm border border-gray-200 p-6', className)}>
        <div className="flex items-center justify-center">
          <Loader2 className="w-6 h-6 text-primary-600 animate-spin" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={clsx('bg-white rounded-lg shadow-sm border border-gray-200 p-6', className)}>
        <p className="text-sm text-red-600">{error}</p>
        <button
          onClick={fetchCategories}
          className="mt-2 text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className={clsx('bg-white rounded-lg shadow-sm border border-gray-200', className)}>
      <div className="p-4 border-b border-gray-200">
        <h3 className="font-semibold text-gray-900">Categories</h3>
      </div>

      <div className="p-2 space-y-1 max-h-[600px] overflow-y-auto">
        {selectedCategory && (
          <button
            onClick={() => onCategorySelect('')}
            className="w-full px-3 py-2 text-sm text-left text-primary-600 hover:bg-primary-50 rounded-lg transition-colors font-medium"
          >
            All Categories
          </button>
        )}
        {categories.map((category) => renderCategory(category))}
      </div>
    </div>
  );
};

export default CategoryFilter;
