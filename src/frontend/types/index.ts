/**
 * Core type definitions for FitFinder application
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  subcategory?: string;
  price: number;
  currency: string;
  brand: string;
  imageUrl: string;
  images?: string[];
  rating: number;
  reviewCount: number;
  inStock: boolean;
  features: Record<string, any>;
  tags: string[];
  specifications?: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}

export interface SearchCriteria {
  query?: string;
  category?: string;
  subcategory?: string;
  minPrice?: number;
  maxPrice?: number;
  brand?: string;
  tags?: string[];
  inStockOnly?: boolean;
  minRating?: number;
  features?: Record<string, any>;
}

export interface SearchFilters {
  categories: string[];
  priceRange: { min: number; max: number };
  brands: string[];
  ratings: number[];
  availability: 'all' | 'in-stock' | 'out-of-stock';
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortBy?: 'relevance' | 'price-asc' | 'price-desc' | 'rating' | 'newest';
}

export interface SearchResponse {
  products: Product[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
  filters: {
    categories: Array<{ name: string; count: number }>;
    brands: Array<{ name: string; count: number }>;
    priceRange: { min: number; max: number };
  };
}

export interface Recommendation {
  product: Product;
  score: number;
  reason: string;
  relatedProducts?: Product[];
}

export interface UserPreferences {
  favoriteCategories: string[];
  favoriteBrands: string[];
  priceRange: { min: number; max: number };
  viewedProducts: string[];
  purchasedProducts: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  productCount: number;
  subcategories?: Category[];
  icon?: string;
}

export interface ApiError {
  message: string;
  code: string;
  details?: any;
}

export interface ApiResponse<T> {
  data?: T;
  error?: ApiError;
  success: boolean;
}
