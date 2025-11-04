/**
 * Product Matching Service
 * Implements intelligent product matching and scoring algorithm
 */

import { Product, UserPreferences, ProductMatch } from '../types';
import { logger } from '../middleware/logger';
import config from '../config';

export class ProductMatchingService {
  /**
   * Calculate match score for a product based on user preferences
   */
  public calculateMatchScore(product: Product, preferences: UserPreferences): ProductMatch {
    const startTime = Date.now();

    // Initialize scoring components
    const weights = this.normalizeWeights(preferences.priorityWeights || {});
    const reasoning = {
      priceMatch: 0,
      featureMatch: 0,
      brandMatch: 0,
      ratingMatch: 0,
    };
    const matchReasons: string[] = [];

    // Calculate price match score
    if (preferences.budget) {
      reasoning.priceMatch = this.calculatePriceScore(product.price, preferences.budget);
      if (reasoning.priceMatch > 0.7) {
        matchReasons.push(`Price fits within your budget ($${preferences.budget.min}-$${preferences.budget.max})`);
      }
    } else {
      reasoning.priceMatch = 1; // No budget constraint = perfect match
    }

    // Calculate brand match score
    if (preferences.brands && preferences.brands.length > 0) {
      reasoning.brandMatch = preferences.brands.includes(product.brand) ? 1 : 0;
      if (reasoning.brandMatch === 1) {
        matchReasons.push(`Matches your preferred brand: ${product.brand}`);
      }
    } else {
      reasoning.brandMatch = 1; // No brand preference = neutral
    }

    // Calculate feature match score
    const featureScore = this.calculateFeatureScore(product, preferences);
    reasoning.featureMatch = featureScore.score;
    matchReasons.push(...featureScore.reasons);

    // Calculate rating match score
    if (product.rating !== undefined) {
      reasoning.ratingMatch = this.calculateRatingScore(product.rating);
      if (product.rating >= 4.0) {
        matchReasons.push(`Highly rated product: ${product.rating}/5 (${product.reviewCount || 0} reviews)`);
      }
    } else {
      reasoning.ratingMatch = 0.5; // No rating = neutral-low score
    }

    // Calculate weighted overall score
    const overallScore =
      (reasoning.priceMatch * weights.price) +
      (reasoning.featureMatch * weights.features) +
      (reasoning.brandMatch * weights.brand) +
      (reasoning.ratingMatch * weights.rating);

    // Add availability bonus
    const availabilityBonus = product.availability === 'in_stock' ? 0.05 : 0;
    const finalScore = Math.min(1, overallScore + availabilityBonus);

    if (product.availability === 'in_stock') {
      matchReasons.push('Currently in stock');
    }

    const processingTime = Date.now() - startTime;
    logger.debug('Product match calculated', {
      productId: product.id,
      score: finalScore,
      processingTimeMs: processingTime,
    });

    return {
      product,
      score: finalScore,
      matchReasons,
      reasoning,
    };
  }

  /**
   * Calculate price score based on budget constraints
   */
  private calculatePriceScore(price: number, budget: { min: number; max: number }): number {
    if (price < budget.min) {
      // Below budget - may indicate lower quality
      const belowRatio = price / budget.min;
      return Math.max(0.5, belowRatio);
    } else if (price > budget.max) {
      // Over budget - penalize heavily
      const overRatio = budget.max / price;
      return Math.max(0, overRatio * 0.5);
    } else {
      // Within budget - calculate optimal position
      const range = budget.max - budget.min;
      const position = (price - budget.min) / range;
      // Prefer middle of budget range
      return 1 - Math.abs(0.5 - position) * 0.3;
    }
  }

