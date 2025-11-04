/**
 * End-to-End User Workflow Tests
 * Complete user journey testing from search to purchase
 */

import { mockProducts, mockCategories } from '../fixtures/products';
import { mockUsers } from '../fixtures/users';

describe('E2E User Workflows', () => {
  // Mock browser environment
  let mockBrowser;
  let mockPage;

  beforeEach(() => {
    // Setup mock browser and page
    mockPage = {
      url: '/',
      localStorage: {},
      sessionStorage: {},
      cookies: {},

      goto: jest.fn(async (url) => {
        mockPage.url = url;
        return { status: 200 };
      }),

      waitForSelector: jest.fn(async (selector) => {
        return { found: true, selector };
      }),

      click: jest.fn(async (selector) => {
        return { clicked: true, selector };
      }),

      type: jest.fn(async (selector, text) => {
        return { typed: true, selector, text };
      }),

      select: jest.fn(async (selector, value) => {
        return { selected: true, selector, value };
      }),

      evaluate: jest.fn(async (fn) => {
        return fn();
      }),

      screenshot: jest.fn(async () => {
        return Buffer.from('mock-screenshot');
      }),
    };

    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Product Discovery Flow', () => {
    it('should complete full product search and view workflow', async () => {
      // 1. Visit homepage
      await mockPage.goto('/');
      expect(mockPage.url).toBe('/');

      // 2. Enter search query
      await mockPage.type('[data-testid="search-input"]', 'fitness tracker');
      await mockPage.click('[data-testid="search-button"]');

      // 3. Wait for results
      await mockPage.waitForSelector('[data-testid="search-results"]');

      // 4. Verify results loaded
      const resultsCount = await mockPage.evaluate(() => {
        return document.querySelectorAll('[data-testid="product-card"]').length;
      });

      expect(resultsCount).toBeGreaterThan(0);

      // 5. Click on first product
      await mockPage.click('[data-testid="product-card"]:first-child');
      await mockPage.waitForSelector('[data-testid="product-detail"]');

      // 6. Verify product detail page loaded
      expect(mockPage.url).toContain('/products/');
    });

    it('should filter products by category', async () => {
      await mockPage.goto('/products');

      // Select category filter
      await mockPage.select('[data-testid="category-filter"]', 'equipment');
      await mockPage.waitForSelector('[data-testid="search-results"]');

      // Verify filtered results
      const categoryMatches = await mockPage.evaluate(() => {
        const cards = document.querySelectorAll('[data-testid="product-card"]');
        return Array.from(cards).every(card =>
          card.dataset.category === 'equipment'
        );
      });

      expect(categoryMatches).toBe(true);
    });

    it('should apply price range filters', async () => {
      await mockPage.goto('/products');

      // Set price range
      await mockPage.type('[data-testid="min-price-filter"]', '50');
      await mockPage.type('[data-testid="max-price-filter"]', '150');
      await mockPage.click('[data-testid="apply-filters"]');

      await mockPage.waitForSelector('[data-testid="search-results"]');

      // Verify prices in range
      const pricesInRange = await mockPage.evaluate(() => {
        const prices = document.querySelectorAll('[data-testid="product-price"]');
        return Array.from(prices).every(priceEl => {
          const price = parseFloat(priceEl.textContent.replace('$', ''));
          return price >= 50 && price <= 150;
        });
      });

      expect(pricesInRange).toBe(true);
    });
  });

  describe('Shopping Cart Flow', () => {
    it('should add products to cart and checkout', async () => {
      // 1. Navigate to product
      await mockPage.goto('/products/prod-001');
      await mockPage.waitForSelector('[data-testid="product-detail"]');

      // 2. Add to cart
      await mockPage.click('[data-testid="add-to-cart"]');
      await mockPage.waitForSelector('[data-testid="cart-notification"]');

      // 3. Navigate to cart
      await mockPage.click('[data-testid="cart-icon"]');
      await mockPage.waitForSelector('[data-testid="cart-page"]');

      // 4. Verify item in cart
      const cartItems = await mockPage.evaluate(() => {
        return document.querySelectorAll('[data-testid="cart-item"]').length;
      });
      expect(cartItems).toBe(1);

      // 5. Proceed to checkout
      await mockPage.click('[data-testid="checkout-button"]');
      await mockPage.waitForSelector('[data-testid="checkout-page"]');

      expect(mockPage.url).toContain('/checkout');
    });

    it('should update cart quantities', async () => {
      await mockPage.goto('/cart');
      await mockPage.waitForSelector('[data-testid="cart-page"]');

      // Increase quantity
      await mockPage.click('[data-testid="increase-quantity"]');

      // Verify quantity updated
      const quantity = await mockPage.evaluate(() => {
        return document.querySelector('[data-testid="item-quantity"]').textContent;
      });

      expect(parseInt(quantity)).toBe(2);
    });

    it('should remove items from cart', async () => {
      await mockPage.goto('/cart');
      await mockPage.waitForSelector('[data-testid="cart-page"]');

      // Get initial count
      const initialCount = await mockPage.evaluate(() => {
        return document.querySelectorAll('[data-testid="cart-item"]').length;
      });

      // Remove item
      await mockPage.click('[data-testid="remove-item"]');
      await mockPage.waitForSelector('[data-testid="cart-updated"]');

      // Verify count decreased
      const newCount = await mockPage.evaluate(() => {
        return document.querySelectorAll('[data-testid="cart-item"]').length;
      });

      expect(newCount).toBe(initialCount - 1);
    });
  });

  describe('User Authentication Flow', () => {
    it('should complete registration workflow', async () => {
      // 1. Navigate to register page
      await mockPage.goto('/register');
      await mockPage.waitForSelector('[data-testid="register-form"]');

      // 2. Fill registration form
      await mockPage.type('[name="email"]', 'newuser@example.com');
      await mockPage.type('[name="password"]', 'SecurePass123!');
      await mockPage.type('[name="confirmPassword"]', 'SecurePass123!');
      await mockPage.type('[name="name"]', 'New User');

      // 3. Submit form
      await mockPage.click('[data-testid="register-button"]');
      await mockPage.waitForSelector('[data-testid="dashboard"]');

      // 4. Verify redirect to dashboard
      expect(mockPage.url).toContain('/dashboard');
    });

    it('should complete login workflow', async () => {
      // 1. Navigate to login page
      await mockPage.goto('/login');
      await mockPage.waitForSelector('[data-testid="login-form"]');

      // 2. Fill login form
      await mockPage.type('[name="email"]', mockUsers[0].email);
      await mockPage.type('[name="password"]', 'correct-password');

      // 3. Submit form
      await mockPage.click('[data-testid="login-button"]');
      await mockPage.waitForSelector('[data-testid="dashboard"]');

      // 4. Verify authentication
      const isAuthenticated = await mockPage.evaluate(() => {
        return !!localStorage.getItem('authToken');
      });

      expect(isAuthenticated).toBe(true);
    });

    it('should handle logout', async () => {
      await mockPage.goto('/dashboard');
      await mockPage.waitForSelector('[data-testid="dashboard"]');

      // Click logout
      await mockPage.click('[data-testid="logout-button"]');
      await mockPage.waitForSelector('[data-testid="login-form"]');

      // Verify redirect to login
      expect(mockPage.url).toContain('/login');

      // Verify token cleared
      const hasToken = await mockPage.evaluate(() => {
        return !!localStorage.getItem('authToken');
      });

      expect(hasToken).toBe(false);
    });
  });

  describe('Recommendation Flow', () => {
    it('should display personalized recommendations', async () => {
      // Login first
      await mockPage.goto('/login');
      await mockPage.type('[name="email"]', mockUsers[0].email);
      await mockPage.type('[name="password"]', 'password');
      await mockPage.click('[data-testid="login-button"]');

      // Navigate to recommendations
      await mockPage.goto('/recommendations');
      await mockPage.waitForSelector('[data-testid="recommendations"]');

      // Verify recommendations displayed
      const hasRecommendations = await mockPage.evaluate(() => {
        return document.querySelectorAll('[data-testid="recommended-product"]').length > 0;
      });

      expect(hasRecommendations).toBe(true);
    });

    it('should update recommendations based on browsing', async () => {
      await mockPage.goto('/products/prod-001');
      await mockPage.waitForSelector('[data-testid="product-detail"]');

      // View product (triggers recommendation update)
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Navigate to recommendations
      await mockPage.goto('/recommendations');
      await mockPage.waitForSelector('[data-testid="recommendations"]');

      // Verify related products shown
      const recommendations = await mockPage.evaluate(() => {
        return Array.from(document.querySelectorAll('[data-testid="recommended-product"]'))
          .map(el => el.dataset.productId);
      });

      expect(recommendations.length).toBeGreaterThan(0);
    });
  });

  describe('Wishlist Flow', () => {
    it('should add and manage wishlist items', async () => {
      // Add to wishlist from product page
      await mockPage.goto('/products/prod-002');
      await mockPage.waitForSelector('[data-testid="product-detail"]');
      await mockPage.click('[data-testid="add-to-wishlist"]');

      // Navigate to wishlist
      await mockPage.goto('/wishlist');
      await mockPage.waitForSelector('[data-testid="wishlist-page"]');

      // Verify item in wishlist
      const wishlistItems = await mockPage.evaluate(() => {
        return document.querySelectorAll('[data-testid="wishlist-item"]').length;
      });

      expect(wishlistItems).toBeGreaterThan(0);
    });

    it('should move wishlist item to cart', async () => {
      await mockPage.goto('/wishlist');
      await mockPage.waitForSelector('[data-testid="wishlist-page"]');

      // Move to cart
      await mockPage.click('[data-testid="move-to-cart"]');
      await mockPage.waitForSelector('[data-testid="cart-notification"]');

      // Verify in cart
      await mockPage.goto('/cart');
      const cartItems = await mockPage.evaluate(() => {
        return document.querySelectorAll('[data-testid="cart-item"]').length;
      });

      expect(cartItems).toBeGreaterThan(0);
    });
  });

  describe('Performance Tests', () => {
    it('should load homepage within acceptable time', async () => {
      const start = Date.now();
      await mockPage.goto('/');
      await mockPage.waitForSelector('[data-testid="homepage"]');
      const loadTime = Date.now() - start;

      expect(loadTime).toBeLessThan(3000); // 3 seconds
    });

    it('should handle rapid navigation', async () => {
      const pages = ['/products', '/categories', '/about', '/contact'];

      for (const page of pages) {
        await mockPage.goto(page);
      }

      // Should complete without errors
      expect(mockPage.goto).toHaveBeenCalledTimes(pages.length);
    });
  });

  describe('Error Handling', () => {
    it('should display error message on failed product load', async () => {
      await mockPage.goto('/products/invalid-id');
      await mockPage.waitForSelector('[data-testid="error-message"]');

      const errorText = await mockPage.evaluate(() => {
        return document.querySelector('[data-testid="error-message"]').textContent;
      });

      expect(errorText).toContain('not found');
    });

    it('should handle network errors gracefully', async () => {
      // Simulate offline
      global.fetch.mockRejectedValue(new Error('Network error'));

      await mockPage.goto('/products');
      await mockPage.waitForSelector('[data-testid="offline-message"]');

      const offlineMessage = await mockPage.evaluate(() => {
        return document.querySelector('[data-testid="offline-message"]').textContent;
      });

      expect(offlineMessage).toBeTruthy();
    });
  });
});
