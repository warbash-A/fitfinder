/**
 * Core type definitions for FitFinder Backend API
 */

export interface Product {
  id: string;
  name: string;
  category: string;
  subcategory?: string;
  brand: string;
  price: number;
  currency: string;
  description: string;
  specifications: Record<string, any>;
  images: string[];
  availability: 'in_stock' | 'out_of_stock' | 'pre_order';
  rating?: number;
  reviewCount?: number;
  tags: string[];
  metadata: {
    createdAt: Date;
    updatedAt: Date;
  };
}

export interface ProductFilter {
  category?: string;
  subcategory?: string;
  brand?: string;
  minPrice?: number;
  maxPrice?: number;
  availability?: string;
  tags?: string[];
  rating?: number;
  page?: number;
  limit?: number;
  sortBy?: 'price' | 'rating' | 'name' | 'createdAt';
  sortOrder?: 'asc' | 'desc';
}

export interface SearchCriteria {
  query?: string;
  category?: string;
  filters?: ProductFilter;
  preferences?: UserPreferences;
}

export interface UserPreferences {
  budget?: {
    min: number;
    max: number;
  };
  brands?: string[];
  requiredFeatures?: string[];
  preferredFeatures?: string[];
  excludedFeatures?: string[];
  priorityWeights?: {
    price?: number;
    brand?: number;
    features?: number;
    rating?: number;
  };
}

export interface ProductMatch {
  product: Product;
  score: number;
  matchReasons: string[];
  reasoning: {
    priceMatch: number;
    featureMatch: number;
    brandMatch: number;
    ratingMatch: number;
  };
}

export interface RecommendationRequest {
  userId?: string;
  preferences: UserPreferences;
  category?: string;
  maxResults?: number;
  excludeProductIds?: string[];
}

export interface RecommendationResponse {
  recommendations: ProductMatch[];
  totalCount: number;
  metadata: {
    requestId: string;
    timestamp: Date;
    processingTimeMs: number;
  };
}

export interface Category {
  id: string;
  name: string;
  description: string;
  parentId?: string;
  subcategories?: Category[];
  productCount: number;
  metadata: {
    icon?: string;
    order: number;
  };
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrevious: boolean;
  };
}

export interface ApiError {
  status: number;
  code: string;
  message: string;
  details?: any;
  timestamp: Date;
  path: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: ApiError;
  metadata?: Record<string, any>;
}
