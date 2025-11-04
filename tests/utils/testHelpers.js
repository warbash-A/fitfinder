/**
 * Test Helper Utilities
 * Common utilities and helpers for testing
 */

import { render } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';

/**
 * Custom render function with common providers
 */
export function renderWithRouter(ui, options = {}) {
  const Wrapper = ({ children }) => (
    <BrowserRouter>{children}</BrowserRouter>
  );

  return render(ui, { wrapper: Wrapper, ...options });
}

/**
 * Wait for async operations with timeout
 */
export function waitFor(callback, options = {}) {
  const { timeout = 3000, interval = 50 } = options;

  return new Promise((resolve, reject) => {
    const startTime = Date.now();

    const check = () => {
      try {
        const result = callback();
        if (result) {
          resolve(result);
        } else if (Date.now() - startTime > timeout) {
          reject(new Error('Timeout waiting for condition'));
        } else {
          setTimeout(check, interval);
        }
      } catch (error) {
        if (Date.now() - startTime > timeout) {
          reject(error);
        } else {
          setTimeout(check, interval);
        }
      }
    };

    check();
  });
}

/**
 * Create mock API response
 */
export function createMockResponse(data, options = {}) {
  const {
    status = 200,
    statusText = 'OK',
    headers = { 'Content-Type': 'application/json' },
  } = options;

  return {
    ok: status >= 200 && status < 300,
    status,
    statusText,
    headers: new Headers(headers),
    json: async () => data,
    text: async () => JSON.stringify(data),
  };
}

/**
 * Create mock fetch implementation
 */
export function createMockFetch(responses = {}) {
  return jest.fn((url, options) => {
    const key = `${options?.method || 'GET'} ${url}`;
    const response = responses[key] || responses[url];

    if (response) {
      return Promise.resolve(createMockResponse(response));
    }

    return Promise.reject(new Error(`No mock response for ${key}`));
  });
}

/**
 * Delay execution for testing async behavior
 */
export function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Create mock localStorage
 */
export function createMockLocalStorage() {
  let store = {};

  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => { store[key] = value.toString(); },
    removeItem: (key) => { delete store[key]; },
    clear: () => { store = {}; },
    get length() { return Object.keys(store).length; },
    key: (index) => Object.keys(store)[index] || null,
  };
}

/**
 * Generate random ID for testing
 */
export function generateId(prefix = 'test') {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Create mock date for consistent testing
 */
export function mockDate(dateString) {
  const mockDate = new Date(dateString);
  const originalDate = global.Date;

  global.Date = class extends originalDate {
    constructor(...args) {
      if (args.length === 0) {
        return mockDate;
      }
      return new originalDate(...args);
    }

    static now() {
      return mockDate.getTime();
    }
  };

  return () => {
    global.Date = originalDate;
  };
}

/**
 * Performance measurement utility
 */
export async function measurePerformance(fn, iterations = 100) {
  const times = [];

  for (let i = 0; i < iterations; i++) {
    const start = performance.now();
    await fn();
    const end = performance.now();
    times.push(end - start);
  }

  const avg = times.reduce((a, b) => a + b, 0) / times.length;
  const min = Math.min(...times);
  const max = Math.max(...times);

  return { avg, min, max, times };
}
