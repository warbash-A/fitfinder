/**
 * FitFinder B2C - Product Seed Data
 * Sample products across multiple categories with rich attributes
 */

export interface ProductSeed {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  categorySlug: string;
  brand: string;
  sku: string;
  price: number;
  compareAtPrice?: number;
  stockQuantity: number;
  isAvailable: boolean;
  isFeatured: boolean;
  isNew: boolean;
  rating?: number;
  reviewCount: number;
  weight?: number;
  weightUnit?: string;
  dimensions?: { length: number; width: number; height: number; unit: string };
  tags: string[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords: string[];
  attributes: Array<{
    key: string;
    value: string;
    type: string;
  }>;
  images: Array<{
    url: string;
    altText: string;
    isPrimary: boolean;
    displayOrder: number;
  }>;
}

export const productSeeds: ProductSeed[] = [
  // Clothing - Shirts
  {
    name: 'Classic Cotton T-Shirt',
    slug: 'classic-cotton-tshirt-navy',
    description: 'Premium 100% cotton t-shirt with a comfortable fit. Pre-shrunk fabric ensures lasting quality. Perfect for everyday wear, this versatile tee features reinforced shoulder seams and a tagless collar for maximum comfort.',
    shortDescription: 'Premium 100% cotton t-shirt with comfortable fit',
    categorySlug: 'shirts',
    brand: 'ComfortWear',
    sku: 'CW-TSHIRT-001',
    price: 24.99,
    compareAtPrice: 34.99,
    stockQuantity: 150,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    rating: 4.5,
    reviewCount: 87,
    weight: 0.2,
    weightUnit: 'kg',
    tags: ['casual', 'cotton', 'comfortable', 'everyday'],
    seoTitle: 'Classic Cotton T-Shirt - Comfortable & Durable | ComfortWear',
    seoDescription: 'Shop our premium cotton t-shirt. 100% pre-shrunk cotton, tagless design. Available in multiple colors and sizes.',
    seoKeywords: ['cotton t-shirt', 'comfortable tee', 'casual wear', 'premium cotton'],
    attributes: [
      { key: 'Material', value: '100% Cotton', type: 'string' },
      { key: 'Size', value: 'M', type: 'size' },
      { key: 'Color', value: 'Navy Blue', type: 'color' },
      { key: 'Fit', value: 'Regular', type: 'string' },
      { key: 'Sleeve Length', value: 'Short', type: 'string' },
      { key: 'Care Instructions', value: 'Machine wash cold', type: 'string' },
    ],
    images: [
      { url: '/images/products/tshirt-navy-1.jpg', altText: 'Navy cotton t-shirt front view', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/tshirt-navy-2.jpg', altText: 'Navy cotton t-shirt back view', isPrimary: false, displayOrder: 2 },
    ],
  },

  {
    name: 'Slim Fit Oxford Dress Shirt',
    slug: 'slim-fit-oxford-dress-shirt-white',
    description: 'Elegant oxford dress shirt with a modern slim fit. Made from breathable cotton blend fabric. Features button-down collar, chest pocket, and adjustable cuffs. Perfect for business or formal occasions.',
    shortDescription: 'Modern slim fit oxford shirt for business wear',
    categorySlug: 'shirts',
    brand: 'Executive Style',
    sku: 'ES-OXFORD-001',
    price: 59.99,
    compareAtPrice: 89.99,
    stockQuantity: 75,
    isAvailable: true,
    isFeatured: false,
    isNew: true,
    rating: 4.7,
    reviewCount: 43,
    weight: 0.25,
    weightUnit: 'kg',
    tags: ['formal', 'business', 'dress shirt', 'professional'],
    seoTitle: 'Slim Fit Oxford Dress Shirt - Professional Business Wear',
    seoDescription: 'Premium oxford dress shirt with slim fit design. Breathable cotton blend, button-down collar. Perfect for work.',
    seoKeywords: ['dress shirt', 'oxford shirt', 'business shirt', 'formal wear'],
    attributes: [
      { key: 'Material', value: '60% Cotton, 40% Polyester', type: 'string' },
      { key: 'Size', value: 'L', type: 'size' },
      { key: 'Color', value: 'White', type: 'color' },
      { key: 'Fit', value: 'Slim', type: 'string' },
      { key: 'Collar Style', value: 'Button-Down', type: 'string' },
      { key: 'Pattern', value: 'Solid', type: 'string' },
    ],
    images: [
      { url: '/images/products/oxford-white-1.jpg', altText: 'White oxford dress shirt', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/oxford-white-2.jpg', altText: 'Oxford shirt detail', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Clothing - Pants
  {
    name: 'Premium Denim Jeans',
    slug: 'premium-denim-jeans-dark-blue',
    description: 'High-quality denim jeans with stretch comfort. Features a classic 5-pocket design, reinforced stitching, and premium hardware. The dark wash makes them perfect for both casual and semi-formal occasions.',
    shortDescription: 'Comfortable stretch denim jeans with classic fit',
    categorySlug: 'pants',
    brand: 'DenimCo',
    sku: 'DC-JEANS-001',
    price: 79.99,
    compareAtPrice: 119.99,
    stockQuantity: 200,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    rating: 4.6,
    reviewCount: 156,
    weight: 0.6,
    weightUnit: 'kg',
    tags: ['jeans', 'denim', 'casual', 'comfortable'],
    seoTitle: 'Premium Stretch Denim Jeans - Dark Blue | DenimCo',
    seoDescription: 'Shop premium denim jeans with stretch comfort. Classic 5-pocket design, reinforced stitching. Available in multiple sizes.',
    seoKeywords: ['denim jeans', 'stretch jeans', 'dark wash jeans', 'casual pants'],
    attributes: [
      { key: 'Material', value: '98% Cotton, 2% Elastane', type: 'string' },
      { key: 'Size', value: '32', type: 'size' },
      { key: 'Inseam', value: '32"', type: 'string' },
      { key: 'Color', value: 'Dark Blue', type: 'color' },
      { key: 'Fit', value: 'Regular', type: 'string' },
      { key: 'Rise', value: 'Mid-Rise', type: 'string' },
    ],
    images: [
      { url: '/images/products/jeans-dark-1.jpg', altText: 'Dark blue denim jeans', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/jeans-dark-2.jpg', altText: 'Jeans detail view', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Clothing - Shoes
  {
    name: 'Running Sneakers Pro',
    slug: 'running-sneakers-pro-black',
    description: 'Professional-grade running sneakers with advanced cushioning technology. Features breathable mesh upper, responsive foam midsole, and durable rubber outsole. Perfect for serious runners and athletes.',
    shortDescription: 'Advanced running sneakers with superior cushioning',
    categorySlug: 'shoes',
    brand: 'SportMax',
    sku: 'SM-RUN-001',
    price: 129.99,
    compareAtPrice: 179.99,
    stockQuantity: 85,
    isAvailable: true,
    isFeatured: true,
    isNew: true,
    rating: 4.8,
    reviewCount: 234,
    weight: 0.8,
    weightUnit: 'kg',
    tags: ['running', 'sports', 'sneakers', 'athletic'],
    seoTitle: 'Running Sneakers Pro - Professional Athletic Footwear',
    seoDescription: 'High-performance running sneakers with advanced cushioning. Breathable mesh, responsive foam. Perfect for athletes.',
    seoKeywords: ['running shoes', 'athletic sneakers', 'sports footwear', 'cushioned shoes'],
    attributes: [
      { key: 'Material', value: 'Mesh & Synthetic', type: 'string' },
      { key: 'Size', value: '10', type: 'size' },
      { key: 'Color', value: 'Black/White', type: 'color' },
      { key: 'Technology', value: 'Air Cushion', type: 'string' },
      { key: 'Sole Type', value: 'Rubber', type: 'string' },
      { key: 'Activity', value: 'Running', type: 'string' },
    ],
    images: [
      { url: '/images/products/sneakers-black-1.jpg', altText: 'Black running sneakers', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/sneakers-black-2.jpg', altText: 'Sneakers side view', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Electronics - Smartphones
  {
    name: 'ProPhone X Ultra',
    slug: 'prophone-x-ultra-256gb',
    description: 'Flagship smartphone with 6.7" AMOLED display, 108MP triple camera system, 5G connectivity, and all-day battery life. Powered by the latest processor with 12GB RAM. Features wireless charging and water resistance.',
    shortDescription: 'Flagship smartphone with advanced camera and 5G',
    categorySlug: 'smartphones',
    brand: 'TechPro',
    sku: 'TP-PHONE-001',
    price: 999.99,
    compareAtPrice: 1199.99,
    stockQuantity: 45,
    isAvailable: true,
    isFeatured: true,
    isNew: true,
    rating: 4.7,
    reviewCount: 312,
    weight: 0.2,
    weightUnit: 'kg',
    dimensions: { length: 16, width: 7.5, height: 0.9, unit: 'cm' },
    tags: ['smartphone', '5G', 'flagship', 'camera'],
    seoTitle: 'ProPhone X Ultra - Flagship 5G Smartphone with 108MP Camera',
    seoDescription: 'Premium smartphone with 6.7" AMOLED display, 108MP camera, 5G connectivity, and 12GB RAM. Water resistant.',
    seoKeywords: ['5G smartphone', 'flagship phone', 'triple camera', 'premium phone'],
    attributes: [
      { key: 'Storage', value: '256GB', type: 'string' },
      { key: 'RAM', value: '12GB', type: 'string' },
      { key: 'Display', value: '6.7" AMOLED', type: 'string' },
      { key: 'Camera', value: '108MP + 12MP + 12MP', type: 'string' },
      { key: 'Battery', value: '5000mAh', type: 'string' },
      { key: 'Color', value: 'Midnight Black', type: 'color' },
      { key: '5G', value: 'Yes', type: 'boolean' },
    ],
    images: [
      { url: '/images/products/phone-ultra-1.jpg', altText: 'ProPhone X Ultra front view', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/phone-ultra-2.jpg', altText: 'ProPhone X Ultra camera detail', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Electronics - Laptops
  {
    name: 'UltraBook Pro 15',
    slug: 'ultrabook-pro-15-i7',
    description: 'Professional laptop with 15.6" 4K display, Intel Core i7 processor, 16GB RAM, and 512GB SSD. Features backlit keyboard, precision touchpad, and all-day battery life. Perfect for professionals and creators.',
    shortDescription: 'Professional laptop with 4K display and powerful performance',
    categorySlug: 'laptops',
    brand: 'CompuTech',
    sku: 'CT-LAPTOP-001',
    price: 1499.99,
    compareAtPrice: 1899.99,
    stockQuantity: 28,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    rating: 4.6,
    reviewCount: 189,
    weight: 1.8,
    weightUnit: 'kg',
    dimensions: { length: 35, width: 24, height: 1.8, unit: 'cm' },
    tags: ['laptop', 'professional', '4K', 'creator'],
    seoTitle: 'UltraBook Pro 15 - Professional 4K Laptop for Creators',
    seoDescription: '15.6" 4K laptop with Intel Core i7, 16GB RAM, 512GB SSD. Perfect for professionals and content creators.',
    seoKeywords: ['professional laptop', '4K laptop', 'content creation', 'business laptop'],
    attributes: [
      { key: 'Processor', value: 'Intel Core i7-11800H', type: 'string' },
      { key: 'RAM', value: '16GB DDR4', type: 'string' },
      { key: 'Storage', value: '512GB SSD', type: 'string' },
      { key: 'Display', value: '15.6" 4K IPS', type: 'string' },
      { key: 'Graphics', value: 'NVIDIA GTX 1650', type: 'string' },
      { key: 'OS', value: 'Windows 11 Pro', type: 'string' },
      { key: 'Color', value: 'Space Gray', type: 'color' },
    ],
    images: [
      { url: '/images/products/laptop-pro-1.jpg', altText: 'UltraBook Pro 15 open view', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/laptop-pro-2.jpg', altText: 'UltraBook Pro 15 side view', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Electronics - Headphones
  {
    name: 'Wireless Noise Cancelling Headphones',
    slug: 'wireless-nc-headphones-black',
    description: 'Premium wireless headphones with active noise cancellation. Features 30-hour battery life, premium audio drivers, and comfortable over-ear design. Includes carrying case and cables.',
    shortDescription: 'Premium wireless headphones with active noise cancellation',
    categorySlug: 'headphones',
    brand: 'AudioPro',
    sku: 'AP-HEAD-001',
    price: 299.99,
    compareAtPrice: 399.99,
    stockQuantity: 62,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    rating: 4.8,
    reviewCount: 421,
    weight: 0.3,
    weightUnit: 'kg',
    tags: ['wireless', 'noise cancelling', 'premium audio', 'headphones'],
    seoTitle: 'Wireless Noise Cancelling Headphones - Premium Audio Experience',
    seoDescription: 'High-quality wireless headphones with active noise cancellation. 30-hour battery, premium drivers, comfortable design.',
    seoKeywords: ['wireless headphones', 'noise cancelling', 'premium audio', 'over-ear headphones'],
    attributes: [
      { key: 'Type', value: 'Over-Ear', type: 'string' },
      { key: 'Connectivity', value: 'Bluetooth 5.0', type: 'string' },
      { key: 'Battery Life', value: '30 hours', type: 'string' },
      { key: 'Noise Cancellation', value: 'Active ANC', type: 'string' },
      { key: 'Driver Size', value: '40mm', type: 'string' },
      { key: 'Color', value: 'Matte Black', type: 'color' },
    ],
    images: [
      { url: '/images/products/headphones-black-1.jpg', altText: 'Black wireless headphones', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/headphones-black-2.jpg', altText: 'Headphones folded view', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Home Goods - Furniture
  {
    name: 'Modern Sectional Sofa',
    slug: 'modern-sectional-sofa-gray',
    description: 'Contemporary L-shaped sectional sofa with premium upholstery. Features deep seating, removable cushions, and solid wood frame. Perfect for living rooms and family spaces. Seats 5-6 people comfortably.',
    shortDescription: 'Contemporary L-shaped sectional sofa with premium comfort',
    categorySlug: 'furniture',
    brand: 'HomeStyle',
    sku: 'HS-SOFA-001',
    price: 1299.99,
    compareAtPrice: 1799.99,
    stockQuantity: 15,
    isAvailable: true,
    isFeatured: true,
    isNew: true,
    rating: 4.7,
    reviewCount: 94,
    weight: 85,
    weightUnit: 'kg',
    dimensions: { length: 280, width: 180, height: 85, unit: 'cm' },
    tags: ['furniture', 'sofa', 'sectional', 'living room'],
    seoTitle: 'Modern Sectional Sofa - Contemporary Living Room Furniture',
    seoDescription: 'Premium L-shaped sectional sofa. Deep seating, removable cushions, solid wood frame. Seats 5-6 people.',
    seoKeywords: ['sectional sofa', 'modern sofa', 'living room furniture', 'L-shaped couch'],
    attributes: [
      { key: 'Material', value: 'Premium Fabric', type: 'string' },
      { key: 'Frame', value: 'Solid Wood', type: 'string' },
      { key: 'Seating Capacity', value: '5-6 People', type: 'string' },
      { key: 'Color', value: 'Charcoal Gray', type: 'color' },
      { key: 'Assembly Required', value: 'Yes', type: 'boolean' },
    ],
    images: [
      { url: '/images/products/sofa-gray-1.jpg', altText: 'Gray sectional sofa', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/sofa-gray-2.jpg', altText: 'Sofa detail view', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Home Goods - Kitchen
  {
    name: 'Professional Chef Knife Set',
    slug: 'chef-knife-set-8-piece',
    description: 'Professional-grade 8-piece knife set with high-carbon stainless steel blades. Includes chef knife, bread knife, utility knife, paring knife, and more. Features ergonomic handles and wooden storage block.',
    shortDescription: 'Professional 8-piece knife set with storage block',
    categorySlug: 'kitchen',
    brand: 'CulinaryPro',
    sku: 'CP-KNIFE-001',
    price: 249.99,
    compareAtPrice: 349.99,
    stockQuantity: 42,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    rating: 4.9,
    reviewCount: 267,
    weight: 3.5,
    weightUnit: 'kg',
    tags: ['kitchen', 'knives', 'cooking', 'professional'],
    seoTitle: 'Professional Chef Knife Set - 8-Piece High-Carbon Steel',
    seoDescription: 'Premium 8-piece knife set with high-carbon stainless steel. Includes storage block and essential kitchen knives.',
    seoKeywords: ['chef knife set', 'professional knives', 'kitchen knives', 'cooking tools'],
    attributes: [
      { key: 'Material', value: 'High-Carbon Stainless Steel', type: 'string' },
      { key: 'Pieces', value: '8', type: 'number' },
      { key: 'Handle Material', value: 'Pakkawood', type: 'string' },
      { key: 'Includes Block', value: 'Yes', type: 'boolean' },
      { key: 'Dishwasher Safe', value: 'No', type: 'boolean' },
    ],
    images: [
      { url: '/images/products/knife-set-1.jpg', altText: 'Chef knife set with block', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/knife-set-2.jpg', altText: 'Knives detail view', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Home Goods - Decor
  {
    name: 'LED Smart Floor Lamp',
    slug: 'led-smart-floor-lamp-black',
    description: 'Modern smart floor lamp with adjustable brightness and color temperature. Compatible with voice assistants. Features sleek design, energy-efficient LED, and remote control. Perfect for any room.',
    shortDescription: 'Smart LED floor lamp with voice control',
    categorySlug: 'decor',
    brand: 'LightSpace',
    sku: 'LS-LAMP-001',
    price: 149.99,
    compareAtPrice: 199.99,
    stockQuantity: 78,
    isAvailable: true,
    isFeatured: true,
    isNew: true,
    rating: 4.5,
    reviewCount: 142,
    weight: 4.2,
    weightUnit: 'kg',
    dimensions: { length: 25, width: 25, height: 170, unit: 'cm' },
    tags: ['lighting', 'smart home', 'LED', 'modern'],
    seoTitle: 'LED Smart Floor Lamp - Voice Control & Adjustable Lighting',
    seoDescription: 'Modern smart floor lamp with adjustable brightness. Voice assistant compatible, energy-efficient LED.',
    seoKeywords: ['smart lamp', 'LED floor lamp', 'voice control lighting', 'modern lamp'],
    attributes: [
      { key: 'Type', value: 'Floor Lamp', type: 'string' },
      { key: 'Light Source', value: 'LED', type: 'string' },
      { key: 'Smart Features', value: 'Voice Control, App Control', type: 'string' },
      { key: 'Color', value: 'Matte Black', type: 'color' },
      { key: 'Wattage', value: '20W', type: 'string' },
      { key: 'Dimmable', value: 'Yes', type: 'boolean' },
    ],
    images: [
      { url: '/images/products/lamp-black-1.jpg', altText: 'Black LED floor lamp', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/lamp-black-2.jpg', altText: 'Lamp in room setting', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Beauty - Skincare
  {
    name: 'Hydrating Face Serum',
    slug: 'hydrating-face-serum-30ml',
    description: 'Intensive hydrating serum with hyaluronic acid and vitamin C. Lightweight formula absorbs quickly, providing deep moisture and brightening effect. Suitable for all skin types. Cruelty-free and vegan.',
    shortDescription: 'Intensive hydrating serum with hyaluronic acid',
    categorySlug: 'skincare',
    brand: 'GlowLab',
    sku: 'GL-SERUM-001',
    price: 49.99,
    compareAtPrice: 69.99,
    stockQuantity: 120,
    isAvailable: true,
    isFeatured: true,
    isNew: true,
    rating: 4.8,
    reviewCount: 328,
    weight: 0.05,
    weightUnit: 'kg',
    tags: ['skincare', 'serum', 'hydrating', 'vegan'],
    seoTitle: 'Hydrating Face Serum - Hyaluronic Acid & Vitamin C',
    seoDescription: 'Premium face serum with hyaluronic acid and vitamin C. Deep hydration, brightening effect. Cruelty-free.',
    seoKeywords: ['face serum', 'hyaluronic acid', 'vitamin C serum', 'skincare'],
    attributes: [
      { key: 'Volume', value: '30ml', type: 'string' },
      { key: 'Key Ingredients', value: 'Hyaluronic Acid, Vitamin C', type: 'string' },
      { key: 'Skin Type', value: 'All Types', type: 'string' },
      { key: 'Vegan', value: 'Yes', type: 'boolean' },
      { key: 'Cruelty-Free', value: 'Yes', type: 'boolean' },
      { key: 'Paraben-Free', value: 'Yes', type: 'boolean' },
    ],
    images: [
      { url: '/images/products/serum-1.jpg', altText: 'Hydrating face serum bottle', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/serum-2.jpg', altText: 'Serum texture close-up', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Beauty - Makeup
  {
    name: 'Professional Makeup Brush Set',
    slug: 'makeup-brush-set-12-piece',
    description: 'Complete 12-piece makeup brush set with premium synthetic bristles. Includes face, eye, and lip brushes. Features ergonomic handles and comes with elegant storage case. Perfect for both beginners and professionals.',
    shortDescription: 'Professional 12-piece makeup brush set with case',
    categorySlug: 'makeup',
    brand: 'BeautyTools',
    sku: 'BT-BRUSH-001',
    price: 79.99,
    compareAtPrice: 119.99,
    stockQuantity: 95,
    isAvailable: true,
    isFeatured: false,
    isNew: false,
    rating: 4.7,
    reviewCount: 215,
    weight: 0.4,
    weightUnit: 'kg',
    tags: ['makeup', 'brushes', 'beauty tools', 'professional'],
    seoTitle: 'Professional Makeup Brush Set - 12 Premium Pieces',
    seoDescription: 'Complete makeup brush set with synthetic bristles. Includes storage case. Perfect for professionals and beginners.',
    seoKeywords: ['makeup brushes', 'brush set', 'beauty tools', 'professional makeup'],
    attributes: [
      { key: 'Pieces', value: '12', type: 'number' },
      { key: 'Bristle Type', value: 'Synthetic', type: 'string' },
      { key: 'Includes Case', value: 'Yes', type: 'boolean' },
      { key: 'Vegan', value: 'Yes', type: 'boolean' },
      { key: 'Color', value: 'Rose Gold', type: 'color' },
    ],
    images: [
      { url: '/images/products/brushes-1.jpg', altText: 'Makeup brush set with case', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/brushes-2.jpg', altText: 'Individual brushes display', isPrimary: false, displayOrder: 2 },
    ],
  },

  // Beauty - Haircare
  {
    name: 'Argan Oil Hair Treatment',
    slug: 'argan-oil-hair-treatment-100ml',
    description: 'Pure Moroccan argan oil hair treatment. Rich in vitamins and antioxidants, this lightweight oil nourishes, repairs, and adds shine to all hair types. Can be used on damp or dry hair. Sulfate and paraben-free.',
    shortDescription: 'Pure Moroccan argan oil for nourishing hair treatment',
    categorySlug: 'haircare',
    brand: 'NaturalHair',
    sku: 'NH-ARGAN-001',
    price: 34.99,
    compareAtPrice: 49.99,
    stockQuantity: 140,
    isAvailable: true,
    isFeatured: true,
    isNew: false,
    rating: 4.6,
    reviewCount: 189,
    weight: 0.12,
    weightUnit: 'kg',
    tags: ['haircare', 'argan oil', 'natural', 'treatment'],
    seoTitle: 'Argan Oil Hair Treatment - Pure Moroccan Oil for All Hair Types',
    seoDescription: 'Premium argan oil hair treatment. Nourishes, repairs, and adds shine. Sulfate and paraben-free formula.',
    seoKeywords: ['argan oil', 'hair treatment', 'Moroccan oil', 'hair care'],
    attributes: [
      { key: 'Volume', value: '100ml', type: 'string' },
      { key: 'Main Ingredient', value: 'Pure Argan Oil', type: 'string' },
      { key: 'Hair Type', value: 'All Types', type: 'string' },
      { key: 'Sulfate-Free', value: 'Yes', type: 'boolean' },
      { key: 'Paraben-Free', value: 'Yes', type: 'boolean' },
      { key: 'Origin', value: 'Morocco', type: 'string' },
    ],
    images: [
      { url: '/images/products/argan-oil-1.jpg', altText: 'Argan oil hair treatment bottle', isPrimary: true, displayOrder: 1 },
      { url: '/images/products/argan-oil-2.jpg', altText: 'Oil texture and application', isPrimary: false, displayOrder: 2 },
    ],
  },
];

export default productSeeds;
