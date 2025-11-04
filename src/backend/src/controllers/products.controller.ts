/**
 * Products Controller
 * Handles HTTP requests for product endpoints
 */

import { Request, Response, NextFunction } from 'express';
import productsService from '../services/products.service';
import { ProductFilter, ApiResponse, SearchCriteria } from '../types';
import { NotFoundError } from '../middleware/errorHandler';
import { sanitizeProductFilter } from '../utils/validation';
import { logger } from '../middleware/logger';

export class ProductsController {
  /**
   * GET /api/products
   * List all products with optional filters
   */
  public async getProducts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const filter: ProductFilter = {
        category: req.query.category as string,
        subcategory: req.query.subcategory as string,
        brand: req.query.brand as string,
        minPrice: req.query.minPrice ? parseFloat(req.query.minPrice as string) : undefined,
        maxPrice: req.query.maxPrice ? parseFloat(req.query.maxPrice as string) : undefined,
        availability: req.query.availability as string,
        rating: req.query.rating ? parseFloat(req.query.rating as string) : undefined,
        page: req.query.page ? parseInt(req.query.page as string, 10) : 1,
        limit: req.query.limit ? parseInt(req.query.limit as string, 10) : 10,
        sortBy: req.query.sortBy as any,
        sortOrder: req.query.sortOrder as any,
        tags: req.query.tags ? (req.query.tags as string).split(',') : undefined,
      };

      const sanitizedFilter = sanitizeProductFilter(filter);
      const result = await productsService.getProducts(sanitizedFilter);

      const response: ApiResponse<typeof result> = {
        success: true,
        data: result,
        metadata: {
          timestamp: new Date(),
          requestId: req.headers['x-request-id'] || 'unknown',
        },
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /api/products/:id
   * Get product details by ID
   */
  public async getProductById(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const { id } = req.params;

      const product = await productsService.getProductById(id);

      if (!product) {
        throw new NotFoundError('Product');
      }

      const response: ApiResponse<typeof product> = {
        success: true,
        data: product,
        metadata: {
          timestamp: new Date(),
          requestId: req.headers['x-request-id'] || 'unknown',
        },
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /api/products/search
   * Search products by criteria
   */
  public async searchProducts(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const criteria: SearchCriteria = req.body;

      logger.info('Product search requested', {
        hasQuery: !!criteria.query,
        hasCategory: !!criteria.category,
        hasFilters: !!criteria.filters,
        hasPreferences: !!criteria.preferences,
      });

      const products = await productsService.searchProducts(criteria);

      const response: ApiResponse<typeof products> = {
        success: true,
        data: products,
        metadata: {
          timestamp: new Date(),
          requestId: req.headers['x-request-id'] || 'unknown',
          resultCount: products.length,
        },
      };

      res.status(200).json(response);
    } catch (error) {
      next(error);
    }
  }
}

export default new ProductsController();
