/**
 * Application Configuration
 * Loads and validates environment variables
 */

import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../../.env') });

interface Config {
  env: string;
  port: number;
  host: string;
  api: {
    version: string;
    prefix: string;
  };
  rateLimit: {
    windowMs: number;
    maxRequests: number;
  };
  logging: {
    level: string;
  };
  cors: {
    origin: string | string[];
  };
  matching: {
    scoreThreshold: number;
    maxRecommendations: number;
  };
}

const config: Config = {
  env: process.env.NODE_ENV || 'development',
  port: parseInt(process.env.PORT || '3000', 10),
  host: process.env.HOST || 'localhost',

  api: {
    version: process.env.API_VERSION || 'v1',
    prefix: process.env.API_PREFIX || '/api',
  },

  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000', 10),
    maxRequests: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100', 10),
  },

  logging: {
    level: process.env.LOG_LEVEL || 'info',
  },

  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:3001',
  },

  matching: {
    scoreThreshold: parseFloat(process.env.MATCHING_SCORE_THRESHOLD || '0.6'),
    maxRecommendations: parseInt(process.env.MAX_RECOMMENDATIONS || '10', 10),
  },
};

// Validate configuration
export const validateConfig = (): void => {
  if (config.port < 1 || config.port > 65535) {
    throw new Error('Invalid PORT configuration: must be between 1 and 65535');
  }

  if (config.matching.scoreThreshold < 0 || config.matching.scoreThreshold > 1) {
    throw new Error('Invalid MATCHING_SCORE_THRESHOLD: must be between 0 and 1');
  }

  if (config.matching.maxRecommendations < 1) {
    throw new Error('Invalid MAX_RECOMMENDATIONS: must be greater than 0');
  }
};

export default config;
