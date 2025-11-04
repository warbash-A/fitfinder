/**
 * Categories Controller
 * Handles HTTP requests for product categories
 */

import { Request, Response, NextFunction } from 'express';
import productsService from '../services/products.service';
import { ApiResponse } from '../types';
import { logger } from '../middleware/logger';

export class CategoriesController {
  /**
   * GET /api/categories
   * List all product categories
   */
  public async getCategories(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      logger.info('Categories requested');

      const categories = await productsService.getCategories();

      const response: ApiResponse<typeof categories> = {
        success: true,
        data: categories,
        metadata: {
          timestamp: new Date(),
          requestId: req.headers['x-request-id'] || 'unknown',
          count: categories.length,
        },
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export default new CategoriesController();
