/**
 * API Service Layer - Handles all backend communication
 */

import axios, { AxiosInstance, AxiosError } from 'axios';
import type {
  Product,
  SearchCriteria,
  SearchResponse,
  Recommendation,
  Category,
  ApiResponse,
  PaginationParams,
} from '@/types';

class ApiService {
  private client: AxiosInstance;

  constructor(baseURL: string = '/api') {
    this.client = axios.create({
      baseURL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add auth token if available
        const token = localStorage.getItem('auth_token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      (error: AxiosError) => {
        const apiError = {
          message: error.message,
          code: error.code || 'UNKNOWN_ERROR',
          details: error.response?.data,
        };
        return Promise.reject(apiError);
      }
    );
  }

  /**
   * Search products with filters and pagination
   */
  async searchProducts(
    criteria: SearchCriteria,
    pagination: PaginationParams
  ): Promise<ApiResponse<SearchResponse>> {
    try {
      const response = await this.client.post<SearchResponse>('/products/search', {
        ...criteria,
        ...pagination,
      });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { error, success: false };
    }
  }

  /**
   * Get product by ID
   */
  async getProduct(id: string): Promise<ApiResponse<Product>> {
    try {
      const response = await this.client.get<Product>(`/products/${id}`);
      return { data: response.data, success: true };
    } catch (error: any) {
      return { error, success: false };
    }
  }

  /**
   * Get personalized recommendations
   */
  async getRecommendations(
    userId?: string,
    limit: number = 10
  ): Promise<ApiResponse<Recommendation[]>> {
    try {
      const params = { userId, limit };
      const response = await this.client.get<Recommendation[]>('/recommendations', {
        params,
      });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { error, success: false };
    }
  }

  /**
   * Get similar products
   */
  async getSimilarProducts(productId: string, limit: number = 6): Promise<ApiResponse<Product[]>> {
    try {
      const response = await this.client.get<Product[]>(`/products/${productId}/similar`, {
        params: { limit },
      });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { error, success: false };
    }
  }

  /**
   * Get all categories
   */
  async getCategories(): Promise<ApiResponse<Category[]>> {
    try {
      const response = await this.client.get<Category[]>('/categories');
      return { data: response.data, success: true };
    } catch (error: any) {
      return { error, success: false };
    }
  }

  /**
   * Get products by category
   */
  async getProductsByCategory(
    categorySlug: string,
    pagination: PaginationParams
  ): Promise<ApiResponse<SearchResponse>> {
    try {
      const response = await this.client.get<SearchResponse>(`/categories/${categorySlug}/products`, {
        params: pagination,
      });
      return { data: response.data, success: true };
    } catch (error: any) {
      return { error, success: false };
    }
  }

  /**
   * Track product view for recommendations
   */
  async trackProductView(productId: string): Promise<void> {
    try {
      await this.client.post('/analytics/view', { productId });
    } catch (error) {
      console.error('Failed to track product view:', error);
    }
  }
}

// Export singleton instance
export const apiService = new ApiService();
export default apiService;
