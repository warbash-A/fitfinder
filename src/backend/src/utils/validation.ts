/**
 * Validation Utilities
 * Helper functions for data validation
 */

import { UserPreferences, ProductFilter } from '../types';

export const validateBudgetRange = (budget?: { min: number; max: number }): boolean => {
  if (!budget) return true;

  if (budget.min < 0 || budget.max < 0) {
    return false;
  }

  if (budget.min > budget.max) {
    return false;
  }

  return true;
};

export const validatePriorityWeights = (weights?: Record<string, number>): boolean => {
  if (!weights) return true;

  const values = Object.values(weights);

  // Check if all values are between 0 and 1
  if (values.some(v => v < 0 || v > 1)) {
    return false;
  }

  // Check if sum is reasonable (optional, can be removed if weights don't need to sum to 1)
  const sum = values.reduce((acc, val) => acc + val, 0);
  if (sum > 4) { // Max 4 weights (price, brand, features, rating)
    return false;
  }

  return true;
};

export const validateUserPreferences = (preferences: UserPreferences): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  // Validate budget
  if (preferences.budget && !validateBudgetRange(preferences.budget)) {
    errors.push('Invalid budget range: min must be less than or equal to max, and both must be positive');
  }

  // Validate priority weights
  if (preferences.priorityWeights && !validatePriorityWeights(preferences.priorityWeights)) {
    errors.push('Invalid priority weights: all values must be between 0 and 1');
  }

  // Validate arrays are not empty if provided
  if (preferences.brands && preferences.brands.length === 0) {
    errors.push('Brands array cannot be empty if provided');
  }

  if (preferences.requiredFeatures && preferences.requiredFeatures.length === 0) {
    errors.push('Required features array cannot be empty if provided');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};

export const sanitizeProductFilter = (filter: ProductFilter): ProductFilter => {
  const sanitized: ProductFilter = {};

  if (filter.category) sanitized.category = filter.category.trim();
  if (filter.subcategory) sanitized.subcategory = filter.subcategory.trim();
  if (filter.brand) sanitized.brand = filter.brand.trim();
  if (filter.minPrice !== undefined) sanitized.minPrice = Math.max(0, filter.minPrice);
  if (filter.maxPrice !== undefined) sanitized.maxPrice = Math.max(0, filter.maxPrice);
  if (filter.availability) sanitized.availability = filter.availability;
  if (filter.rating !== undefined) sanitized.rating = Math.max(0, Math.min(5, filter.rating));
  if (filter.page !== undefined) sanitized.page = Math.max(1, filter.page);
  if (filter.limit !== undefined) sanitized.limit = Math.max(1, Math.min(100, filter.limit));
  if (filter.sortBy) sanitized.sortBy = filter.sortBy;
  if (filter.sortOrder) sanitized.sortOrder = filter.sortOrder;
  if (filter.tags) sanitized.tags = filter.tags.map(tag => tag.trim());

  return sanitized;
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const sanitizeString = (str: string, maxLength: number = 1000): string => {
  return str.trim().slice(0, maxLength);
};

export const isPositiveNumber = (value: any): boolean => {
  return typeof value === 'number' && value > 0 && !isNaN(value) && isFinite(value);
};

export const isValidPercentage = (value: any): boolean => {
  return typeof value === 'number' && value >= 0 && value <= 1 && !isNaN(value) && isFinite(value);
};