  /**
   * Calculate feature match score
   */
  private calculateFeatureScore(
    product: Product,
    preferences: UserPreferences
  ): { score: number; reasons: string[] } {
    const reasons: string[] = [];
    let score = 0.5; // Base score

    // Get product features from specifications and tags
    const productFeatures = [
      ...product.tags,
      ...Object.keys(product.specifications),
    ].map(f => f.toLowerCase());

    // Check required features
    if (preferences.requiredFeatures && preferences.requiredFeatures.length > 0) {
      const requiredMatches = preferences.requiredFeatures.filter(feature =>
        productFeatures.includes(feature.toLowerCase())
      );

      const requiredScore = requiredMatches.length / preferences.requiredFeatures.length;
      score = requiredScore; // Required features are critical

      if (requiredScore === 1) {
        reasons.push('Has all your required features');
      } else if (requiredScore > 0) {
        reasons.push(`Has ${requiredMatches.length} of ${preferences.requiredFeatures.length} required features`);
      }

      // If missing required features, heavily penalize
      if (requiredScore < 1) {
        score *= 0.5;
      }
    }

    // Check preferred features (bonus)
    if (preferences.preferredFeatures && preferences.preferredFeatures.length > 0) {
      const preferredMatches = preferences.preferredFeatures.filter(feature =>
        productFeatures.includes(feature.toLowerCase())
      );

      if (preferredMatches.length > 0) {
        const bonus = (preferredMatches.length / preferences.preferredFeatures.length) * 0.3;
        score = Math.min(1, score + bonus);
        reasons.push(`Has ${preferredMatches.length} preferred features`);
      }
    }

    // Check excluded features (penalty)
    if (preferences.excludedFeatures && preferences.excludedFeatures.length > 0) {
      const excludedMatches = preferences.excludedFeatures.filter(feature =>
        productFeatures.includes(feature.toLowerCase())
      );

      if (excludedMatches.length > 0) {
        score *= 0.3; // Heavy penalty for excluded features
        reasons.push(`Warning: Contains ${excludedMatches.length} features you wanted to avoid`);
      }
    }

    return { score, reasons };
  }

  /**
   * Calculate rating score
   */
  private calculateRatingScore(rating: number): number {
    // Normalize rating from 0-5 to 0-1 scale
    // Apply a curve to favor higher ratings
    const normalized = rating / 5;
    return Math.pow(normalized, 0.8); // Slight curve to favor higher ratings
  }

  /**
   * Normalize priority weights to ensure they're valid
   */
  private normalizeWeights(weights: Record<string, number>): {
    price: number;
    brand: number;
    features: number;
    rating: number;
  } {
    const defaultWeights = {
      price: 0.3,
      brand: 0.15,
      features: 0.4,
      rating: 0.15,
    };

    const normalized = {
      price: weights.price ?? defaultWeights.price,
      brand: weights.brand ?? defaultWeights.brand,
      features: weights.features ?? defaultWeights.features,
      rating: weights.rating ?? defaultWeights.rating,
    };

    // Ensure weights sum to 1
    const sum = normalized.price + normalized.brand + normalized.features + normalized.rating;
    if (sum !== 1) {
      normalized.price /= sum;
      normalized.brand /= sum;
      normalized.features /= sum;
      normalized.rating /= sum;
    }

    return normalized;
  }

  /**
   * Filter and sort products by match score
   */
  public rankProducts(products: Product[], preferences: UserPreferences): ProductMatch[] {
    const matches = products
      .map(product => this.calculateMatchScore(product, preferences))
      .filter(match => match.score >= config.matching.scoreThreshold)
      .sort((a, b) => b.score - a.score);

    logger.info('Products ranked', {
      totalProducts: products.length,
      qualifiedMatches: matches.length,
      threshold: config.matching.scoreThreshold,
    });

    return matches;
  }

  /**
   * Get top N recommendations
   */
  public getTopRecommendations(
    products: Product[],
    preferences: UserPreferences,
    maxResults: number = config.matching.maxRecommendations
  ): ProductMatch[] {
    const rankedProducts = this.rankProducts(products, preferences);
    return rankedProducts.slice(0, maxResults);
  }
}

export default new ProductMatchingService();
