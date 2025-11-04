/**
 * API Routes Index
 * Combines all route modules
 */

import { Router } from 'express';
import productsRoutes from './products';
import recommendationsRoutes from './recommendations';
import categoriesRoutes from './categories';

const router = Router();

// Mount route modules
router.use('/products', productsRoutes);
router.use('/recommendations', recommendationsRoutes);
router.use('/categories', categoriesRoutes);

// Health check endpoint
router.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      status: 'healthy',
      timestamp: new Date(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    },
  });
});

// API info endpoint
router.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      name: 'FitFinder API',
      version: '1.0.0',
      description: 'B2C Product Finder and Recommendation Engine',
      endpoints: {
        products: '/api/products',
        recommendations: '/api/recommendations',
        categories: '/api/categories',
        health: '/api/health',
      },
    },
  });
});

export default router;
