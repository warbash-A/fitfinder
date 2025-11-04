/**
 * FitFinder B2C - Prisma Client Export
 * Central export for Prisma client to be used throughout the application
 */

import { PrismaClient } from './generated/client';
import { getPrismaClient } from './config/database';

// Export the singleton instance
export const prisma = getPrismaClient();

// Export Prisma Client type
export type { PrismaClient };

// Export all Prisma types for use in the application
export * from './generated/client';

// Export database utilities
export {
  testConnection,
  disconnect,
  healthCheck,
  getDatabaseStats,
  runMigrations,
} from './config/database';

// Graceful shutdown handler
if (typeof process !== 'undefined') {
  process.on('SIGINT', async () => {
    await prisma.$disconnect();
    process.exit(0);
  });

  process.on('SIGTERM', async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}
