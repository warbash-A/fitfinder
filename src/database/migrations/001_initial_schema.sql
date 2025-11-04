-- FitFinder B2C Product Finder - Initial Schema Migration
-- Migration: 001_initial_schema
-- Description: Creates all base tables for the FitFinder product finder system

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Categories table
CREATE TABLE "Category" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
    "name" TEXT NOT NULL UNIQUE,
    "slug" TEXT NOT NULL UNIQUE,
    "description" TEXT,
    "parentCategoryId" TEXT,
    "imageUrl" TEXT,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Category_parentCategoryId_fkey" FOREIGN KEY ("parentCategoryId")
        REFERENCES "Category"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- Products table
CREATE TABLE "Product" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
    "name" TEXT NOT NULL,
    "slug" TEXT NOT NULL UNIQUE,
    "description" TEXT NOT NULL,
    "shortDescription" TEXT,
    "categoryId" TEXT NOT NULL,
    "brand" TEXT,
    "sku" TEXT NOT NULL UNIQUE,
    "price" DECIMAL(10,2) NOT NULL,
    "compareAtPrice" DECIMAL(10,2),
    "costPrice" DECIMAL(10,2),
    "currency" TEXT NOT NULL DEFAULT 'USD',
    "stockQuantity" INTEGER NOT NULL DEFAULT 0,
    "lowStockThreshold" INTEGER NOT NULL DEFAULT 10,
    "isAvailable" BOOLEAN NOT NULL DEFAULT true,
    "isFeatured" BOOLEAN NOT NULL DEFAULT false,
    "isNew" BOOLEAN NOT NULL DEFAULT false,
    "rating" DECIMAL(3,2),
    "reviewCount" INTEGER NOT NULL DEFAULT 0,
    "viewCount" INTEGER NOT NULL DEFAULT 0,
    "salesCount" INTEGER NOT NULL DEFAULT 0,
    "weight" DECIMAL(10,2),
    "weightUnit" TEXT DEFAULT 'kg',
    "dimensions" JSONB,
    "tags" TEXT[],
    "metadata" JSONB,
    "seoTitle" TEXT,
    "seoDescription" TEXT,
    "seoKeywords" TEXT[],
    "publishedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Product_categoryId_fkey" FOREIGN KEY ("categoryId")
        REFERENCES "Category"("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- ProductAttributes table
CREATE TABLE "ProductAttribute" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
    "productId" TEXT NOT NULL,
    "attributeKey" TEXT NOT NULL,
    "attributeValue" TEXT NOT NULL,
    "attributeType" TEXT NOT NULL DEFAULT 'string',
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "isFilterable" BOOLEAN NOT NULL DEFAULT true,
    "isSearchable" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "ProductAttribute_productId_fkey" FOREIGN KEY ("productId")
        REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE,
    CONSTRAINT "ProductAttribute_productId_attributeKey_key"
        UNIQUE ("productId", "attributeKey")
);

-- ProductImages table
CREATE TABLE "ProductImage" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
    "productId" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "altText" TEXT,
    "caption" TEXT,
    "displayOrder" INTEGER NOT NULL DEFAULT 0,
    "isPrimary" BOOLEAN NOT NULL DEFAULT false,
    "width" INTEGER,
    "height" INTEGER,
    "size" INTEGER,
    "format" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "ProductImage_productId_fkey" FOREIGN KEY ("productId")
        REFERENCES "Product"("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- UserPreferences table
CREATE TABLE "UserPreference" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
    "userId" TEXT NOT NULL UNIQUE,
    "preferredProductIds" TEXT[],
    "preferences" JSONB NOT NULL,
    "lastSearchedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- SearchHistory table
CREATE TABLE "SearchHistory" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
    "userId" TEXT,
    "searchQuery" TEXT NOT NULL,
    "searchFilters" JSONB,
    "productId" TEXT,
    "resultCount" INTEGER NOT NULL DEFAULT 0,
    "clickedProduct" BOOLEAN NOT NULL DEFAULT false,
    "sessionId" TEXT,
    "ipAddress" TEXT,
    "userAgent" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "SearchHistory_userId_fkey" FOREIGN KEY ("userId")
        REFERENCES "UserPreference"("userId") ON DELETE SET NULL ON UPDATE CASCADE,
    CONSTRAINT "SearchHistory_productId_fkey" FOREIGN KEY ("productId")
        REFERENCES "Product"("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- Users table
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY DEFAULT uuid_generate_v4()::TEXT,
    "email" TEXT NOT NULL UNIQUE,
    "firstName" TEXT,
    "lastName" TEXT,
    "passwordHash" TEXT NOT NULL,
    "role" TEXT NOT NULL DEFAULT 'customer',
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "lastLoginAt" TIMESTAMP(3),
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX "Category_parentCategoryId_idx" ON "Category"("parentCategoryId");
CREATE INDEX "Category_slug_idx" ON "Category"("slug");
CREATE INDEX "Category_isActive_idx" ON "Category"("isActive");

CREATE INDEX "Product_categoryId_idx" ON "Product"("categoryId");
CREATE INDEX "Product_slug_idx" ON "Product"("slug");
CREATE INDEX "Product_sku_idx" ON "Product"("sku");
CREATE INDEX "Product_isAvailable_idx" ON "Product"("isAvailable");
CREATE INDEX "Product_isFeatured_idx" ON "Product"("isFeatured");
CREATE INDEX "Product_price_idx" ON "Product"("price");
CREATE INDEX "Product_brand_idx" ON "Product"("brand");
CREATE INDEX "Product_createdAt_idx" ON "Product"("createdAt");

CREATE INDEX "ProductAttribute_productId_idx" ON "ProductAttribute"("productId");
CREATE INDEX "ProductAttribute_attributeKey_idx" ON "ProductAttribute"("attributeKey");
CREATE INDEX "ProductAttribute_attributeValue_idx" ON "ProductAttribute"("attributeValue");
CREATE INDEX "ProductAttribute_isFilterable_idx" ON "ProductAttribute"("isFilterable");

CREATE INDEX "ProductImage_productId_idx" ON "ProductImage"("productId");
CREATE INDEX "ProductImage_isPrimary_idx" ON "ProductImage"("isPrimary");

CREATE INDEX "UserPreference_userId_idx" ON "UserPreference"("userId");

CREATE INDEX "SearchHistory_userId_idx" ON "SearchHistory"("userId");
CREATE INDEX "SearchHistory_productId_idx" ON "SearchHistory"("productId");
CREATE INDEX "SearchHistory_searchQuery_idx" ON "SearchHistory"("searchQuery");
CREATE INDEX "SearchHistory_createdAt_idx" ON "SearchHistory"("createdAt");
CREATE INDEX "SearchHistory_sessionId_idx" ON "SearchHistory"("sessionId");

CREATE INDEX "User_email_idx" ON "User"("email");
CREATE INDEX "User_role_idx" ON "User"("role");

-- Create full-text search indexes
CREATE INDEX "Product_name_trgm_idx" ON "Product" USING gin ("name" gin_trgm_ops);
CREATE INDEX "Product_description_trgm_idx" ON "Product" USING gin ("description" gin_trgm_ops);
