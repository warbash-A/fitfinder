/**
 * Recommendations Routes
 * Defines routes for product recommendation endpoints
 */

import { Router } from 'express';
import recommendationsController from '../controllers/recommendations.controller';
import { asyncHandler } from '../middleware/errorHandler';
import { validateRecommendationRequest, validate } from '../middleware/validator';

const router = Router();

/**
 * POST /api/recommendations
 * Get personalized product recommendations
 */
router.post(
  '/',
  validateRecommendationRequest,
  validate,
  asyncHandler(recommendationsController.getRecommendations.bind(recommendationsController))
);

export default router;
