/**
 * Recommendations Controller
 * Handles HTTP requests for product recommendations
 */

import { Request, Response, NextFunction } from 'express';
import productsService from '../services/products.service';
import productMatchingService from '../services/productMatching.service';
import { RecommendationRequest, RecommendationResponse, ApiResponse } from '../types';
import { ValidationError } from '../middleware/errorHandler';
import { validateUserPreferences } from '../utils/validation';
import { logger } from '../middleware/logger';
import config from '../config';

export class RecommendationsController {
  /**
   * POST /api/recommendations
   * Get personalized product recommendations
   */
  public async getRecommendations(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const startTime = Date.now();
      const request: RecommendationRequest = req.body;

      // Validate user preferences
      const validation = validateUserPreferences(request.preferences);
      if (!validation.valid) {
        throw new ValidationError('Invalid preferences', validation.errors);
      }

      logger.info('Recommendation request received', {
        userId: request.userId,
        category: request.category,
        maxResults: request.maxResults,
        hasBudget: !!request.preferences.budget,
        hasBrands: !!request.preferences.brands?.length,
        hasRequiredFeatures: !!request.preferences.requiredFeatures?.length,
      });

      // Get all products (or filter by category)
      let products = await productsService.getAllProducts();

      // Filter by category if specified
      if (request.category) {
        products = products.filter(p =>
          p.category.toLowerCase() === request.category!.toLowerCase()
        );
      }

      // Exclude specific products if requested
      if (request.excludeProductIds && request.excludeProductIds.length > 0) {
        const excludeSet = new Set(request.excludeProductIds);
        products = products.filter(p => !excludeSet.has(p.id));
      }

      // Get recommendations using matching service
      const maxResults = Math.min(
        request.maxResults || config.matching.maxRecommendations,
        50 // Hard limit
      );

      const recommendations = productMatchingService.getTopRecommendations(
        products,
        request.preferences,
        maxResults
      );

      const processingTime = Date.now() - startTime;

      const recommendationResponse: RecommendationResponse = {
        recommendations,
        totalCount: recommendations.length,
        metadata: {
          requestId: req.headers['x-request-id'] as string || crypto.randomUUID(),
          timestamp: new Date(),
          processingTimeMs: processingTime,
        },
      };

      logger.info('Recommendations generated', {
        requestId: recommendationResponse.metadata.requestId,
        count: recommendations.length,
        processingTimeMs: processingTime,
        topScore: recommendations[0]?.score,
      });

      const response: ApiResponse<RecommendationResponse> = {
        success: true,
        data: recommendationResponse,
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export default new RecommendationsController();
