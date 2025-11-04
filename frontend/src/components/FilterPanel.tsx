import React from 'react';
import { FilterOptions } from '../types';
import { activityTypes, locationTypes } from '../data/mockData';
import '../styles/FilterPanel.css';

interface FilterPanelProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  onReset: () => void;
}

const FilterPanel: React.FC<FilterPanelProps> = ({ filters, onFilterChange, onReset }) => {
  const handleActivityToggle = (activity: string) => {
    const newActivities = filters.activityType.includes(activity)
      ? filters.activityType.filter((a) => a !== activity)
      : [...filters.activityType, activity];

    onFilterChange({ ...filters, activityType: newActivities });
  };

  const handleTypeToggle = (type: string) => {
    const newTypes = filters.type.includes(type)
      ? filters.type.filter((t) => t !== type)
      : [...filters.type, type];

    onFilterChange({ ...filters, type: newTypes });
  };

  const handlePriceChange = (min: number, max: number) => {
    onFilterChange({ ...filters, priceRange: [min, max] });
  };

  const handleRatingChange = (rating: number) => {
    onFilterChange({ ...filters, rating });
  };

  const handleDistanceChange = (distance: number) => {
    onFilterChange({ ...filters, distance });
  };

  return (
    <div className="filter-panel">
      <div className="filter-header">
        <h3 className="filter-title">Filters</h3>
        <button className="filter-reset" onClick={onReset}>
          Reset All
        </button>
      </div>

      <div className="filter-section">
        <h4 className="filter-section-title">Location Type</h4>
        <div className="filter-options">
          {locationTypes.map((type) => (
            <label key={type} className="filter-checkbox">
              <input
                type="checkbox"
                checked={filters.type.includes(type)}
                onChange={() => handleTypeToggle(type)}
              />
              <span className="checkbox-label">{type}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-section-title">Price Range</h4>
        <div className="price-range">
          <div className="price-buttons">
            {[1, 2, 3, 4].map((price) => (
              <button
                key={price}
                className={`price-button ${
                  price >= filters.priceRange[0] && price <= filters.priceRange[1]
                    ? 'active'
                    : ''
                }`}
                onClick={() => handlePriceChange(1, price)}
              >
                {'$'.repeat(price)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-section-title">Minimum Rating</h4>
        <div className="rating-filter">
          <input
            type="range"
            min="0"
            max="5"
            step="0.5"
            value={filters.rating}
            onChange={(e) => handleRatingChange(parseFloat(e.target.value))}
            className="rating-slider"
          />
          <div className="rating-display">
            <span className="rating-value">{filters.rating.toFixed(1)}</span>
            <span className="rating-stars">{'⭐'.repeat(Math.floor(filters.rating))}</span>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-section-title">Distance (miles)</h4>
        <div className="distance-filter">
          <input
            type="range"
            min="0"
            max="10"
            step="0.5"
            value={filters.distance}
            onChange={(e) => handleDistanceChange(parseFloat(e.target.value))}
            className="distance-slider"
          />
          <div className="distance-display">
            <span className="distance-value">
              {filters.distance === 10 ? '10+' : filters.distance} mi
            </span>
          </div>
        </div>
      </div>

      <div className="filter-section">
        <h4 className="filter-section-title">Activity Type</h4>
        <div className="filter-options activity-filters">
          {activityTypes.map((activity) => (
            <label key={activity} className="filter-checkbox">
              <input
                type="checkbox"
                checked={filters.activityType.includes(activity)}
                onChange={() => handleActivityToggle(activity)}
              />
              <span className="checkbox-label">{activity}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;
