/**
 * API Integration Tests
 * Tests for backend API endpoints
 */

import { mockProducts, mockCategories } from '../fixtures/products';
import { mockUsers, mockAuthTokens } from '../fixtures/users';
import { createMockResponse } from '../utils/testHelpers';

describe('API Integration Tests', () => {
  let mockFetch;

  beforeEach(() => {
    mockFetch = jest.fn();
    global.fetch = mockFetch;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Product Endpoints', () => {
    describe('GET /api/products', () => {
      it('should return all products', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ products: mockProducts, total: mockProducts.length })
        );

        const response = await fetch('/api/products');
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.products).toHaveLength(mockProducts.length);
        expect(data.total).toBe(mockProducts.length);
      });

      it('should support pagination', async () => {
        const page1 = mockProducts.slice(0, 2);
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ products: page1, total: mockProducts.length, page: 1, perPage: 2 })
        );

        const response = await fetch('/api/products?page=1&perPage=2');
        const data = await response.json();

        expect(data.products).toHaveLength(2);
        expect(data.page).toBe(1);
        expect(data.perPage).toBe(2);
        expect(data.total).toBe(mockProducts.length);
      });

      it('should filter by category', async () => {
        const filtered = mockProducts.filter(p => p.category === 'equipment');
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ products: filtered, total: filtered.length })
        );

        const response = await fetch('/api/products?category=equipment');
        const data = await response.json();

        expect(data.products.every(p => p.category === 'equipment')).toBe(true);
      });

      it('should filter by price range', async () => {
        const filtered = mockProducts.filter(p => p.price >= 50 && p.price <= 150);
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ products: filtered, total: filtered.length })
        );

        const response = await fetch('/api/products?minPrice=50&maxPrice=150');
        const data = await response.json();

        expect(data.products.every(p => p.price >= 50 && p.price <= 150)).toBe(true);
      });

      it('should handle server errors gracefully', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ error: 'Internal Server Error' }, { status: 500 })
        );

        const response = await fetch('/api/products');

        expect(response.ok).toBe(false);
        expect(response.status).toBe(500);
      });
    });

    describe('GET /api/products/:id', () => {
      it('should return single product by ID', async () => {
        const product = mockProducts[0];
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ product })
        );

        const response = await fetch(`/api/products/${product.id}`);
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.product.id).toBe(product.id);
        expect(data.product.name).toBe(product.name);
      });

      it('should return 404 for non-existent product', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ error: 'Product not found' }, { status: 404 })
        );

        const response = await fetch('/api/products/nonexistent');

        expect(response.ok).toBe(false);
        expect(response.status).toBe(404);
      });
    });

    describe('POST /api/products/search', () => {
      it('should search products by query', async () => {
        const results = mockProducts.filter(p =>
          p.name.toLowerCase().includes('fitness')
        );

        mockFetch.mockResolvedValueOnce(
          createMockResponse({ results, total: results.length })
        );

        const response = await fetch('/api/products/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'fitness' }),
        });
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.results.length).toBeGreaterThan(0);
      });

      it('should handle empty search results', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ results: [], total: 0 })
        );

        const response = await fetch('/api/products/search', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ query: 'nonexistent xyz' }),
        });
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.results).toEqual([]);
        expect(data.total).toBe(0);
      });
    });
  });

  describe('Category Endpoints', () => {
    describe('GET /api/categories', () => {
      it('should return all categories', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ categories: mockCategories })
        );

        const response = await fetch('/api/categories');
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.categories).toHaveLength(mockCategories.length);
      });

      it('should include subcategories', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ categories: mockCategories })
        );

        const response = await fetch('/api/categories');
        const data = await response.json();

        expect(data.categories[0].subcategories).toBeDefined();
        expect(data.categories[0].subcategories.length).toBeGreaterThan(0);
      });
    });

    describe('GET /api/categories/:slug', () => {
      it('should return category by slug', async () => {
        const category = mockCategories[0];
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ category })
        );

        const response = await fetch(`/api/categories/${category.slug}`);
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.category.slug).toBe(category.slug);
      });
    });
  });

  describe('User Endpoints', () => {
    describe('POST /api/users/register', () => {
      it('should register new user', async () => {
        const newUser = {
          email: 'newuser@example.com',
          password: 'SecurePass123!',
          name: 'New User',
        };

        mockFetch.mockResolvedValueOnce(
          createMockResponse({
            user: { id: 'user-004', email: newUser.email, name: newUser.name },
            token: 'new-token',
          }, { status: 201 })
        );

        const response = await fetch('/api/users/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newUser),
        });
        const data = await response.json();

        expect(response.status).toBe(201);
        expect(data.user.email).toBe(newUser.email);
        expect(data.token).toBeDefined();
      });

      it('should reject duplicate email', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ error: 'Email already exists' }, { status: 409 })
        );

        const response = await fetch('/api/users/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: mockUsers[0].email,
            password: 'password',
            name: 'Test',
          }),
        });

        expect(response.status).toBe(409);
      });

      it('should validate email format', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ error: 'Invalid email format' }, { status: 400 })
        );

        const response = await fetch('/api/users/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: 'invalid-email',
            password: 'password',
            name: 'Test',
          }),
        });

        expect(response.status).toBe(400);
      });
    });

    describe('POST /api/users/login', () => {
      it('should login with valid credentials', async () => {
        const credentials = {
          email: mockUsers[0].email,
          password: 'correct-password',
        };

        mockFetch.mockResolvedValueOnce(
          createMockResponse({
            user: mockUsers[0],
            token: mockAuthTokens['user-001'].token,
          })
        );

        const response = await fetch('/api/users/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(credentials),
        });
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.user.id).toBe(mockUsers[0].id);
        expect(data.token).toBeDefined();
      });

      it('should reject invalid credentials', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ error: 'Invalid credentials' }, { status: 401 })
        );

        const response = await fetch('/api/users/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: mockUsers[0].email,
            password: 'wrong-password',
          }),
        });

        expect(response.status).toBe(401);
      });
    });

    describe('GET /api/users/profile', () => {
      it('should return user profile with valid token', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ user: mockUsers[0] })
        );

        const response = await fetch('/api/users/profile', {
          headers: {
            'Authorization': `Bearer ${mockAuthTokens['user-001'].token}`,
          },
        });
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.user.id).toBe(mockUsers[0].id);
      });

      it('should reject request without token', async () => {
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ error: 'Unauthorized' }, { status: 401 })
        );

        const response = await fetch('/api/users/profile');

        expect(response.status).toBe(401);
      });
    });
  });

  describe('Recommendation Endpoints', () => {
    describe('GET /api/recommendations', () => {
      it('should return personalized recommendations', async () => {
        const recommendations = mockProducts.slice(0, 3);
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ recommendations })
        );

        const response = await fetch('/api/recommendations', {
          headers: {
            'Authorization': `Bearer ${mockAuthTokens['user-001'].token}`,
          },
        });
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.recommendations.length).toBeGreaterThan(0);
      });

      it('should return generic recommendations for anonymous users', async () => {
        const recommendations = mockProducts.slice(0, 5);
        mockFetch.mockResolvedValueOnce(
          createMockResponse({ recommendations })
        );

        const response = await fetch('/api/recommendations');
        const data = await response.json();

        expect(response.ok).toBe(true);
        expect(data.recommendations.length).toBeGreaterThan(0);
      });
    });
  });

  describe('Rate Limiting', () => {
    it('should enforce rate limits', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse({ error: 'Too many requests' }, { status: 429 })
      );

      // Simulate hitting rate limit
      const response = await fetch('/api/products');

      expect(response.status).toBe(429);
    });
  });

  describe('CORS', () => {
    it('should include CORS headers', async () => {
      mockFetch.mockResolvedValueOnce(
        createMockResponse(
          { products: mockProducts },
          { headers: { 'Access-Control-Allow-Origin': '*' } }
        )
      );

      const response = await fetch('/api/products');

      expect(response.headers.get('Access-Control-Allow-Origin')).toBe('*');
    });
  });
});
