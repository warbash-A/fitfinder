import React from 'react';
import '../styles/SearchBar.css';

interface SearchBarProps {
  searchQuery: string;
  location: string;
  onSearchChange: (query: string) => void;
  onLocationChange: (location: string) => void;
  onSearch: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  location,
  onSearchChange,
  onLocationChange,
  onSearch
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <div className="search-bar-container">
      <form className="search-bar" onSubmit={handleSubmit}>
        <div className="search-input-group">
          <div className="input-wrapper">
            <span className="input-icon">🔍</span>
            <input
              type="text"
              className="search-input"
              placeholder="Search for yoga, crossfit, pilates..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <div className="input-wrapper">
            <span className="input-icon">📍</span>
            <input
              type="text"
              className="location-input"
              placeholder="San Francisco, CA"
              value={location}
              onChange={(e) => onLocationChange(e.target.value)}
            />
          </div>

          <button type="submit" className="search-button">
            Search
          </button>
        </div>
      </form>

      <div className="quick-filters">
        <span className="quick-filter-label">Popular:</span>
        <button className="quick-filter-tag">Yoga</button>
        <button className="quick-filter-tag">CrossFit</button>
        <button className="quick-filter-tag">Pilates</button>
        <button className="quick-filter-tag">Cycling</button>
        <button className="quick-filter-tag">Boxing</button>
      </div>
    </div>
  );
};

export default SearchBar;
