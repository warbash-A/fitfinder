/**
 * Products Service
 * Business logic for product operations
 * Note: This uses mock data. In production, replace with database queries.
 */

import { Product, ProductFilter, PaginatedResponse, SearchCriteria, Category } from '../types';
import { logger } from '../middleware/logger';

export class ProductsService {
  // Mock product data - Replace with database in production
  private mockProducts: Product[] = [
    {
      id: 'prod-001',
      name: 'Professional Running Shoes',
      category: 'footwear',
      subcategory: 'running',
      brand: 'AthletePro',
      price: 129.99,
      currency: 'USD',
      description: 'High-performance running shoes with advanced cushioning technology',
      specifications: {
        size: '8-12',
        color: 'Black/Red',
        weight: '280g',
        material: 'Mesh/Synthetic',
        cushioning: 'Advanced Foam',
      },
      images: ['/images/running-shoes-001.jpg'],
      availability: 'in_stock',
      rating: 4.5,
      reviewCount: 234,
      tags: ['running', 'lightweight', 'breathable', 'cushioned'],
      metadata: {
        createdAt: new Date('2024-01-15'),
        updatedAt: new Date('2024-01-15'),
      },
    },
    {
      id: 'prod-002',
      name: 'Smart Fitness Watch',
      category: 'electronics',
      subcategory: 'wearables',
      brand: 'TechFit',
      price: 299.99,
      currency: 'USD',
      description: 'Advanced fitness tracker with heart rate monitor and GPS',
      specifications: {
        display: '1.4 inch AMOLED',
        battery: '7 days',
        waterResistant: '50m',
        sensors: 'Heart Rate, GPS, Accelerometer',
      },
      images: ['/images/fitness-watch-002.jpg'],
      availability: 'in_stock',
      rating: 4.7,
      reviewCount: 567,
      tags: ['fitness', 'gps', 'heart-rate', 'waterproof', 'smart'],
      metadata: {
        createdAt: new Date('2024-02-01'),
        updatedAt: new Date('2024-02-01'),
      },
    },
    {
      id: 'prod-003',
      name: 'Yoga Mat Premium',
      category: 'equipment',
      subcategory: 'yoga',
      brand: 'ZenFlow',
      price: 49.99,
      currency: 'USD',
      description: 'Eco-friendly yoga mat with superior grip and cushioning',
      specifications: {
        thickness: '6mm',
        material: 'Natural Rubber',
        dimensions: '183cm x 61cm',
        weight: '1.2kg',
      },
      images: ['/images/yoga-mat-003.jpg'],
      availability: 'in_stock',
      rating: 4.3,
      reviewCount: 123,
      tags: ['yoga', 'eco-friendly', 'non-slip', 'cushioned'],
      metadata: {
        createdAt: new Date('2024-01-20'),
        updatedAt: new Date('2024-01-20'),
      },
    },
  ];

  private mockCategories: Category[] = [
    {
      id: 'cat-001',
      name: 'Footwear',
      description: 'Athletic and casual footwear',
      productCount: 45,
      metadata: { icon: 'shoe', order: 1 },
    },
    {
      id: 'cat-002',
      name: 'Electronics',
      description: 'Smart devices and wearables',
      productCount: 32,
      metadata: { icon: 'device', order: 2 },
    },
    {
      id: 'cat-003',
      name: 'Equipment',
      description: 'Fitness and sports equipment',
      productCount: 67,
      metadata: { icon: 'dumbbell', order: 3 },
    },
  ];

  /**
   * Get all products with optional filters
   */
  public async getProducts(filter: ProductFilter): Promise<PaginatedResponse<Product>> {
    logger.info('Getting products', { filter });

    let filteredProducts = [...this.mockProducts];

    // Apply filters
    if (filter.category) {
      filteredProducts = filteredProducts.filter(p =>
        p.category.toLowerCase() === filter.category!.toLowerCase()
      );
    }

    if (filter.subcategory) {
      filteredProducts = filteredProducts.filter(p =>
        p.subcategory?.toLowerCase() === filter.subcategory!.toLowerCase()
      );
    }

    if (filter.brand) {
      filteredProducts = filteredProducts.filter(p =>
        p.brand.toLowerCase() === filter.brand!.toLowerCase()
      );
    }

    if (filter.minPrice !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.price >= filter.minPrice!);
    }

    if (filter.maxPrice !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.price <= filter.maxPrice!);
    }

    if (filter.availability) {
      filteredProducts = filteredProducts.filter(p => p.availability === filter.availability);
    }

    if (filter.rating !== undefined) {
      filteredProducts = filteredProducts.filter(p =>
        p.rating !== undefined && p.rating >= filter.rating!
      );
    }

    if (filter.tags && filter.tags.length > 0) {
      filteredProducts = filteredProducts.filter(p =>
        filter.tags!.some(tag => p.tags.includes(tag))
      );
    }

    // Apply sorting
    if (filter.sortBy) {
      filteredProducts = this.sortProducts(filteredProducts, filter.sortBy, filter.sortOrder || 'asc');
    }

    // Apply pagination
    const page = filter.page || 1;
    const limit = filter.limit || 10;
    const total = filteredProducts.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    return {
      data: paginatedProducts,
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrevious: page > 1,
      },
    };
  }

  /**
   * Get product by ID
   */
  public async getProductById(id: string): Promise<Product | null> {
    logger.info('Getting product by ID', { id });

    const product = this.mockProducts.find(p => p.id === id);
    return product || null;
  }

  /**
   * Search products by criteria
   */
  public async searchProducts(criteria: SearchCriteria): Promise<Product[]> {
    logger.info('Searching products', { criteria });

    let results = [...this.mockProducts];

    // Apply category filter
    if (criteria.category) {
      results = results.filter(p =>
        p.category.toLowerCase() === criteria.category!.toLowerCase()
      );
    }

    // Apply text search on name, description, and tags
    if (criteria.query) {
      const query = criteria.query.toLowerCase();
      results = results.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some(tag => tag.toLowerCase().includes(query)) ||
        p.brand.toLowerCase().includes(query)
      );
    }

    // Apply additional filters if provided
    if (criteria.filters) {
      const filteredResponse = await this.getProducts(criteria.filters);
      const filteredIds = new Set(filteredResponse.data.map(p => p.id));
      results = results.filter(p => filteredIds.has(p.id));
    }

    return results;
  }

  /**
   * Get all categories
   */
  public async getCategories(): Promise<Category[]> {
    logger.info('Getting categories');
    return [...this.mockCategories];
  }

  /**
   * Sort products
   */
  private sortProducts(products: Product[], sortBy: string, sortOrder: string): Product[] {
    const sorted = [...products];

    sorted.sort((a, b) => {
      let comparison = 0;

      switch (sortBy) {
        case 'price':
          comparison = a.price - b.price;
          break;
        case 'rating':
          comparison = (b.rating || 0) - (a.rating || 0);
          break;
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'createdAt':
          comparison = a.metadata.createdAt.getTime() - b.metadata.createdAt.getTime();
          break;
        default:
          comparison = 0;
      }

      return sortOrder === 'desc' ? -comparison : comparison;
    });

    return sorted;
  }

  /**
   * Get all products (helper for recommendation service)
   */
  public async getAllProducts(): Promise<Product[]> {
    return [...this.mockProducts];
  }
}

export default new ProductsService();
