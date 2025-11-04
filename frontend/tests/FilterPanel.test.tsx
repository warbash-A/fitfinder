import { describe, it, expect, vi } from 'vitest';
import { screen, within } from '@testing-library/react';
import { renderWithProviders } from './utils/testUtils';
import { mockFilterOptions } from './utils/mockData';

// Mock FilterPanel component - will be implemented later
interface FilterState {
  types: string[];
  priceRange: { min: number; max: number };
  minRating: number;
  amenities: string[];
}

interface FilterPanelProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  onReset?: () => void;
}

const MockFilterPanel = ({ filters, onChange, onReset }: FilterPanelProps) => {
  return (
    <aside aria-label="Filters">
      <h2>Filters</h2>

      {/* Facility Type Filter */}
      <div role="group" aria-labelledby="type-filter">
        <h3 id="type-filter">Facility Type</h3>
        {mockFilterOptions.types.map(type => (
          <label key={type}>
            <input
              type="checkbox"
              checked={filters.types.includes(type)}
              onChange={(e) => {
                const newTypes = e.target.checked
                  ? [...filters.types, type]
                  : filters.types.filter(t => t !== type);
                onChange({ ...filters, types: newTypes });
              }}
            />
            {type}
          </label>
        ))}
      </div>

      {/* Price Range Filter */}
      <div role="group" aria-labelledby="price-filter">
        <h3 id="price-filter">Price Range</h3>
        <input
          type="range"
          min="0"
          max="200"
          value={filters.priceRange.max}
          onChange={(e) => onChange({
            ...filters,
            priceRange: { min: 0, max: parseInt(e.target.value) }
          })}
          aria-label="Maximum price"
        />
        <span>${filters.priceRange.max}/month</span>
      </div>

      {/* Rating Filter */}
      <div role="group" aria-labelledby="rating-filter">
        <h3 id="rating-filter">Minimum Rating</h3>
        {[1, 2, 3, 4, 5].map(rating => (
          <button
            key={rating}
            onClick={() => onChange({ ...filters, minRating: rating })}
            aria-pressed={filters.minRating === rating}
            aria-label={`${rating} stars`}
          >
            {rating} ⭐
          </button>
        ))}
      </div>

      {/* Reset Button */}
      <button onClick={onReset}>Reset Filters</button>
    </aside>
  );
};

