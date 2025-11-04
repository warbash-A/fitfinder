/**
 * Server Entry Point
 * Initializes and starts the Express server
 */

import { createApp } from './app';
import config, { validateConfig } from './config';
import { logger } from './middleware/logger';
import { handleUnhandledRejection, handleUncaughtException } from './middleware/errorHandler';
import fs from 'fs';
import path from 'path';

// Ensure logs directory exists
const logsDir = path.join(__dirname, '../../logs');
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true });
}

// Handle uncaught exceptions and unhandled rejections
handleUncaughtException();
handleUnhandledRejection();

// Validate configuration
try {
  validateConfig();
  logger.info('Configuration validated successfully');
} catch (error) {
  logger.error('Configuration validation failed', { error });
  process.exit(1);
}

// Create Express application
const app = createApp();

// Start server
const server = app.listen(config.port, config.host, () => {
  logger.info('Server started successfully', {
    host: config.host,
    port: config.port,
    env: config.env,
    apiPrefix: config.api.prefix,
    nodeVersion: process.version,
  });

  logger.info('API endpoints available', {
    base: `http://${config.host}:${config.port}${config.api.prefix}`,
    products: `http://${config.host}:${config.port}${config.api.prefix}/products`,
    recommendations: `http://${config.host}:${config.port}${config.api.prefix}/recommendations`,
    categories: `http://${config.host}:${config.port}${config.api.prefix}/categories`,
    health: `http://${config.host}:${config.port}${config.api.prefix}/health`,
  });
});

// Graceful shutdown
const gracefulShutdown = (signal: string) => {
  logger.info(`${signal} received, starting graceful shutdown`);

  server.close(() => {
    logger.info('Server closed successfully');
    process.exit(0);
  });

  // Force shutdown after 10 seconds
  setTimeout(() => {
    logger.error('Forced shutdown after timeout');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));

export default server;
