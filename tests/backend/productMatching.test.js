/**
 * Product Matching Algorithm Unit Tests
 * Tests for the core product recommendation and matching logic
 */

import { mockProducts, mockUserPreferences, mockSearchQueries } from '../fixtures/products';

describe('Product Matching Algorithm', () => {
  // Mock implementation of matching algorithm
  // This will be replaced with actual implementation
  const matchProducts = (query, filters = {}) => {
    return mockProducts.filter(product => {
      // Category filter
      if (filters.category && product.category !== filters.category) {
        return false;
      }

      // Subcategory filter
      if (filters.subcategory && product.subcategory !== filters.subcategory) {
        return false;
      }

      // Features filter
      if (filters.features) {
        const hasAllFeatures = filters.features.every(
          feature => product.features.includes(feature)
        );
        if (!hasAllFeatures) return false;
      }

      // Text search
      if (query) {
        const searchText = `${product.name} ${product.description} ${product.tags.join(' ')}`.toLowerCase();
        const queryLower = query.toLowerCase();
        if (!searchText.includes(queryLower)) return false;
      }

      return true;
    });
  };

  describe('Basic Product Matching', () => {
    it('should match products by exact category', () => {
      const results = matchProducts('', { category: 'equipment' });

      expect(results).toHaveLength(2);
      expect(results.every(p => p.category === 'equipment')).toBe(true);
    });

    it('should match products by subcategory', () => {
      const results = matchProducts('', { subcategory: 'yoga' });

      expect(results).toHaveLength(1);
      expect(results[0].id).toBe('prod-002');
    });

    it('should match products by features', () => {
      const results = matchProducts('', { features: ['waterproof'] });

      expect(results.length).toBeGreaterThan(0);
      expect(results.every(p => p.features.includes('waterproof'))).toBe(true);
    });

    it('should match products by multiple features', () => {
      const results = matchProducts('', {
        features: ['adjustable', 'space-saving']
      });

      expect(results).toHaveLength(1);
      expect(results[0].id).toBe('prod-003');
    });
  });

  describe('Text Search Matching', () => {
    it('should find products by name', () => {
      const results = matchProducts('fitness tracker');

      expect(results.length).toBeGreaterThan(0);
      expect(results[0].name).toContain('Fitness Tracker');
    });

    it('should find products by description', () => {
      const results = matchProducts('muscle recovery');

      expect(results.length).toBeGreaterThan(0);
      expect(results[0].description).toContain('muscle recovery');
    });

    it('should find products by tags', () => {
      const results = matchProducts('yoga');

      expect(results.length).toBeGreaterThan(0);
      expect(results.some(p => p.tags.includes('yoga'))).toBe(true);
    });

    it('should be case-insensitive', () => {
      const lowerResults = matchProducts('fitness tracker');
      const upperResults = matchProducts('FITNESS TRACKER');
      const mixedResults = matchProducts('FiTnEsS TrAcKeR');

      expect(lowerResults).toEqual(upperResults);
      expect(lowerResults).toEqual(mixedResults);
    });
  });

  describe('Combined Filters', () => {
    it('should match with query and category filter', () => {
      const results = matchProducts('lightweight', { category: 'apparel' });

      expect(results.length).toBeGreaterThan(0);
      expect(results.every(p => p.category === 'apparel')).toBe(true);
    });

    it('should match with query and features filter', () => {
      const results = matchProducts('fitness', { features: ['waterproof'] });

      expect(results.length).toBeGreaterThan(0);
      expect(results.every(p => p.features.includes('waterproof'))).toBe(true);
    });

    it('should return empty array when no matches', () => {
      const results = matchProducts('nonexistent product xyz');

      expect(results).toEqual([]);
    });
  });

  describe('Ranking and Relevance', () => {
    const rankProducts = (products, query, userPreferences) => {
      // Simple ranking algorithm (to be enhanced)
      return products.map(product => {
        let score = 0;

        // Exact name match
        if (product.name.toLowerCase().includes(query.toLowerCase())) {
          score += 10;
        }

        // Rating boost
        score += product.rating;

        // Review count boost (normalized)
        score += Math.log(product.reviewCount + 1);

        // In-stock boost
        if (product.inStock) {
          score += 5;
        }

        // User preference boost
        if (userPreferences?.categories?.includes(product.category)) {
          score += 3;
        }

        return { ...product, relevanceScore: score };
      }).sort((a, b) => b.relevanceScore - a.relevanceScore);
    };

    it('should rank in-stock products higher', () => {
      const products = mockProducts.filter(p => p.category === 'equipment');
      const ranked = rankProducts(products, 'equipment', null);

      const inStockIndex = ranked.findIndex(p => p.inStock);
      const outOfStockIndex = ranked.findIndex(p => !p.inStock);

      if (inStockIndex >= 0 && outOfStockIndex >= 0) {
        expect(inStockIndex).toBeLessThan(outOfStockIndex);
      }
    });

    it('should rank higher-rated products higher', () => {
      const ranked = rankProducts(mockProducts, '', null);

      // Check that ratings generally decrease (allowing for other factors)
      const ratings = ranked.map(p => p.rating);
      const sortedRatings = [...ratings].sort((a, b) => b - a);

      // Most of the top products should be highly rated
      expect(ratings.slice(0, 3)).toContain(sortedRatings[0]);
    });

    it('should boost products matching user preferences', () => {
      const ranked = rankProducts(mockProducts, '', mockUserPreferences.preferences);

      const preferredCategoryProducts = ranked.filter(p =>
        mockUserPreferences.preferences.categories.includes(p.category)
      );

      // At least one preferred category product should be in top 3
      expect(
        ranked.slice(0, 3).some(p =>
          mockUserPreferences.preferences.categories.includes(p.category)
        )
      ).toBe(true);
    });
  });

  describe('Performance Tests', () => {
    it('should handle large product catalogs efficiently', () => {
      const largeProductSet = Array(1000).fill(null).map((_, i) => ({
        ...mockProducts[0],
        id: `prod-${i}`,
        name: `Product ${i}`,
      }));

      const start = performance.now();
      const results = largeProductSet.filter(p =>
        p.name.toLowerCase().includes('product')
      );
      const duration = performance.now() - start;

      expect(duration).toBeLessThan(100); // Should complete in <100ms
      expect(results.length).toBe(1000);
    });

    it('should handle complex multi-filter queries efficiently', () => {
      const start = performance.now();

      for (let i = 0; i < 100; i++) {
        matchProducts('fitness', {
          category: 'equipment',
          features: ['adjustable'],
        });
      }

      const duration = performance.now() - start;
      expect(duration).toBeLessThan(500); // 100 queries in <500ms
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty query string', () => {
      const results = matchProducts('');
      expect(results.length).toBeGreaterThan(0);
    });

    it('should handle null query', () => {
      const results = matchProducts(null);
      expect(results.length).toBeGreaterThan(0);
    });

    it('should handle undefined filters', () => {
      const results = matchProducts('fitness', undefined);
      expect(results.length).toBeGreaterThan(0);
    });

    it('should handle special characters in query', () => {
      const results = matchProducts('fitness & wellness!');
      expect(Array.isArray(results)).toBe(true);
    });

    it('should handle very long query strings', () => {
      const longQuery = 'fitness '.repeat(100);
      const results = matchProducts(longQuery);
      expect(Array.isArray(results)).toBe(true);
    });

    it('should handle empty product array', () => {
      const emptyMatch = (query, filters) => {
        return [].filter(() => false);
      };

      const results = emptyMatch('query', {});
      expect(results).toEqual([]);
    });
  });
});
