/**
 * FitFinder B2C - Category Seed Data
 * Hierarchical category structure for multiple product types
 */

export interface CategorySeed {
  name: string;
  slug: string;
  description: string;
  imageUrl?: string;
  displayOrder: number;
  subCategories?: Omit<CategorySeed, 'subCategories'>[];
}

export const categorySeeds: CategorySeed[] = [
  // Clothing Category
  {
    name: 'Clothing',
    slug: 'clothing',
    description: 'Fashion and apparel for all occasions',
    imageUrl: '/images/categories/clothing.jpg',
    displayOrder: 1,
    subCategories: [
      {
        name: 'Shirts',
        slug: 'shirts',
        description: 'T-shirts, dress shirts, and casual tops',
        imageUrl: '/images/categories/shirts.jpg',
        displayOrder: 1,
      },
      {
        name: 'Pants',
        slug: 'pants',
        description: 'Jeans, trousers, and casual pants',
        imageUrl: '/images/categories/pants.jpg',
        displayOrder: 2,
      },
      {
        name: 'Shoes',
        slug: 'shoes',
        description: 'Sneakers, boots, sandals, and formal footwear',
        imageUrl: '/images/categories/shoes.jpg',
        displayOrder: 3,
      },
      {
        name: 'Accessories',
        slug: 'clothing-accessories',
        description: 'Belts, bags, hats, and jewelry',
        imageUrl: '/images/categories/accessories.jpg',
        displayOrder: 4,
      },
    ],
  },

  // Electronics Category
  {
    name: 'Electronics',
    slug: 'electronics',
    description: 'Latest technology and electronic devices',
    imageUrl: '/images/categories/electronics.jpg',
    displayOrder: 2,
    subCategories: [
      {
        name: 'Smartphones',
        slug: 'smartphones',
        description: 'Latest mobile phones and accessories',
        imageUrl: '/images/categories/smartphones.jpg',
        displayOrder: 1,
      },
      {
        name: 'Laptops',
        slug: 'laptops',
        description: 'Notebooks, ultrabooks, and gaming laptops',
        imageUrl: '/images/categories/laptops.jpg',
        displayOrder: 2,
      },
      {
        name: 'Headphones',
        slug: 'headphones',
        description: 'Wireless, wired, and noise-canceling headphones',
        imageUrl: '/images/categories/headphones.jpg',
        displayOrder: 3,
      },
      {
        name: 'Tablets',
        slug: 'tablets',
        description: 'iPads, Android tablets, and e-readers',
        imageUrl: '/images/categories/tablets.jpg',
        displayOrder: 4,
      },
    ],
  },

  // Home Goods Category
  {
    name: 'Home Goods',
    slug: 'home-goods',
    description: 'Everything for your home and living spaces',
    imageUrl: '/images/categories/home-goods.jpg',
    displayOrder: 3,
    subCategories: [
      {
        name: 'Furniture',
        slug: 'furniture',
        description: 'Sofas, chairs, tables, and storage solutions',
        imageUrl: '/images/categories/furniture.jpg',
        displayOrder: 1,
      },
      {
        name: 'Kitchen',
        slug: 'kitchen',
        description: 'Cookware, appliances, and kitchen gadgets',
        imageUrl: '/images/categories/kitchen.jpg',
        displayOrder: 2,
      },
      {
        name: 'Decor',
        slug: 'decor',
        description: 'Wall art, lighting, and decorative items',
        imageUrl: '/images/categories/decor.jpg',
        displayOrder: 3,
      },
      {
        name: 'Bedding',
        slug: 'bedding',
        description: 'Sheets, comforters, and bedroom essentials',
        imageUrl: '/images/categories/bedding.jpg',
        displayOrder: 4,
      },
    ],
  },

  // Beauty Products Category
  {
    name: 'Beauty',
    slug: 'beauty',
    description: 'Skincare, makeup, and personal care products',
    imageUrl: '/images/categories/beauty.jpg',
    displayOrder: 4,
    subCategories: [
      {
        name: 'Skincare',
        slug: 'skincare',
        description: 'Cleansers, moisturizers, and treatments',
        imageUrl: '/images/categories/skincare.jpg',
        displayOrder: 1,
      },
      {
        name: 'Makeup',
        slug: 'makeup',
        description: 'Cosmetics, foundations, and beauty tools',
        imageUrl: '/images/categories/makeup.jpg',
        displayOrder: 2,
      },
      {
        name: 'Haircare',
        slug: 'haircare',
        description: 'Shampoos, conditioners, and styling products',
        imageUrl: '/images/categories/haircare.jpg',
        displayOrder: 3,
      },
      {
        name: 'Fragrance',
        slug: 'fragrance',
        description: 'Perfumes, colognes, and body sprays',
        imageUrl: '/images/categories/fragrance.jpg',
        displayOrder: 4,
      },
    ],
  },

  // Sports & Outdoors Category
  {
    name: 'Sports & Outdoors',
    slug: 'sports-outdoors',
    description: 'Athletic gear and outdoor equipment',
    imageUrl: '/images/categories/sports.jpg',
    displayOrder: 5,
    subCategories: [
      {
        name: 'Fitness Equipment',
        slug: 'fitness-equipment',
        description: 'Weights, yoga mats, and exercise machines',
        imageUrl: '/images/categories/fitness.jpg',
        displayOrder: 1,
      },
      {
        name: 'Outdoor Gear',
        slug: 'outdoor-gear',
        description: 'Camping, hiking, and adventure equipment',
        imageUrl: '/images/categories/outdoor.jpg',
        displayOrder: 2,
      },
    ],
  },
];

export default categorySeeds;