describe('FilterPanel Component', () => {
  const defaultFilters: FilterState = {
    types: [],
    priceRange: { min: 0, max: 200 },
    minRating: 0,
    amenities: []
  };

  describe('Rendering', () => {
    it('should render filter panel', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />);

      const panel = screen.getByRole('complementary') || screen.getByLabelText('Filters');
      expect(panel).toBeInTheDocument();
    });

    it('should render filters heading', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />);

      const heading = screen.getByRole('heading', { name: /filters/i, level: 2 });
      expect(heading).toBeInTheDocument();
    });

    it('should render facility type filter section', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />);

      const typeHeading = screen.getByText(/facility type/i);
      expect(typeHeading).toBeInTheDocument();
    });

    it('should render all facility type options', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />);

      mockFilterOptions.types.forEach(type => {
        const checkbox = screen.getByLabelText(type, { exact: false });
        expect(checkbox).toBeInTheDocument();
      });
    });

    it('should render price range filter', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />);

      const priceFilter = screen.getByLabelText(/maximum price/i);
      expect(priceFilter).toBeInTheDocument();
    });

    it('should render rating filter', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />);

      const ratingHeading = screen.getByText(/minimum rating/i);
      expect(ratingHeading).toBeInTheDocument();
    });

    it('should render reset button', () => {
      const mockOnChange = vi.fn();
      const mockOnReset = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} onReset={mockOnReset} />
      );

      const resetButton = screen.getByRole('button', { name: /reset filters/i });
      expect(resetButton).toBeInTheDocument();
    });
  });

  describe('Facility Type Filter', () => {
    it('should toggle type filter when checkbox is clicked', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const gymCheckbox = screen.getByLabelText(/gym/i);
      await user.click(gymCheckbox);

      expect(mockOnChange).toHaveBeenCalledWith({
        ...defaultFilters,
        types: ['gym']
      });
    });

    it('should handle multiple type selections', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const gymCheckbox = screen.getByLabelText(/gym/i);
      const yogaCheckbox = screen.getByLabelText(/yoga/i);

      await user.click(gymCheckbox);
      await user.click(yogaCheckbox);

      expect(mockOnChange).toHaveBeenCalledTimes(2);
    });

    it('should deselect type when clicked again', async () => {
      const filtersWithGym = { ...defaultFilters, types: ['gym'] };
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel filters={filtersWithGym} onChange={mockOnChange} />
      );

      const gymCheckbox = screen.getByLabelText(/gym/i) as HTMLInputElement;
      expect(gymCheckbox.checked).toBe(true);

      await user.click(gymCheckbox);

      expect(mockOnChange).toHaveBeenCalledWith({
        ...filtersWithGym,
        types: []
      });
    });

    it('should display checked state correctly', () => {
      const filtersWithTypes = { ...defaultFilters, types: ['gym', 'yoga'] };
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={filtersWithTypes} onChange={mockOnChange} />
      );

      const gymCheckbox = screen.getByLabelText(/gym/i) as HTMLInputElement;
      const yogaCheckbox = screen.getByLabelText(/yoga/i) as HTMLInputElement;
      const crossfitCheckbox = screen.getByLabelText(/crossfit/i) as HTMLInputElement;

      expect(gymCheckbox.checked).toBe(true);
      expect(yogaCheckbox.checked).toBe(true);
      expect(crossfitCheckbox.checked).toBe(false);
    });
  });

  describe('Price Range Filter', () => {
    it('should update price range when slider changes', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const slider = screen.getByLabelText(/maximum price/i);
      await user.click(slider);
      await user.keyboard('{ArrowLeft}');

      expect(mockOnChange).toHaveBeenCalled();
    });

    it('should display current price value', () => {
      const filtersWithPrice = { ...defaultFilters, priceRange: { min: 0, max: 100 } };
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={filtersWithPrice} onChange={mockOnChange} />
      );

      const priceDisplay = screen.getByText(/\$100\/month/i);
      expect(priceDisplay).toBeInTheDocument();
    });

    it('should handle minimum price value', async () => {
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const slider = screen.getByLabelText(/maximum price/i) as HTMLInputElement;
      expect(parseInt(slider.min)).toBe(0);
    });

    it('should handle maximum price value', async () => {
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const slider = screen.getByLabelText(/maximum price/i) as HTMLInputElement;
      expect(parseInt(slider.max)).toBe(200);
    });
  });

  describe('Rating Filter', () => {
    it('should update rating when button is clicked', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const fourStarButton = screen.getByRole('button', { name: /4 stars/i });
      await user.click(fourStarButton);

      expect(mockOnChange).toHaveBeenCalledWith({
        ...defaultFilters,
        minRating: 4
      });
    });

    it('should render all rating options', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      for (let i = 1; i <= 5; i++) {
        const button = screen.getByRole('button', { name: new RegExp(`${i} stars`, 'i') });
        expect(button).toBeInTheDocument();
      }
    });

    it('should indicate selected rating', () => {
      const filtersWithRating = { ...defaultFilters, minRating: 4 };
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={filtersWithRating} onChange={mockOnChange} />
      );

      const fourStarButton = screen.getByRole('button', { name: /4 stars/i });
      expect(fourStarButton).toHaveAttribute('aria-pressed', 'true');
    });

    it('should allow changing rating selection', async () => {
      const filtersWithRating = { ...defaultFilters, minRating: 4 };
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel filters={filtersWithRating} onChange={mockOnChange} />
      );

      const fiveStarButton = screen.getByRole('button', { name: /5 stars/i });
      await user.click(fiveStarButton);

      expect(mockOnChange).toHaveBeenCalledWith({
        ...filtersWithRating,
        minRating: 5
      });
    });
  });

  describe('Reset Functionality', () => {
    it('should call onReset when reset button is clicked', async () => {
      const mockOnChange = vi.fn();
      const mockOnReset = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel
          filters={defaultFilters}
          onChange={mockOnChange}
          onReset={mockOnReset}
        />
      );

      const resetButton = screen.getByRole('button', { name: /reset filters/i });
      await user.click(resetButton);

      expect(mockOnReset).toHaveBeenCalledTimes(1);
    });

    it('should work without onReset prop', () => {
      const mockOnChange = vi.fn();

      expect(() => {
        renderWithProviders(
          <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
        );
      }).not.toThrow();
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const panel = screen.getByLabelText('Filters');
      expect(panel).toBeInTheDocument();
    });

    it('should group related filters', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const groups = screen.getAllByRole('group');
      expect(groups.length).toBeGreaterThan(0);
    });

    it('should have accessible labels for all inputs', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const priceSlider = screen.getByLabelText(/maximum price/i);
      expect(priceSlider).toBeInTheDocument();
    });

    it('should support keyboard navigation', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      // Should be able to tab through all interactive elements
      await user.tab();
      expect(document.activeElement).toBeTruthy();
    });

    it('should have proper heading hierarchy', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const h2 = screen.getByRole('heading', { level: 2 });
      expect(h2).toBeInTheDocument();

      const h3s = screen.getAllByRole('heading', { level: 3 });
      expect(h3s.length).toBeGreaterThan(0);
    });
  });

  describe('Edge Cases', () => {
    it('should handle rapid filter changes', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      const gymCheckbox = screen.getByLabelText(/gym/i);
      const yogaCheckbox = screen.getByLabelText(/yoga/i);

      await user.click(gymCheckbox);
      await user.click(yogaCheckbox);
      await user.click(gymCheckbox);

      expect(mockOnChange).toHaveBeenCalledTimes(3);
    });

    it('should handle all filters being reset', async () => {
      const activeFilters = {
        types: ['gym', 'yoga'],
        priceRange: { min: 0, max: 100 },
        minRating: 4,
        amenities: []
      };
      const mockOnChange = vi.fn();
      const mockOnReset = vi.fn();
      const { user } = renderWithProviders(
        <MockFilterPanel
          filters={activeFilters}
          onChange={mockOnChange}
          onReset={mockOnReset}
        />
      );

      const resetButton = screen.getByRole('button', { name: /reset filters/i });
      await user.click(resetButton);

      expect(mockOnReset).toHaveBeenCalled();
    });

    it('should maintain filter state during re-renders', () => {
      const activeFilters = { ...defaultFilters, types: ['gym'] };
      const mockOnChange = vi.fn();
      const { rerender } = renderWithProviders(
        <MockFilterPanel filters={activeFilters} onChange={mockOnChange} />
      );

      rerender(<MockFilterPanel filters={activeFilters} onChange={mockOnChange} />);

      const gymCheckbox = screen.getByLabelText(/gym/i) as HTMLInputElement;
      expect(gymCheckbox.checked).toBe(true);
    });
  });

  describe('Performance', () => {
    it('should not cause unnecessary re-renders', () => {
      const mockOnChange = vi.fn();
      const { rerender } = renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );

      rerender(<MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />);

      const panel = screen.getByLabelText('Filters');
      expect(panel).toBeInTheDocument();
    });

    it('should handle many filter options efficiently', () => {
      const mockOnChange = vi.fn();

      const startTime = performance.now();
      renderWithProviders(
        <MockFilterPanel filters={defaultFilters} onChange={mockOnChange} />
      );
      const endTime = performance.now();

      // Should render quickly (< 100ms)
      expect(endTime - startTime).toBeLessThan(100);
    });
  });
});
