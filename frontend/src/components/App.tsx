import React, { useState, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import SearchBar from './SearchBar';
import FilterPanel from './FilterPanel';
import FitnessList from './FitnessList';
import { FitnessLocation, FilterOptions, ViewMode } from '../types';
import { mockFitnessData } from '../data/mockData';
import '../styles/App.css';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [location, setLocation] = useState('San Francisco, CA');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [filteredLocations, setFilteredLocations] = useState<FitnessLocation[]>(mockFitnessData);
  const [showFilters, setShowFilters] = useState(true);

  const [filters, setFilters] = useState<FilterOptions>({
    activityType: [],
    priceRange: [1, 4],
    rating: 0,
    distance: 10,
    type: []
  });

  // Real-time filtering effect
  useEffect(() => {
    filterLocations();
  }, [searchQuery, filters]);

  const filterLocations = () => {
    let filtered = mockFitnessData;

    // Search query filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (loc) =>
          loc.name.toLowerCase().includes(query) ||
          loc.description.toLowerCase().includes(query) ||
          loc.activityType.some((activity) => activity.toLowerCase().includes(query))
      );
    }

    // Activity type filter
    if (filters.activityType.length > 0) {
      filtered = filtered.filter((loc) =>
        loc.activityType.some((activity) => filters.activityType.includes(activity))
      );
    }

    // Location type filter
    if (filters.type.length > 0) {
      filtered = filtered.filter((loc) => filters.type.includes(loc.type));
    }

    // Price range filter
    filtered = filtered.filter(
      (loc) =>
        loc.priceRange >= filters.priceRange[0] &&
        loc.priceRange <= filters.priceRange[1]
    );

    // Rating filter
    if (filters.rating > 0) {
      filtered = filtered.filter((loc) => loc.rating >= filters.rating);
    }

    // Distance filter
    if (filters.distance < 10) {
      filtered = filtered.filter((loc) => loc.distance <= filters.distance);
    }

    setFilteredLocations(filtered);
  };

  const handleSearch = () => {
    filterLocations();
  };

  const handleResetFilters = () => {
    setFilters({
      activityType: [],
      priceRange: [1, 4],
      rating: 0,
      distance: 10,
      type: []
    });
    setSearchQuery('');
  };

  return (
    <div className="app">
      <Header />

      <main className="main-content">
        <div className="search-section">
          <div className="search-hero">
            <h2 className="hero-title">Find Your Perfect Workout</h2>
            <p className="hero-subtitle">
              Discover gyms, studios, and fitness classes tailored to your goals
            </p>
          </div>

          <SearchBar
            searchQuery={searchQuery}
            location={location}
            onSearchChange={setSearchQuery}
            onLocationChange={setLocation}
            onSearch={handleSearch}
          />
        </div>

        <div className="content-container">
          <aside className={`sidebar ${showFilters ? 'visible' : 'hidden'}`}>
            <button
              className="filter-toggle"
              onClick={() => setShowFilters(!showFilters)}
            >
              {showFilters ? '← Hide Filters' : '→ Show Filters'}
            </button>

            {showFilters && (
              <FilterPanel
                filters={filters}
                onFilterChange={setFilters}
                onReset={handleResetFilters}
              />
            )}
          </aside>

          <div className="main-results">
            <FitnessList
              locations={filteredLocations}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
            />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
