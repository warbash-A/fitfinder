/**
 * User Test Fixtures
 * Mock user data for testing
 */

export const mockUsers = [
  {
    id: 'user-001',
    email: 'john.doe@example.com',
    name: 'John Doe',
    role: 'customer',
    profile: {
      age: 32,
      gender: 'male',
      height: 180,
      weight: 75,
      fitnessLevel: 'intermediate',
      goals: ['weight-loss', 'muscle-gain'],
    },
    preferences: {
      categories: ['equipment', 'nutrition'],
      maxPrice: 500,
      brands: ['PowerLift', 'NutriMax'],
    },
    createdAt: new Date('2025-01-15T10:00:00Z'),
    lastActive: new Date('2025-11-03T15:30:00Z'),
  },
  {
    id: 'user-002',
    email: 'jane.smith@example.com',
    name: 'Jane Smith',
    role: 'customer',
    profile: {
      age: 28,
      gender: 'female',
      height: 165,
      weight: 58,
      fitnessLevel: 'advanced',
      goals: ['endurance', 'flexibility'],
    },
    preferences: {
      categories: ['wearables', 'apparel'],
      maxPrice: 300,
      brands: ['FitTech', 'SprintPro'],
    },
    createdAt: new Date('2025-02-20T08:00:00Z'),
    lastActive: new Date('2025-11-04T09:15:00Z'),
  },
  {
    id: 'user-003',
    email: 'admin@fitfinder.com',
    name: 'Admin User',
    role: 'admin',
    profile: null,
    preferences: null,
    createdAt: new Date('2024-12-01T00:00:00Z'),
    lastActive: new Date('2025-11-04T10:00:00Z'),
  },
];

export const mockAuthTokens = {
  'user-001': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyLTAwMSIsInJvbGUiOiJjdXN0b21lciJ9.test',
    refreshToken: 'refresh-token-001',
    expiresAt: new Date('2025-11-05T19:21:52Z'),
  },
  'user-002': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyLTAwMiIsInJvbGUiOiJjdXN0b21lciJ9.test',
    refreshToken: 'refresh-token-002',
    expiresAt: new Date('2025-11-05T19:21:52Z'),
  },
  'user-003': {
    token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiJ1c2VyLTAwMyIsInJvbGUiOiJhZG1pbiJ9.test',
    refreshToken: 'refresh-token-003',
    expiresAt: new Date('2025-11-05T19:21:52Z'),
  },
};

export const mockUserActivities = [
  {
    userId: 'user-001',
    activities: [
      {
        type: 'product_view',
        productId: 'prod-001',
        timestamp: new Date('2025-11-03T14:00:00Z'),
      },
      {
        type: 'add_to_cart',
        productId: 'prod-002',
        timestamp: new Date('2025-11-03T14:15:00Z'),
      },
      {
        type: 'purchase',
        productId: 'prod-002',
        amount: 49.99,
        timestamp: new Date('2025-11-03T14:30:00Z'),
      },
    ],
  },
  {
    userId: 'user-002',
    activities: [
      {
        type: 'search',
        query: 'running shoes',
        timestamp: new Date('2025-11-04T09:00:00Z'),
      },
      {
        type: 'product_view',
        productId: 'prod-004',
        timestamp: new Date('2025-11-04T09:05:00Z'),
      },
      {
        type: 'add_to_wishlist',
        productId: 'prod-004',
        timestamp: new Date('2025-11-04T09:10:00Z'),
      },
    ],
  },
];
