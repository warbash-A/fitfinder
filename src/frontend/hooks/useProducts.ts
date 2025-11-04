/**
 * Custom hook for product data fetching and management
 */

import { useState, useEffect, useCallback } from 'react';
import { apiService } from '@/services/api';
import type { Product, SearchCriteria, SearchResponse, PaginationParams } from '@/types';

interface UseProductsOptions {
  criteria?: SearchCriteria;
  pagination?: Partial<PaginationParams>;
  autoFetch?: boolean;
}

export const useProducts = (options: UseProductsOptions = {}) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchResponse, setSearchResponse] = useState<SearchResponse | null>(null);

  const defaultPagination: PaginationParams = {
    page: 1,
    pageSize: 20,
    sortBy: 'relevance',
    ...options.pagination,
  };

  const [pagination, setPagination] = useState<PaginationParams>(defaultPagination);

  const fetchProducts = useCallback(async (
    searchCriteria?: SearchCriteria,
    paginationParams?: PaginationParams
  ) => {
    setLoading(true);
    setError(null);

    const response = await apiService.searchProducts(
      searchCriteria || options.criteria || {},
      paginationParams || pagination
    );

    if (response.success && response.data) {
      setProducts(response.data.products);
      setTotal(response.data.total);
      setSearchResponse(response.data);
    } else {
      setError(response.error?.message || 'Failed to fetch products');
      setProducts([]);
      setTotal(0);
    }

    setLoading(false);
  }, [options.criteria, pagination]);

  const refresh = useCallback(() => {
    fetchProducts(options.criteria, pagination);
  }, [fetchProducts, options.criteria, pagination]);

  const updateCriteria = useCallback((newCriteria: SearchCriteria) => {
    setPagination({ ...pagination, page: 1 });
    fetchProducts(newCriteria, { ...pagination, page: 1 });
  }, [fetchProducts, pagination]);

  const updatePagination = useCallback((newPagination: Partial<PaginationParams>) => {
    const updated = { ...pagination, ...newPagination };
    setPagination(updated);
    fetchProducts(options.criteria, updated);
  }, [fetchProducts, options.criteria, pagination]);

  const nextPage = useCallback(() => {
    updatePagination({ page: pagination.page + 1 });
  }, [updatePagination, pagination]);

  const prevPage = useCallback(() => {
    updatePagination({ page: Math.max(1, pagination.page - 1) });
  }, [updatePagination, pagination]);

  useEffect(() => {
    if (options.autoFetch !== false) {
      fetchProducts();
    }
  }, []); // Only on mount

  return {
    products,
    total,
    loading,
    error,
    searchResponse,
    pagination,
    fetchProducts,
    refresh,
    updateCriteria,
    updatePagination,
    nextPage,
    prevPage,
    hasNextPage: searchResponse ? pagination.page < searchResponse.totalPages : false,
    hasPrevPage: pagination.page > 1,
  };
};

export default useProducts;
