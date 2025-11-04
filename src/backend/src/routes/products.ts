/**
 * Products Routes
 * Defines routes for product-related endpoints
 */

import { Router } from 'express';
import productsController from '../controllers/products.controller';
import { asyncHandler } from '../middleware/errorHandler';
import {
  validateProductFilters,
  validateProductId,
  validateSearchCriteria,
  validate,
} from '../middleware/validator';

const router = Router();

/**
 * GET /api/products
 * List all products with optional filters
 */
router.get(
  '/',
  validateProductFilters,
  validate,
  asyncHandler(productsController.getProducts.bind(productsController))
);

/**
 * GET /api/products/:id
 * Get product details by ID
 */
router.get(
  '/:id',
  validateProductId,
  validate,
  asyncHandler(productsController.getProductById.bind(productsController))
);

/**
 * POST /api/products/search
 * Search products by criteria
 */
router.post(
  '/search',
  validateSearchCriteria,
  validate,
  asyncHandler(productsController.searchProducts.bind(productsController))
);

export default router;
