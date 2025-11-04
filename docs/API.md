# FitFinder API Documentation

## Overview

The FitFinder API provides RESTful endpoints for product discovery, search, and personalized recommendations. All endpoints return JSON responses and use standard HTTP status codes.

**Base URL:** `http://localhost:8000/api` (development)

## Authentication

Currently, the API is open for development. Authentication will be added in future versions using JWT tokens.

## Response Format

All successful responses follow this format:

```json
{
  "success": true,
  "data": { ... },
  "message": "Success message"
}
```

Error responses:

```json
{
  "success": false,
  "error": {
    "code": "ERROR_CODE",
    "message": "Human-readable error message"
  }
}
```

## Endpoints

### Health Check

Check API health and status.

**Endpoint:** `GET /api/health`

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2025-11-04T19:00:00.000Z",
  "uptime": 3600,
  "version": "1.0.0"
}
```

---

### List Products

Get a paginated list of products with optional filters.

**Endpoint:** `GET /api/products`

**Query Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `page` | number | No | Page number (default: 1) |
| `limit` | number | No | Items per page (default: 20, max: 100) |
| `category` | string | No | Filter by category slug |
| `subcategory` | string | No | Filter by subcategory slug |
| `minPrice` | number | No | Minimum price filter |
| `maxPrice` | number | No | Maximum price filter |
| `brand` | string | No | Filter by brand name |
| `minRating` | number | No | Minimum rating (0-5) |
| `inStock` | boolean | No | Only show in-stock products |
| `sortBy` | string | No | Sort field: `price`, `rating`, `name`, `createdAt` |
| `sortOrder` | string | No | Sort order: `asc` or `desc` |

**Example Request:**
```bash
curl "http://localhost:8000/api/products?category=electronics&minPrice=100&maxPrice=500&sortBy=rating&sortOrder=desc"
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "products": [
      {
        "id": "prod_123",
        "name": "Wireless Headphones Pro",
        "description": "Premium noise-canceling headphones",
        "price": 299.99,
        "compareAtPrice": 399.99,
        "category": {
          "id": "cat_electronics",
          "name": "Electronics",
          "slug": "electronics"
        },
        "subcategory": "Headphones",
        "brand": "AudioTech",
        "rating": 4.5,
        "reviewCount": 1250,
        "inventory": 45,
        "isAvailable": true,
        "images": [
          {
            "url": "https://cdn.fitfinder.com/headphones-1.jpg",
            "isPrimary": true,
            "alt": "Wireless Headphones Pro - Front View"
          }
        ],
        "features": ["noise-canceling", "bluetooth-5.0", "40h-battery"],
        "createdAt": "2025-10-15T10:00:00.000Z"
      }
    ],
    "pagination": {
      "total": 150,
      "page": 1,
      "limit": 20,
      "totalPages": 8
    }
  }
}
```

---

### Get Product Details

Get detailed information about a specific product.

**Endpoint:** `GET /api/products/:id`

**Path Parameters:**
- `id` (string, required) - Product ID

**Example Request:**
```bash
curl "http://localhost:8000/api/products/prod_123"
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "id": "prod_123",
    "name": "Wireless Headphones Pro",
    "description": "Premium noise-canceling headphones with exceptional sound quality...",
    "price": 299.99,
    "compareAtPrice": 399.99,
    "costPrice": 150.00,
    "category": {
      "id": "cat_electronics",
      "name": "Electronics",
      "slug": "electronics"
    },
    "brand": "AudioTech",
    "sku": "AUDIO-WHP-001",
    "rating": 4.5,
    "reviewCount": 1250,
    "inventory": 45,
    "isAvailable": true,
    "attributes": [
      {
        "key": "color",
        "value": "Matte Black",
        "displayName": "Color"
      },
      {
        "key": "connectivity",
        "value": "Bluetooth 5.0",
        "displayName": "Connectivity"
      }
    ],
    "images": [
      {
        "url": "https://cdn.fitfinder.com/headphones-1.jpg",
        "isPrimary": true,
        "alt": "Wireless Headphones Pro - Front View",
        "sortOrder": 0
      }
    ],
    "features": ["noise-canceling", "bluetooth-5.0", "40h-battery", "quick-charge"],
    "tags": ["audio", "wireless", "premium"],
    "seo": {
      "title": "Wireless Headphones Pro - Premium Noise-Canceling | FitFinder",
      "description": "Shop the best wireless headphones with active noise cancellation...",
      "keywords": ["wireless headphones", "noise canceling", "bluetooth headphones"]
    },
    "createdAt": "2025-10-15T10:00:00.000Z",
    "updatedAt": "2025-11-01T14:30:00.000Z"
  }
}
```

---

### Advanced Product Search

Search products with complex criteria and filtering.

**Endpoint:** `POST /api/products/search`

**Request Body:**

```json
{
  "query": "wireless headphones",
  "filters": {
    "category": "electronics",
    "subcategory": "headphones",
    "priceRange": {
      "min": 100,
      "max": 500
    },
    "brands": ["AudioTech", "SoundMax"],
    "requiredFeatures": ["noise-canceling", "bluetooth"],
    "preferredFeatures": ["long-battery"],
    "excludedFeatures": ["wired"],
    "minRating": 4.0,
    "inStock": true
  },
  "sortBy": "relevance",
  "page": 1,
  "limit": 20
}
```

**Example Request:**
```bash
curl -X POST http://localhost:8000/api/products/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "wireless headphones",
    "filters": {
      "priceRange": { "min": 100, "max": 500 },
      "requiredFeatures": ["noise-canceling"]
    }
  }'
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "results": [
      {
        "id": "prod_123",
        "name": "Wireless Headphones Pro",
        "score": 0.95,
        "matchReason": "Exact match for 'wireless headphones', has required features",
        "product": { /* full product object */ }
      }
    ],
    "facets": {
      "brands": [
        { "name": "AudioTech", "count": 15 },
        { "name": "SoundMax", "count": 12 }
      ],
      "priceRanges": [
        { "range": "0-100", "count": 5 },
        { "range": "100-300", "count": 25 },
        { "range": "300-500", "count": 18 }
      ],
      "features": [
        { "name": "noise-canceling", "count": 30 },
        { "name": "bluetooth-5.0", "count": 45 }
      ]
    },
    "pagination": {
      "total": 48,
      "page": 1,
      "limit": 20,
      "totalPages": 3
    }
  }
}
```

---

### Get Personalized Recommendations

Get product recommendations based on user preferences.

**Endpoint:** `POST /api/recommendations`

**Request Body:**

```json
{
  "preferences": {
    "budget": {
      "min": 100,
      "max": 300
    },
    "categories": ["electronics", "accessories"],
    "brands": ["AudioTech", "TechFit"],
    "requiredFeatures": ["wireless", "waterproof"],
    "preferredFeatures": ["long-battery", "fast-charge"],
    "excludedFeatures": ["heavy"],
    "priorityWeights": {
      "price": 0.3,
      "brand": 0.2,
      "features": 0.4,
      "rating": 0.1
    }
  },
  "maxResults": 10,
  "minScore": 0.6
}
```

**Example Request:**
```bash
curl -X POST http://localhost:8000/api/recommendations \
  -H "Content-Type: application/json" \
  -d '{
    "preferences": {
      "budget": { "min": 100, "max": 300 },
      "requiredFeatures": ["wireless"]
    },
    "maxResults": 5
  }'
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "recommendations": [
      {
        "product": {
          "id": "prod_123",
          "name": "Wireless Headphones Pro",
          "price": 299.99,
          "rating": 4.5,
          "category": "Electronics"
        },
        "matchScore": 0.92,
        "reasoning": {
          "priceScore": 0.95,
          "brandScore": 1.0,
          "featureScore": 0.9,
          "ratingScore": 0.9,
          "explanation": "Excellent match! Within budget, preferred brand, has all required features"
        },
        "highlights": [
          "Within your budget",
          "Preferred brand: AudioTech",
          "Has wireless connectivity",
          "High rating: 4.5/5"
        ]
      }
    ],
    "totalFound": 5
  }
}
```

---

### List Categories

Get all product categories with their hierarchy.

**Endpoint:** `GET /api/categories`

**Query Parameters:**
- `includeSubcategories` (boolean, optional) - Include subcategories (default: true)
- `includeProductCount` (boolean, optional) - Include product counts (default: false)

**Example Request:**
```bash
curl "http://localhost:8000/api/categories?includeProductCount=true"
```

**Example Response:**
```json
{
  "success": true,
  "data": {
    "categories": [
      {
        "id": "cat_electronics",
        "name": "Electronics",
        "slug": "electronics",
        "description": "Electronic devices and accessories",
        "productCount": 150,
        "subcategories": [
          {
            "id": "subcat_smartphones",
            "name": "Smartphones",
            "slug": "smartphones",
            "productCount": 45
          },
          {
            "id": "subcat_laptops",
            "name": "Laptops",
            "slug": "laptops",
            "productCount": 38
          }
        ]
      }
    ]
  }
}
```

---

## HTTP Status Codes

The API uses standard HTTP status codes:

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request - Invalid parameters |
| 401 | Unauthorized - Authentication required |
| 403 | Forbidden - Insufficient permissions |
| 404 | Not Found - Resource doesn't exist |
| 422 | Unprocessable Entity - Validation error |
| 429 | Too Many Requests - Rate limit exceeded |
| 500 | Internal Server Error |

## Rate Limiting

API requests are limited to:
- **100 requests per minute** per IP address
- **1000 requests per hour** per IP address

Rate limit headers are included in responses:
```
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1699123456
```

## Error Codes

| Code | Description |
|------|-------------|
| `VALIDATION_ERROR` | Request validation failed |
| `NOT_FOUND` | Resource not found |
| `RATE_LIMIT_EXCEEDED` | Too many requests |
| `INTERNAL_ERROR` | Internal server error |

## Best Practices

1. **Use pagination** for large result sets
2. **Cache responses** when appropriate
3. **Use filters** to reduce response size
4. **Handle rate limits** gracefully
5. **Validate input** on the client side
6. **Use HTTPS** in production

## Examples

### Example 1: Find affordable running shoes

```bash
curl -X POST http://localhost:8000/api/products/search \
  -H "Content-Type: application/json" \
  -d '{
    "query": "running shoes",
    "filters": {
      "category": "clothing",
      "subcategory": "shoes",
      "priceRange": { "min": 50, "max": 150 },
      "requiredFeatures": ["cushioned", "breathable"],
      "minRating": 4.0
    },
    "sortBy": "rating",
    "limit": 10
  }'
```

### Example 2: Get electronics recommendations

```bash
curl -X POST http://localhost:8000/api/recommendations \
  -H "Content-Type: application/json" \
  -d '{
    "preferences": {
      "budget": { "min": 500, "max": 1500 },
      "categories": ["electronics"],
      "requiredFeatures": ["wireless", "portable"],
      "priorityWeights": {
        "price": 0.4,
        "rating": 0.3,
        "features": 0.3
      }
    },
    "maxResults": 5
  }'
```

## Support

For API support:
- Check the [main documentation](../README.md)
- Review the [architecture guide](architecture.md)
- Open an issue on GitHub

---

**Version:** 1.0.0
**Last Updated:** 2025-11-04
