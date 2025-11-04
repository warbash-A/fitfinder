/**
 * Custom hook for fetching single product details
 */

import { useState, useEffect, useCallback } from 'react';
import { apiService } from '@/services/api';
import type { Product } from '@/types';

export const useProduct = (productId: string | undefined) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchProduct = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);

    const response = await apiService.getProduct(id);

    if (response.success && response.data) {
      setProduct(response.data);
      // Track view for recommendations
      apiService.trackProductView(id);
    } else {
      setError(response.error?.message || 'Failed to fetch product');
      setProduct(null);
    }

    setLoading(false);
  }, []);

  const refresh = useCallback(() => {
    if (productId) {
      fetchProduct(productId);
    }
  }, [productId, fetchProduct]);

  useEffect(() => {
    if (productId) {
      fetchProduct(productId);
    }
  }, [productId, fetchProduct]);

  return {
    product,
    loading,
    error,
    refresh,
  };
};

export default useProduct;
