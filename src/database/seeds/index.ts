/**
 * FitFinder B2C - Main Seed File
 * Seeds the database with categories and products
 */

import { PrismaClient } from '../generated/client';
import { categorySeeds } from './categories';
import { productSeeds } from './products';

const prisma = new PrismaClient();

async function seedCategories() {
  console.log('🌱 Seeding categories...');

  for (const category of categorySeeds) {
    // Create parent category
    const parentCategory = await prisma.category.upsert({
      where: { slug: category.slug },
      update: {},
      create: {
        name: category.name,
        slug: category.slug,
        description: category.description,
        imageUrl: category.imageUrl,
        displayOrder: category.displayOrder,
        isActive: true,
      },
    });

    console.log(`  ✓ Created category: ${parentCategory.name}`);

    // Create subcategories
    if (category.subCategories) {
      for (const subCategory of category.subCategories) {
        const createdSubCategory = await prisma.category.upsert({
          where: { slug: subCategory.slug },
          update: {},
          create: {
            name: subCategory.name,
            slug: subCategory.slug,
            description: subCategory.description,
            imageUrl: subCategory.imageUrl,
            displayOrder: subCategory.displayOrder,
            parentCategoryId: parentCategory.id,
            isActive: true,
          },
        });
        console.log(`    ✓ Created subcategory: ${createdSubCategory.name}`);
      }
    }
  }

  console.log('✅ Categories seeded successfully!\n');
}

async function seedProducts() {
  console.log('🌱 Seeding products...');

  for (const productData of productSeeds) {
    // Find category by slug
    const category = await prisma.category.findUnique({
      where: { slug: productData.categorySlug },
    });

    if (!category) {
      console.error(`  ✗ Category not found: ${productData.categorySlug}`);
      continue;
    }

    // Create product
    const product = await prisma.product.upsert({
      where: { sku: productData.sku },
      update: {},
      create: {
        name: productData.name,
        slug: productData.slug,
        description: productData.description,
        shortDescription: productData.shortDescription,
        categoryId: category.id,
        brand: productData.brand,
        sku: productData.sku,
        price: productData.price,
        compareAtPrice: productData.compareAtPrice,
        stockQuantity: productData.stockQuantity,
        isAvailable: productData.isAvailable,
        isFeatured: productData.isFeatured,
        isNew: productData.isNew,
        rating: productData.rating,
        reviewCount: productData.reviewCount,
        weight: productData.weight,
        weightUnit: productData.weightUnit,
        dimensions: productData.dimensions as any,
        tags: productData.tags,
        seoTitle: productData.seoTitle,
        seoDescription: productData.seoDescription,
        seoKeywords: productData.seoKeywords,
        publishedAt: new Date(),
      },
    });

    console.log(`  ✓ Created product: ${product.name}`);

    // Create product attributes
    for (const attr of productData.attributes) {
      await prisma.productAttribute.upsert({
        where: {
          productId_attributeKey: {
            productId: product.id,
            attributeKey: attr.key,
          },
        },
        update: {},
        create: {
          productId: product.id,
          attributeKey: attr.key,
          attributeValue: attr.value,
          attributeType: attr.type,
        },
      });
    }

    // Create product images
    for (const image of productData.images) {
      await prisma.productImage.create({
        data: {
          productId: product.id,
          url: image.url,
          altText: image.altText,
          isPrimary: image.isPrimary,
          displayOrder: image.displayOrder,
        },
      });
    }
  }

  console.log('✅ Products seeded successfully!\n');
}

async function main() {
  console.log('\n🚀 Starting database seed...\n');

  try {
    await seedCategories();
    await seedProducts();

    console.log('✅ Database seeded successfully!');
    console.log(`\n📊 Summary:`);
    console.log(`  - Categories: ${await prisma.category.count()}`);
    console.log(`  - Products: ${await prisma.product.count()}`);
    console.log(`  - Product Attributes: ${await prisma.productAttribute.count()}`);
    console.log(`  - Product Images: ${await prisma.productImage.count()}\n`);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    throw error;
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
