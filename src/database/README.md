# FitFinder B2C - Database Schema

Comprehensive database schema for the FitFinder B2C product finder platform.

## 📋 Overview

This database schema is designed to support a robust B2C product finder with the following features:

- **Hierarchical categories** with unlimited nesting
- **Rich product data** with flexible attributes
- **User preferences** and search history tracking
- **Full-text search** capabilities
- **Image management** for products
- **SEO optimization** built-in
- **Performance-optimized** with strategic indexes

## 🗄️ Database Tables

### Core Tables

#### Category
Hierarchical category structure with parent-child relationships.
- Supports unlimited nesting levels
- Each category can have multiple subcategories
- Includes display ordering and active status

#### Product
Main product information with comprehensive attributes.
- Links to categories
- Price management (price, compare at price, cost price)
- Inventory tracking
- Rating and review counts
- SEO fields (title, description, keywords)
- Flexible metadata JSON field

#### ProductAttribute
Flexible key-value attributes for products.
- Supports multiple attribute types (string, number, boolean, color, size)
- Filterable and searchable flags
- Display ordering

#### ProductImage
Multiple images per product with ordering.
- Primary image designation
- Alt text for SEO
- Image dimensions and file size tracking

### User & Analytics Tables

#### UserPreference
User-specific preferences and product favorites.
- Flexible JSON preferences
- Links to preferred products
- Search history tracking

#### SearchHistory
Track user search patterns and behavior.
- Anonymous and authenticated user support
- Search filters tracking
- Click-through tracking
- Session-based analytics

#### User
User authentication and management (future use).
- Email-based authentication
- Role-based access control
- Email verification status

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- PostgreSQL 14+
- TypeScript 5+

### Installation

1. Install dependencies:
```bash
cd /home/user/fitfinder/src/database
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your database credentials
```

3. Generate Prisma Client:
```bash
npm run db:generate
```

4. Run migrations:
```bash
npm run db:migrate
```

5. Seed the database:
```bash
npm run db:seed
```

## 📝 Available Scripts

### Database Operations

```bash
# Generate Prisma Client
npm run db:generate

# Run migrations (development)
npm run db:migrate

# Run migrations (production)
npm run db:migrate:prod

# Seed database with sample data
npm run db:seed

# Reset database (WARNING: deletes all data)
npm run db:reset

# Open Prisma Studio (visual database editor)
npm run db:studio

# Push schema changes without migrations
npm run db:push

# Pull schema from existing database
npm run db:pull

# Format schema file
npm run db:format

# Validate schema
npm run db:validate
```

### Health & Monitoring

```bash
# Test database connection
npm run db:test

# Check database health
npm run db:health

# Get database statistics
npm run db:stats
```

## 📊 Sample Data

The seed script includes sample data for:

### Categories (5 main + 18 subcategories)
- **Clothing**: Shirts, Pants, Shoes, Accessories
- **Electronics**: Smartphones, Laptops, Headphones, Tablets
- **Home Goods**: Furniture, Kitchen, Decor, Bedding
- **Beauty**: Skincare, Makeup, Haircare, Fragrance
- **Sports & Outdoors**: Fitness Equipment, Outdoor Gear

### Products (15 items)
Sample products across all categories with:
- Detailed descriptions
- Rich attributes (size, color, material, etc.)
- Multiple images
- SEO optimization
- Pricing and inventory
- Ratings and reviews

## 🔧 Usage in Application

### Import Prisma Client

```typescript
import { prisma } from '@fitfinder/database';

// Query products
const products = await prisma.product.findMany({
  where: { isAvailable: true },
  include: {
    category: true,
    attributes: true,
    images: true,
  },
});

// Create a product
const product = await prisma.product.create({
  data: {
    name: 'New Product',
    slug: 'new-product',
    description: 'Product description',
    categoryId: 'category-id',
    sku: 'SKU-001',
    price: 99.99,
    // ... other fields
  },
});
```

### Health Check

```typescript
import { healthCheck } from '@fitfinder/database';

const health = await healthCheck();
console.log(health);
// { status: 'healthy', latency: 5 }
```

### Database Stats

```typescript
import { getDatabaseStats } from '@fitfinder/database';

const stats = await getDatabaseStats();
console.log(stats);
// { categories: 23, products: 15, attributes: 85, ... }
```

## 🔍 Query Examples

### Find Products by Category

```typescript
const products = await prisma.product.findMany({
  where: {
    category: {
      slug: 'smartphones',
    },
    isAvailable: true,
  },
  include: {
    attributes: true,
    images: {
      where: { isPrimary: true },
    },
  },
});
```

### Search Products with Filters

```typescript
const products = await prisma.product.findMany({
  where: {
    AND: [
      {
        OR: [
          { name: { contains: 'phone', mode: 'insensitive' } },
          { description: { contains: 'phone', mode: 'insensitive' } },
        ],
      },
      { price: { gte: 500, lte: 1500 } },
      { isAvailable: true },
    ],
  },
  orderBy: { rating: 'desc' },
  take: 20,
});
```

### Get Category Hierarchy

```typescript
const categories = await prisma.category.findMany({
  where: { parentCategoryId: null },
  include: {
    subCategories: {
      where: { isActive: true },
      orderBy: { displayOrder: 'asc' },
    },
  },
});
```

### Track Search History

```typescript
await prisma.searchHistory.create({
  data: {
    userId: 'user-123',
    searchQuery: 'wireless headphones',
    searchFilters: {
      priceRange: [50, 300],
      brand: ['AudioPro', 'SoundMax'],
    },
    resultCount: 12,
    sessionId: 'session-xyz',
  },
});
```

## 🎨 Schema Design Decisions

### Why Prisma?
- Type-safe database access
- Auto-generated TypeScript types
- Excellent migration tools
- Built-in query optimization
- Great developer experience

### Flexible Attributes
Products use a separate `ProductAttribute` table instead of JSON fields for:
- Better querying and filtering
- Indexing support
- Type validation per attribute
- Easy to add new attribute types

### Search History
Tracks both authenticated and anonymous users:
- Helps understand user behavior
- Powers recommendation engines
- Improves search relevance
- Supports analytics

### Hierarchical Categories
Unlimited nesting with self-referential relationship:
- Flexible category structures
- Easy to reorganize
- Supports complex taxonomies

## 🔒 Security Considerations

- Never commit `.env` files
- Use environment variables for sensitive data
- Implement row-level security in production
- Use connection pooling for better performance
- Regular backups recommended

## 📈 Performance Optimization

The schema includes strategic indexes on:
- Foreign keys (automatic with Prisma)
- Frequently queried fields (slug, isAvailable, price)
- Search fields (name, description with trigram indexes)
- Category hierarchy (parentCategoryId)
- User lookups (userId, sessionId)

## 🧪 Testing

Test the database connection:

```bash
npm run db:test
```

Check database health:

```bash
npm run db:health
```

## 📚 Additional Resources

- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [FitFinder Main Repository](https://github.com/your-org/fitfinder)

## 🤝 Contributing

When adding new tables or fields:

1. Update `schema.prisma`
2. Run `npm run db:format`
3. Run `npm run db:validate`
4. Create migration: `npm run db:migrate`
5. Update seed data if needed
6. Document changes in this README

## 📄 License

MIT License - see LICENSE file for details
