import React from 'react';
import { FitnessLocation, ViewMode } from '../types';
import FitnessCard from './FitnessCard';
import '../styles/FitnessList.css';

interface FitnessListProps {
  locations: FitnessLocation[];
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

const FitnessList: React.FC<FitnessListProps> = ({
  locations,
  viewMode,
  onViewModeChange
}) => {
  return (
    <div className="fitness-list-container">
      <div className="list-header">
        <div className="results-info">
          <h2 className="results-title">
            Found {locations.length} {locations.length === 1 ? 'Result' : 'Results'}
          </h2>
          <p className="results-subtitle">
            Fitness classes and gyms near you
          </p>
        </div>

        <div className="view-controls">
          <button
            className={`view-button ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => onViewModeChange('grid')}
            aria-label="Grid view"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <rect x="2" y="2" width="7" height="7" rx="1" />
              <rect x="11" y="2" width="7" height="7" rx="1" />
              <rect x="2" y="11" width="7" height="7" rx="1" />
              <rect x="11" y="11" width="7" height="7" rx="1" />
            </svg>
          </button>

          <button
            className={`view-button ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => onViewModeChange('list')}
            aria-label="List view"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
              <rect x="2" y="3" width="16" height="3" rx="1" />
              <rect x="2" y="9" width="16" height="3" rx="1" />
              <rect x="2" y="15" width="16" height="3" rx="1" />
            </svg>
          </button>
        </div>
      </div>

      {locations.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h3 className="empty-title">No Results Found</h3>
          <p className="empty-description">
            Try adjusting your filters or search terms to find more fitness options.
          </p>
        </div>
      ) : (
        <div className={`fitness-grid ${viewMode === 'list' ? 'list-layout' : 'grid-layout'}`}>
          {locations.map((location) => (
            <FitnessCard
              key={location.id}
              location={location}
              viewMode={viewMode}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FitnessList;
