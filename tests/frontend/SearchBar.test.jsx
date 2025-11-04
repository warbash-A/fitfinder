/**
 * SearchBar Component Tests
 * Tests for search functionality and user interactions
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';

// Mock SearchBar component (to be implemented)
const SearchBar = ({ onSearch, onFilterChange, placeholder = 'Search products...' }) => {
  const [query, setQuery] = React.useState('');
  const [filters, setFilters] = React.useState({
    category: '',
    minPrice: '',
    maxPrice: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(query, filters);
  };

  const handleQueryChange = (e) => {
    setQuery(e.target.value);
  };

  const handleFilterChange = (filterName, value) => {
    const newFilters = { ...filters, [filterName]: value };
    setFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  return (
    <form onSubmit={handleSubmit} data-testid="search-form">
      <input
        type="text"
        value={query}
        onChange={handleQueryChange}
        placeholder={placeholder}
        data-testid="search-input"
      />
      <button type="submit" data-testid="search-button">
        Search
      </button>
      <div data-testid="filters">
        <select
          value={filters.category}
          onChange={(e) => handleFilterChange('category', e.target.value)}
          data-testid="category-filter"
        >
          <option value="">All Categories</option>
          <option value="wearables">Wearables</option>
          <option value="equipment">Equipment</option>
          <option value="apparel">Apparel</option>
          <option value="nutrition">Nutrition</option>
        </select>
        <input
          type="number"
          value={filters.minPrice}
          onChange={(e) => handleFilterChange('minPrice', e.target.value)}
          placeholder="Min Price"
          data-testid="min-price-filter"
        />
        <input
          type="number"
          value={filters.maxPrice}
          onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
          placeholder="Max Price"
          data-testid="max-price-filter"
        />
      </div>
    </form>
  );
};

describe('SearchBar Component', () => {
  describe('Rendering', () => {
    it('should render search input', () => {
      render(<SearchBar />);

      const input = screen.getByTestId('search-input');
      expect(input).toBeInTheDocument();
      expect(input).toHaveAttribute('type', 'text');
    });

    it('should render search button', () => {
      render(<SearchBar />);

      const button = screen.getByTestId('search-button');
      expect(button).toBeInTheDocument();
      expect(button).toHaveAttribute('type', 'submit');
    });

    it('should render category filter', () => {
      render(<SearchBar />);

      const categoryFilter = screen.getByTestId('category-filter');
      expect(categoryFilter).toBeInTheDocument();
    });

    it('should render price range filters', () => {
      render(<SearchBar />);

      const minPriceFilter = screen.getByTestId('min-price-filter');
      const maxPriceFilter = screen.getByTestId('max-price-filter');

      expect(minPriceFilter).toBeInTheDocument();
      expect(maxPriceFilter).toBeInTheDocument();
    });

    it('should display custom placeholder', () => {
      const customPlaceholder = 'Find your fitness gear...';
      render(<SearchBar placeholder={customPlaceholder} />);

      const input = screen.getByPlaceholderText(customPlaceholder);
      expect(input).toBeInTheDocument();
    });
  });

  describe('User Interactions', () => {
    it('should update query on text input', async () => {
      const user = userEvent.setup();
      render(<SearchBar />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'fitness tracker');

      expect(input).toHaveValue('fitness tracker');
    });

    it('should call onSearch when form is submitted', async () => {
      const onSearch = jest.fn();
      const user = userEvent.setup();
      render(<SearchBar onSearch={onSearch} />);

      const input = screen.getByTestId('search-input');
      const button = screen.getByTestId('search-button');

      await user.type(input, 'yoga mat');
      await user.click(button);

      expect(onSearch).toHaveBeenCalledWith('yoga mat', expect.any(Object));
      expect(onSearch).toHaveBeenCalledTimes(1);
    });

    it('should call onSearch when Enter is pressed', async () => {
      const onSearch = jest.fn();
      const user = userEvent.setup();
      render(<SearchBar onSearch={onSearch} />);

      const input = screen.getByTestId('search-input');
      await user.type(input, 'dumbbells{Enter}');

      expect(onSearch).toHaveBeenCalledWith('dumbbells', expect.any(Object));
    });

    it('should update category filter', async () => {
      const onFilterChange = jest.fn();
      const user = userEvent.setup();
      render(<SearchBar onFilterChange={onFilterChange} />);

      const categoryFilter = screen.getByTestId('category-filter');
      await user.selectOptions(categoryFilter, 'equipment');

      expect(categoryFilter).toHaveValue('equipment');
      expect(onFilterChange).toHaveBeenCalledWith(
        expect.objectContaining({ category: 'equipment' })
      );
    });

    it('should update price filters', async () => {
      const onFilterChange = jest.fn();
      const user = userEvent.setup();
      render(<SearchBar onFilterChange={onFilterChange} />);

      const minPriceFilter = screen.getByTestId('min-price-filter');
      const maxPriceFilter = screen.getByTestId('max-price-filter');

      await user.type(minPriceFilter, '50');
      await user.type(maxPriceFilter, '200');

      expect(minPriceFilter).toHaveValue(50);
      expect(maxPriceFilter).toHaveValue(200);
    });

    it('should include filters when submitting search', async () => {
      const onSearch = jest.fn();
      const user = userEvent.setup();
      render(<SearchBar onSearch={onSearch} />);

      const input = screen.getByTestId('search-input');
      const categoryFilter = screen.getByTestId('category-filter');
      const minPriceFilter = screen.getByTestId('min-price-filter');
      const button = screen.getByTestId('search-button');

      await user.type(input, 'fitness');
      await user.selectOptions(categoryFilter, 'wearables');
      await user.type(minPriceFilter, '100');
      await user.click(button);

      expect(onSearch).toHaveBeenCalledWith('fitness', {
        category: 'wearables',
        minPrice: '100',
        maxPrice: '',
      });
    });
  });

  describe('Edge Cases', () => {
    it('should handle empty search submission', async () => {
      const onSearch = jest.fn();
      const user = userEvent.setup();
      render(<SearchBar onSearch={onSearch} />);

      const button = screen.getByTestId('search-button');
      await user.click(button);

      expect(onSearch).toHaveBeenCalledWith('', expect.any(Object));
    });

    it('should handle missing callbacks', async () => {
      const user = userEvent.setup();
      render(<SearchBar />);

      const input = screen.getByTestId('search-input');
      const button = screen.getByTestId('search-button');

      expect(async () => {
        await user.type(input, 'test');
        await user.click(button);
      }).not.toThrow();
    });

    it('should handle rapid input changes', async () => {
      const user = userEvent.setup();
      render(<SearchBar />);

      const input = screen.getByTestId('search-input');

      await user.type(input, 'a');
      await user.type(input, 'b');
      await user.type(input, 'c');

      expect(input).toHaveValue('abc');
    });

    it('should handle special characters in search query', async () => {
      const onSearch = jest.fn();
      const user = userEvent.setup();
      render(<SearchBar onSearch={onSearch} />);

      const input = screen.getByTestId('search-input');
      const button = screen.getByTestId('search-button');

      await user.type(input, 'fitness & wellness!');
      await user.click(button);

      expect(onSearch).toHaveBeenCalledWith('fitness & wellness!', expect.any(Object));
    });
  });

  describe('Accessibility', () => {
    it('should have accessible form structure', () => {
      render(<SearchBar />);

      const form = screen.getByTestId('search-form');
      expect(form).toBeInTheDocument();
    });

    it('should support keyboard navigation', async () => {
      const user = userEvent.setup();
      render(<SearchBar />);

      const input = screen.getByTestId('search-input');

      // Tab to input and type
      await user.tab();
      expect(input).toHaveFocus();

      await user.keyboard('test query');
      expect(input).toHaveValue('test query');
    });
  });
});
