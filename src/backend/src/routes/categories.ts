/**
 * Categories Routes
 * Defines routes for category endpoints
 */

import { Router } from 'express';
import categoriesController from '../controllers/categories.controller';
import { asyncHandler } from '../middleware/errorHandler';

const router = Router();

/**
 * GET /api/categories
 * List all product categories
 */
router.get(
  '/',
  asyncHandler(categoriesController.getCategories.bind(categoriesController))
);

export default router;
