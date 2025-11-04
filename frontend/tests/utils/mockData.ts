/**
 * Mock fitness facility data for testing
 */
export interface FitnessFacility {
  id: string;
  name: string;
  type: string;
  description: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  phone: string;
  email: string;
  website: string;
  rating: number;
  reviewCount: number;
  amenities: string[];
  hours: {
    [key: string]: string;
  };
  pricing: {
    monthly: number;
    annual: number;
    dayPass: number;
  };
  images: string[];
  distance?: number;
}

export const mockFacilities: FitnessFacility[] = [
  {
    id: '1',
    name: 'PowerFit Gym',
    type: 'gym',
    description: 'State-of-the-art fitness facility with top-notch equipment',
    address: '123 Main St',
    city: 'Boston',
    state: 'MA',
    zipCode: '02101',
    phone: '555-0101',
    email: 'info@powerfit.com',
    website: 'https://powerfit.com',
    rating: 4.5,
    reviewCount: 150,
    amenities: ['Free Weights', 'Cardio Equipment', 'Personal Training', 'Locker Rooms'],
    hours: {
      monday: '5:00 AM - 11:00 PM',
      tuesday: '5:00 AM - 11:00 PM',
      wednesday: '5:00 AM - 11:00 PM',
      thursday: '5:00 AM - 11:00 PM',
      friday: '5:00 AM - 10:00 PM',
      saturday: '7:00 AM - 8:00 PM',
      sunday: '7:00 AM - 8:00 PM'
    },
    pricing: {
      monthly: 49.99,
      annual: 499.99,
      dayPass: 15.00
    },
    images: ['/images/gym1.jpg'],
    distance: 2.5
  },
  {
    id: '2',
    name: 'Yoga Serenity Studio',
    type: 'yoga',
    description: 'Peaceful yoga studio for all skill levels',
    address: '456 Oak Ave',
    city: 'Cambridge',
    state: 'MA',
    zipCode: '02138',
    phone: '555-0102',
    email: 'info@yogaserenity.com',
    website: 'https://yogaserenity.com',
    rating: 4.8,
    reviewCount: 230,
    amenities: ['Yoga Classes', 'Meditation', 'Hot Yoga', 'Changing Rooms'],
    hours: {
      monday: '6:00 AM - 9:00 PM',
      tuesday: '6:00 AM - 9:00 PM',
      wednesday: '6:00 AM - 9:00 PM',
      thursday: '6:00 AM - 9:00 PM',
      friday: '6:00 AM - 8:00 PM',
      saturday: '8:00 AM - 6:00 PM',
      sunday: '8:00 AM - 6:00 PM'
    },
    pricing: {
      monthly: 89.99,
      annual: 899.99,
      dayPass: 25.00
    },
    images: ['/images/yoga1.jpg'],
    distance: 1.2
  },
  {
    id: '3',
    name: 'CrossFit Boston',
    type: 'crossfit',
    description: 'High-intensity functional fitness training',
    address: '789 Elm St',
    city: 'Boston',
    state: 'MA',
    zipCode: '02115',
    phone: '555-0103',
    email: 'info@crossfitboston.com',
    website: 'https://crossfitboston.com',
    rating: 4.7,
    reviewCount: 180,
    amenities: ['Group Classes', 'Olympic Lifting', 'Personal Coaching', 'Open Gym'],
    hours: {
      monday: '5:00 AM - 10:00 PM',
      tuesday: '5:00 AM - 10:00 PM',
      wednesday: '5:00 AM - 10:00 PM',
      thursday: '5:00 AM - 10:00 PM',
      friday: '5:00 AM - 9:00 PM',
      saturday: '8:00 AM - 12:00 PM',
      sunday: '8:00 AM - 12:00 PM'
    },
    pricing: {
      monthly: 199.99,
      annual: 1999.99,
      dayPass: 30.00
    },
    images: ['/images/crossfit1.jpg'],
    distance: 3.8
  },
  {
    id: '4',
    name: 'Aqua Fitness Center',
    type: 'pool',
    description: 'Olympic-size pool and aquatic fitness classes',
    address: '321 Beach Rd',
    city: 'Brookline',
    state: 'MA',
    zipCode: '02445',
    phone: '555-0104',
    email: 'info@aquafitness.com',
    website: 'https://aquafitness.com',
    rating: 4.6,
    reviewCount: 95,
    amenities: ['Olympic Pool', 'Lap Swimming', 'Water Aerobics', 'Sauna'],
    hours: {
      monday: '6:00 AM - 10:00 PM',
      tuesday: '6:00 AM - 10:00 PM',
      wednesday: '6:00 AM - 10:00 PM',
      thursday: '6:00 AM - 10:00 PM',
      friday: '6:00 AM - 9:00 PM',
      saturday: '7:00 AM - 8:00 PM',
      sunday: '7:00 AM - 8:00 PM'
    },
    pricing: {
      monthly: 69.99,
      annual: 699.99,
      dayPass: 20.00
    },
    images: ['/images/pool1.jpg'],
    distance: 4.2
  },
  {
    id: '5',
    name: 'Studio Pilates',
    type: 'pilates',
    description: 'Classical and contemporary Pilates instruction',
    address: '555 Park St',
    city: 'Boston',
    state: 'MA',
    zipCode: '02116',
    phone: '555-0105',
    email: 'info@studiopilates.com',
    website: 'https://studiopilates.com',
    rating: 4.9,
    reviewCount: 275,
    amenities: ['Reformer Classes', 'Mat Pilates', 'Private Sessions', 'Small Group Classes'],
    hours: {
      monday: '7:00 AM - 8:00 PM',
      tuesday: '7:00 AM - 8:00 PM',
      wednesday: '7:00 AM - 8:00 PM',
      thursday: '7:00 AM - 8:00 PM',
      friday: '7:00 AM - 7:00 PM',
      saturday: '9:00 AM - 5:00 PM',
      sunday: '9:00 AM - 5:00 PM'
    },
    pricing: {
      monthly: 149.99,
      annual: 1499.99,
      dayPass: 35.00
    },
    images: ['/images/pilates1.jpg'],
    distance: 0.8
  }
];

export const mockFacility = mockFacilities[0];

/**
 * Filter options for testing
 */
export const mockFilterOptions = {
  types: ['gym', 'yoga', 'crossfit', 'pool', 'pilates', 'martial-arts', 'climbing', 'dance'],
  priceRanges: [
    { label: 'Under $50', min: 0, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $150', min: 100, max: 150 },
    { label: '$150+', min: 150, max: Infinity }
  ],
  ratings: [1, 2, 3, 4, 5],
  amenities: [
    'Free Weights',
    'Cardio Equipment',
    'Personal Training',
    'Group Classes',
    'Locker Rooms',
    'Sauna',
    'Pool',
    'Yoga Classes',
    'Pilates',
    'Climbing Wall'
  ]
};
