export interface FitnessLocation {
  id: string;
  name: string;
  type: 'gym' | 'studio' | 'outdoor' | 'virtual';
  activityType: string[];
  description: string;
  address: string;
  city: string;
  distance: number; // in miles
  rating: number;
  reviewCount: number;
  priceRange: number; // 1-4 ($-$$$$)
  image: string;
  amenities: string[];
  schedule: ClassSchedule[];
}

export interface ClassSchedule {
  day: string;
  time: string;
  duration: number; // in minutes
  instructor: string;
  spotsAvailable: number;
}

export interface FilterOptions {
  activityType: string[];
  priceRange: [number, number];
  rating: number;
  distance: number;
  type: string[];
}

export interface SearchState {
  query: string;
  location: string;
  filters: FilterOptions;
}

export type ViewMode = 'grid' | 'list';
