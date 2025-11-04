/**
 * Validation Middleware
 * Request validation using express-validator
 */

import { Request, Response, NextFunction } from 'express';
import { body, query, param, validationResult, ValidationChain } from 'express-validator';
import { ValidationError } from './errorHandler';

// Validation result checker
export const validate = (req: Request, res: Response, next: NextFunction): void => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const errorMessages = errors.array().map(err => ({
      field: err.type === 'field' ? err.path : undefined,
      message: err.msg,
    }));

    throw new ValidationError('Validation failed', errorMessages);
  }

  next();
};

// Product filter validation rules
export const validateProductFilters: ValidationChain[] = [
  query('category').optional().isString().trim(),
  query('subcategory').optional().isString().trim(),
  query('brand').optional().isString().trim(),
  query('minPrice').optional().isFloat({ min: 0 }).toFloat(),
  query('maxPrice').optional().isFloat({ min: 0 }).toFloat(),
  query('availability').optional().isIn(['in_stock', 'out_of_stock', 'pre_order']),
  query('rating').optional().isFloat({ min: 0, max: 5 }).toFloat(),
  query('page').optional().isInt({ min: 1 }).toInt(),
  query('limit').optional().isInt({ min: 1, max: 100 }).toInt(),
  query('sortBy').optional().isIn(['price', 'rating', 'name', 'createdAt']),
  query('sortOrder').optional().isIn(['asc', 'desc']),
];

// Product ID validation
export const validateProductId: ValidationChain[] = [
  param('id')
    .notEmpty()
    .withMessage('Product ID is required')
    .isString()
    .trim(),
];

// Search criteria validation
export const validateSearchCriteria: ValidationChain[] = [
  body('query').optional().isString().trim().isLength({ min: 1, max: 200 }),
  body('category').optional().isString().trim(),
  body('filters').optional().isObject(),
  body('preferences').optional().isObject(),
  body('preferences.budget').optional().isObject(),
  body('preferences.budget.min').optional().isFloat({ min: 0 }),
  body('preferences.budget.max').optional().isFloat({ min: 0 }),
  body('preferences.brands').optional().isArray(),
  body('preferences.requiredFeatures').optional().isArray(),
  body('preferences.preferredFeatures').optional().isArray(),
  body('preferences.excludedFeatures').optional().isArray(),
];

// Recommendation request validation
export const validateRecommendationRequest: ValidationChain[] = [
  body('userId').optional().isString().trim(),
  body('preferences')
    .notEmpty()
    .withMessage('Preferences are required')
    .isObject(),
  body('preferences.budget').optional().isObject(),
  body('preferences.budget.min')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Budget min must be a positive number'),
  body('preferences.budget.max')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Budget max must be a positive number')
    .custom((value, { req }) => {
      if (req.body.preferences?.budget?.min && value < req.body.preferences.budget.min) {
        throw new Error('Budget max must be greater than or equal to min');
      }
      return true;
    }),
  body('preferences.brands').optional().isArray(),
  body('preferences.requiredFeatures').optional().isArray(),
  body('preferences.preferredFeatures').optional().isArray(),
  body('preferences.excludedFeatures').optional().isArray(),
  body('preferences.priorityWeights').optional().isObject(),
  body('preferences.priorityWeights.price').optional().isFloat({ min: 0, max: 1 }),
  body('preferences.priorityWeights.brand').optional().isFloat({ min: 0, max: 1 }),
  body('preferences.priorityWeights.features').optional().isFloat({ min: 0, max: 1 }),
  body('preferences.priorityWeights.rating').optional().isFloat({ min: 0, max: 1 }),
  body('category').optional().isString().trim(),
  body('maxResults').optional().isInt({ min: 1, max: 50 }).toInt(),
  body('excludeProductIds').optional().isArray(),
];

// Custom validation helper
export const customValidation = (validationFn: (value: any, req: Request) => boolean | Promise<boolean>, errorMsg: string) => {
  return (value: any, { req }: { req: Request }) => {
    const result = validationFn(value, req);
    if (result === false) {
      throw new Error(errorMsg);
    }
    return true;
  };
};
