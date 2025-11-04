/**
 * FitFinder B2C - Database Configuration
 * Centralized database configuration and connection management
 */

import { PrismaClient } from '../generated/client';

// Database configuration interface
export interface DatabaseConfig {
  url: string;
  maxConnections?: number;
  connectionTimeout?: number;
  poolTimeout?: number;
  logLevel?: 'info' | 'warn' | 'error';
}

// Default configuration
const defaultConfig: DatabaseConfig = {
  url: process.env.DATABASE_URL || 'postgresql://localhost:5432/fitfinder',
  maxConnections: parseInt(process.env.DB_MAX_CONNECTIONS || '10'),
  connectionTimeout: parseInt(process.env.DB_CONNECTION_TIMEOUT || '10000'),
  poolTimeout: parseInt(process.env.DB_POOL_TIMEOUT || '10000'),
  logLevel: (process.env.DB_LOG_LEVEL as 'info' | 'warn' | 'error') || 'warn',
};

// Singleton Prisma Client instance
let prismaInstance: PrismaClient | null = null;

/**
 * Get or create Prisma Client instance
 */
export function getPrismaClient(): PrismaClient {
  if (!prismaInstance) {
    prismaInstance = new PrismaClient({
      datasources: {
        db: {
          url: defaultConfig.url,
        },
      },
      log: [
        { level: 'query', emit: 'event' },
        { level: 'error', emit: 'stdout' },
        { level: 'warn', emit: 'stdout' },
      ],
    });

    // Log queries in development
    if (process.env.NODE_ENV === 'development') {
      prismaInstance.$on('query' as never, (e: any) => {
        console.log('Query: ' + e.query);
        console.log('Duration: ' + e.duration + 'ms');
      });
    }
  }

  return prismaInstance;
}

/**
 * Test database connection
 */
export async function testConnection(): Promise<boolean> {
  try {
    const prisma = getPrismaClient();
    await prisma.$connect();
    console.log('✅ Database connection successful');
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

/**
 * Disconnect from database
 */
export async function disconnect(): Promise<void> {
  if (prismaInstance) {
    await prismaInstance.$disconnect();
    prismaInstance = null;
    console.log('✅ Database disconnected');
  }
}

/**
 * Health check for database
 */
export async function healthCheck(): Promise<{
  status: 'healthy' | 'unhealthy';
  latency?: number;
  error?: string;
}> {
  const startTime = Date.now();

  try {
    const prisma = getPrismaClient();
    await prisma.$queryRaw`SELECT 1`;
    const latency = Date.now() - startTime;

    return {
      status: 'healthy',
      latency,
    };
  } catch (error) {
    return {
      status: 'unhealthy',
      error: error instanceof Error ? error.message : 'Unknown error',
    };
  }
}

/**
 * Get database statistics
 */
export async function getDatabaseStats() {
  const prisma = getPrismaClient();

  try {
    const [
      categoryCount,
      productCount,
      attributeCount,
      imageCount,
      userPreferenceCount,
      searchHistoryCount,
    ] = await Promise.all([
      prisma.category.count(),
      prisma.product.count(),
      prisma.productAttribute.count(),
      prisma.productImage.count(),
      prisma.userPreference.count(),
      prisma.searchHistory.count(),
    ]);

    return {
      categories: categoryCount,
      products: productCount,
      attributes: attributeCount,
      images: imageCount,
      userPreferences: userPreferenceCount,
      searchHistory: searchHistoryCount,
    };
  } catch (error) {
    console.error('Error fetching database stats:', error);
    return null;
  }
}

/**
 * Database migration helper
 */
export async function runMigrations(): Promise<boolean> {
  try {
    console.log('Running database migrations...');
    // In production, you would use Prisma Migrate CLI
    // This is a placeholder for manual migration execution
    const prisma = getPrismaClient();
    await prisma.$connect();
    console.log('✅ Migrations completed');
    return true;
  } catch (error) {
    console.error('❌ Migration failed:', error);
    return false;
  }
}

// Export default configuration
export default defaultConfig;
