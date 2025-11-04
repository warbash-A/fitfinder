import { FitnessLocation } from '../types';

export const mockFitnessData: FitnessLocation[] = [
  {
    id: '1',
    name: 'Zen Yoga Studio',
    type: 'studio',
    activityType: ['yoga', 'meditation', 'pilates'],
    description: 'A peaceful sanctuary for mind and body wellness. Offering various yoga styles from Vinyasa to Restorative.',
    address: '123 Peaceful Lane',
    city: 'San Francisco',
    distance: 0.8,
    rating: 4.8,
    reviewCount: 234,
    priceRange: 2,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    amenities: ['Showers', 'Lockers', 'Mat rental', 'Parking', 'WiFi'],
    schedule: [
      { day: 'Monday', time: '6:00 AM', duration: 60, instructor: 'Sarah Chen', spotsAvailable: 5 },
      { day: 'Monday', time: '6:00 PM', duration: 60, instructor: 'Michael Torres', spotsAvailable: 3 }
    ]
  },
  {
    id: '2',
    name: 'Iron Temple CrossFit',
    type: 'gym',
    activityType: ['crossfit', 'weightlifting', 'hiit'],
    description: 'High-intensity functional fitness for all levels. Expert coaching and supportive community.',
    address: '456 Strong Street',
    city: 'San Francisco',
    distance: 1.2,
    rating: 4.9,
    reviewCount: 456,
    priceRange: 3,
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
    amenities: ['Showers', 'Lockers', 'Equipment rental', 'Parking', 'Nutrition coaching'],
    schedule: [
      { day: 'Monday', time: '5:30 AM', duration: 60, instructor: 'Jake Mitchell', spotsAvailable: 8 },
      { day: 'Monday', time: '7:00 PM', duration: 60, instructor: 'Emma Rodriguez', spotsAvailable: 12 }
    ]
  },
  {
    id: '3',
    name: 'Core Pilates Studio',
    type: 'studio',
    activityType: ['pilates', 'barre', 'stretching'],
    description: 'Premium Pilates reformer classes focusing on core strength and flexibility.',
    address: '789 Grace Avenue',
    city: 'San Francisco',
    distance: 2.0,
    rating: 4.7,
    reviewCount: 189,
    priceRange: 3,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800',
    amenities: ['Showers', 'Lockers', 'Equipment provided', 'Water station'],
    schedule: [
      { day: 'Tuesday', time: '7:00 AM', duration: 50, instructor: 'Olivia Blake', spotsAvailable: 4 },
      { day: 'Tuesday', time: '5:30 PM', duration: 50, instructor: 'Sophia Martinez', spotsAvailable: 2 }
    ]
  },
  {
    id: '4',
    name: 'Peak Performance Gym',
    type: 'gym',
    activityType: ['weightlifting', 'cardio', 'personal training'],
    description: '24/7 access gym with state-of-the-art equipment and personal training services.',
    address: '321 Fitness Boulevard',
    city: 'San Francisco',
    distance: 1.5,
    rating: 4.5,
    reviewCount: 678,
    priceRange: 2,
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800',
    amenities: ['24/7 Access', 'Showers', 'Lockers', 'Parking', 'Sauna', 'Pool'],
    schedule: [
      { day: 'Everyday', time: 'Open 24/7', duration: 0, instructor: 'Self-guided', spotsAvailable: 999 }
    ]
  },
  {
    id: '5',
    name: 'Outdoor Bootcamp SF',
    type: 'outdoor',
    activityType: ['bootcamp', 'hiit', 'running'],
    description: 'High-energy outdoor workouts in beautiful San Francisco parks. Rain or shine!',
    address: 'Golden Gate Park, Main Meadow',
    city: 'San Francisco',
    distance: 3.2,
    rating: 4.6,
    reviewCount: 312,
    priceRange: 1,
    image: 'https://images.unsplash.com/photo-1552196563-55cd4e45efb3?w=800',
    amenities: ['Outdoor', 'Equipment provided', 'Group classes', 'Free trial'],
    schedule: [
      { day: 'Monday', time: '6:00 AM', duration: 45, instructor: 'Carlos Johnson', spotsAvailable: 20 },
      { day: 'Wednesday', time: '6:00 AM', duration: 45, instructor: 'Lisa Anderson', spotsAvailable: 15 }
    ]
  },
  {
    id: '6',
    name: 'Spin City Cycling Studio',
    type: 'studio',
    activityType: ['cycling', 'spinning', 'cardio'],
    description: 'High-energy indoor cycling with motivating music and experienced instructors.',
    address: '555 Pedal Drive',
    city: 'San Francisco',
    distance: 1.8,
    rating: 4.8,
    reviewCount: 523,
    priceRange: 3,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    amenities: ['Showers', 'Lockers', 'Bike rental', 'Towel service', 'Water station'],
    schedule: [
      { day: 'Tuesday', time: '5:45 AM', duration: 45, instructor: 'Marcus Lee', spotsAvailable: 6 },
      { day: 'Thursday', time: '6:30 PM', duration: 45, instructor: 'Rachel Green', spotsAvailable: 10 }
    ]
  },
  {
    id: '7',
    name: 'Martial Arts Academy',
    type: 'studio',
    activityType: ['martial arts', 'boxing', 'kickboxing'],
    description: 'Traditional martial arts training with modern techniques. All skill levels welcome.',
    address: '888 Warrior Way',
    city: 'San Francisco',
    distance: 2.5,
    rating: 4.9,
    reviewCount: 401,
    priceRange: 2,
    image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800',
    amenities: ['Showers', 'Lockers', 'Equipment provided', 'Parking', 'Pro shop'],
    schedule: [
      { day: 'Monday', time: '7:00 PM', duration: 90, instructor: 'Master Kim', spotsAvailable: 8 },
      { day: 'Saturday', time: '10:00 AM', duration: 90, instructor: 'Coach Rivera', spotsAvailable: 12 }
    ]
  },
  {
    id: '8',
    name: 'Flow Dance Fitness',
    type: 'studio',
    activityType: ['dance', 'zumba', 'cardio'],
    description: 'Dance your way to fitness with fun, high-energy classes for all dance levels.',
    address: '999 Rhythm Road',
    city: 'San Francisco',
    distance: 1.0,
    rating: 4.7,
    reviewCount: 267,
    priceRange: 2,
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800',
    amenities: ['Showers', 'Lockers', 'Water station', 'Parking', 'WiFi'],
    schedule: [
      { day: 'Wednesday', time: '6:30 PM', duration: 60, instructor: 'Nina Patel', spotsAvailable: 15 },
      { day: 'Saturday', time: '11:00 AM', duration: 60, instructor: 'David Kim', spotsAvailable: 18 }
    ]
  },
  {
    id: '9',
    name: 'Virtual Fitness Hub',
    type: 'virtual',
    activityType: ['yoga', 'hiit', 'pilates', 'strength'],
    description: 'Live-streamed and on-demand fitness classes from the comfort of your home.',
    address: 'Online',
    city: 'Virtual',
    distance: 0,
    rating: 4.5,
    reviewCount: 892,
    priceRange: 1,
    image: 'https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=800',
    amenities: ['Virtual classes', 'On-demand library', '24/7 access', 'Mobile app', 'Community chat'],
    schedule: [
      { day: 'Everyday', time: 'Various times', duration: 30, instructor: 'Multiple instructors', spotsAvailable: 999 }
    ]
  },
  {
    id: '10',
    name: 'Aqua Fitness Center',
    type: 'gym',
    activityType: ['swimming', 'water aerobics', 'aqua yoga'],
    description: 'Water-based fitness programs perfect for low-impact, high-results workouts.',
    address: '444 Wave Street',
    city: 'San Francisco',
    distance: 2.8,
    rating: 4.6,
    reviewCount: 345,
    priceRange: 3,
    image: 'https://images.unsplash.com/photo-1576610616656-d3aa5d1f4534?w=800',
    amenities: ['Pool', 'Showers', 'Lockers', 'Sauna', 'Hot tub', 'Parking'],
    schedule: [
      { day: 'Monday', time: '8:00 AM', duration: 45, instructor: 'Jennifer Waters', spotsAvailable: 10 },
      { day: 'Friday', time: '5:00 PM', duration: 45, instructor: 'Tom Brooks', spotsAvailable: 7 }
    ]
  }
];

export const activityTypes = [
  'yoga',
  'crossfit',
  'pilates',
  'weightlifting',
  'cardio',
  'hiit',
  'cycling',
  'spinning',
  'boxing',
  'kickboxing',
  'martial arts',
  'dance',
  'zumba',
  'swimming',
  'bootcamp',
  'running',
  'barre',
  'stretching'
];

export const locationTypes = ['gym', 'studio', 'outdoor', 'virtual'];
