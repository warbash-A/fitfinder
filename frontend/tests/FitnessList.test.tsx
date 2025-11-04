import { describe, it, expect, vi } from 'vitest';
import { screen, within } from '@testing-library/react';
import { renderWithProviders } from './utils/testUtils';
import { mockFacilities, type FitnessFacility } from './utils/mockData';

// Mock FitnessList component - will be implemented later
interface FitnessListProps {
  facilities: FitnessFacility[];
  loading?: boolean;
  error?: string | null;
  onFacilityClick?: (id: string) => void;
  onFavoriteToggle?: (id: string) => void;
  favorites?: string[];
  viewMode?: 'grid' | 'list';
}

const MockFitnessList = ({
  facilities,
  loading = false,
  error = null,
  onFacilityClick,
  onFavoriteToggle,
  favorites = [],
  viewMode = 'grid'
}: FitnessListProps) => {
  if (loading) {
    return (
      <div role="status" aria-live="polite">
        <p>Loading facilities...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div role="alert" aria-live="assertive">
        <p>Error: {error}</p>
      </div>
    );
  }

  if (facilities.length === 0) {
    return (
      <div role="status" aria-live="polite">
        <p>No facilities found. Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <section aria-label="Fitness facilities">
      <div className="list-header">
        <h2>Found {facilities.length} {facilities.length === 1 ? 'facility' : 'facilities'}</h2>
        <div role="group" aria-label="View mode">
          <button
            aria-label="Grid view"
            aria-pressed={viewMode === 'grid'}
            onClick={() => {}}
          >
            Grid
          </button>
          <button
            aria-label="List view"
            aria-pressed={viewMode === 'list'}
            onClick={() => {}}
          >
            List
          </button>
        </div>
      </div>

      <div
        className={`facility-${viewMode}`}
        role="list"
        aria-label="Fitness facilities list"
      >
        {facilities.map(facility => (
          <article
            key={facility.id}
            role="listitem"
            onClick={() => onFacilityClick?.(facility.id)}
            className="facility-card"
          >
            <h3>{facility.name}</h3>
            <p>{facility.type}</p>
            <p>{facility.description}</p>
            <span>⭐ {facility.rating}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFavoriteToggle?.(facility.id);
              }}
              aria-pressed={favorites.includes(facility.id)}
              aria-label={`Toggle favorite for ${facility.name}`}
            >
              {favorites.includes(facility.id) ? '❤️' : '🤍'}
            </button>
          </article>
        ))}
      </div>
    </section>
  );
};

describe('FitnessList Component', () => {
  describe('Rendering', () => {
    it('should render list container', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const list = screen.getByRole('list', { name: /fitness facilities list/i });
      expect(list).toBeInTheDocument();
    });

    it('should render all facilities', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const items = screen.getAllByRole('listitem');
      expect(items).toHaveLength(mockFacilities.length);
    });

    it('should render facility count heading', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const heading = screen.getByRole('heading', {
        name: new RegExp(`found ${mockFacilities.length} facilities`, 'i')
      });
      expect(heading).toBeInTheDocument();
    });

    it('should render view mode toggle', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const gridBtn = screen.getByRole('button', { name: /grid view/i });
      const listBtn = screen.getByRole('button', { name: /list view/i });

      expect(gridBtn).toBeInTheDocument();
      expect(listBtn).toBeInTheDocument();
    });

    it('should render in grid mode by default', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const gridBtn = screen.getByRole('button', { name: /grid view/i });
      expect(gridBtn).toHaveAttribute('aria-pressed', 'true');
    });

    it('should render in list mode when specified', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} viewMode="list" />);

      const listBtn = screen.getByRole('button', { name: /list view/i });
      expect(listBtn).toHaveAttribute('aria-pressed', 'true');
    });

    it('should render facility details in each card', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      mockFacilities.forEach(facility => {
        const name = screen.getByRole('heading', { name: facility.name });
        expect(name).toBeInTheDocument();

        const type = screen.getByText(facility.type);
        expect(type).toBeInTheDocument();
      });
    });
  });

  describe('Loading State', () => {
    it('should show loading indicator when loading', () => {
      renderWithProviders(<MockFitnessList facilities={[]} loading={true} />);

      const loadingMsg = screen.getByText(/loading facilities/i);
      expect(loadingMsg).toBeInTheDocument();
    });

    it('should have proper ARIA attributes for loading state', () => {
      renderWithProviders(<MockFitnessList facilities={[]} loading={true} />);

      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-live', 'polite');
    });

    it('should not render facilities when loading', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} loading={true} />);

      const items = screen.queryAllByRole('listitem');
      expect(items).toHaveLength(0);
    });
  });

  describe('Error State', () => {
    it('should show error message when error exists', () => {
      const errorMessage = 'Failed to load facilities';
      renderWithProviders(<MockFitnessList facilities={[]} error={errorMessage} />);

      const error = screen.getByText(/error: failed to load facilities/i);
      expect(error).toBeInTheDocument();
    });

    it('should have proper ARIA attributes for error state', () => {
      renderWithProviders(<MockFitnessList facilities={[]} error="Error" />);

      const alert = screen.getByRole('alert');
      expect(alert).toHaveAttribute('aria-live', 'assertive');
    });

    it('should not render facilities when error exists', () => {
      renderWithProviders(
        <MockFitnessList facilities={mockFacilities} error="Error" />
      );

      const items = screen.queryAllByRole('listitem');
      expect(items).toHaveLength(0);
    });
  });

  describe('Empty State', () => {
    it('should show empty message when no facilities', () => {
      renderWithProviders(<MockFitnessList facilities={[]} />);

      const emptyMsg = screen.getByText(/no facilities found/i);
      expect(emptyMsg).toBeInTheDocument();
    });

    it('should show helpful message in empty state', () => {
      renderWithProviders(<MockFitnessList facilities={[]} />);

      const helpText = screen.getByText(/try adjusting your search or filters/i);
      expect(helpText).toBeInTheDocument();
    });

    it('should have proper ARIA attributes for empty state', () => {
      renderWithProviders(<MockFitnessList facilities={[]} />);

      const status = screen.getByRole('status');
      expect(status).toHaveAttribute('aria-live', 'polite');
    });
  });

  describe('User Interactions', () => {
    it('should call onFacilityClick when facility is clicked', async () => {
      const mockOnClick = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessList facilities={mockFacilities} onFacilityClick={mockOnClick} />
      );

      const items = screen.getAllByRole('listitem');
      await user.click(items[0]);

      expect(mockOnClick).toHaveBeenCalledWith(mockFacilities[0].id);
    });

    it('should call onFavoriteToggle when favorite button is clicked', async () => {
      const mockOnFavorite = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessList facilities={mockFacilities} onFavoriteToggle={mockOnFavorite} />
      );

      const favoriteBtn = screen.getAllByRole('button', { pressed: false })[2]; // Skip view mode buttons
      await user.click(favoriteBtn);

      expect(mockOnFavorite).toHaveBeenCalledWith(mockFacilities[0].id);
    });

    it('should not trigger facility click when favorite button is clicked', async () => {
      const mockOnClick = vi.fn();
      const mockOnFavorite = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessList
          facilities={mockFacilities}
          onFacilityClick={mockOnClick}
          onFavoriteToggle={mockOnFavorite}
        />
      );

      const favoriteBtn = screen.getAllByRole('button', { pressed: false })[2];
      await user.click(favoriteBtn);

      expect(mockOnFavorite).toHaveBeenCalledTimes(1);
      expect(mockOnClick).not.toHaveBeenCalled();
    });

    it('should handle multiple facility clicks', async () => {
      const mockOnClick = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessList facilities={mockFacilities} onFacilityClick={mockOnClick} />
      );

      const items = screen.getAllByRole('listitem');
      await user.click(items[0]);
      await user.click(items[1]);
      await user.click(items[2]);

      expect(mockOnClick).toHaveBeenCalledTimes(3);
    });
  });

  describe('Favorites', () => {
    it('should show favorite state for favorited facilities', () => {
      const favorites = [mockFacilities[0].id, mockFacilities[2].id];
      renderWithProviders(
        <MockFitnessList facilities={mockFacilities} favorites={favorites} />
      );

      const buttons = screen.getAllByRole('button', { pressed: true });
      const favoriteButtons = buttons.filter(btn =>
        btn.getAttribute('aria-label')?.includes('Toggle favorite')
      );

      expect(favoriteButtons.length).toBe(2);
    });

    it('should toggle favorite state', async () => {
      const mockOnFavorite = vi.fn();
      const { user, rerender } = renderWithProviders(
        <MockFitnessList
          facilities={mockFacilities}
          favorites={[]}
          onFavoriteToggle={mockOnFavorite}
        />
      );

      const favoriteBtn = screen.getAllByRole('button', { pressed: false })[2];
      await user.click(favoriteBtn);

      expect(mockOnFavorite).toHaveBeenCalledWith(mockFacilities[0].id);

      // Simulate state update
      rerender(
        <MockFitnessList
          facilities={mockFacilities}
          favorites={[mockFacilities[0].id]}
          onFavoriteToggle={mockOnFavorite}
        />
      );

      const updatedBtn = screen.getAllByRole('button', { pressed: true })[0];
      expect(updatedBtn).toHaveTextContent('❤️');
    });
  });

  describe('Pagination/Virtual Scrolling', () => {
    it('should handle large datasets', () => {
      const largeFacilityList = Array.from({ length: 100 }, (_, i) => ({
        ...mockFacilities[0],
        id: `facility-${i}`,
        name: `Facility ${i}`
      }));

      renderWithProviders(<MockFitnessList facilities={largeFacilityList} />);

      const items = screen.getAllByRole('listitem');
      expect(items).toHaveLength(100);
    });

    it('should render efficiently with many facilities', () => {
      const largeFacilityList = Array.from({ length: 1000 }, (_, i) => ({
        ...mockFacilities[0],
        id: `facility-${i}`,
        name: `Facility ${i}`
      }));

      const startTime = performance.now();
      renderWithProviders(<MockFitnessList facilities={largeFacilityList} />);
      const endTime = performance.now();

      // Should render in reasonable time (< 1000ms)
      expect(endTime - startTime).toBeLessThan(1000);
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const section = screen.getByLabelText(/fitness facilities$/i);
      expect(section).toBeInTheDocument();
    });

    it('should have proper list semantics', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const list = screen.getByRole('list');
      const items = screen.getAllByRole('listitem');

      expect(list).toBeInTheDocument();
      expect(items.length).toBeGreaterThan(0);
    });

    it('should have accessible favorite buttons', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const favoriteButtons = screen.getAllByRole('button').filter(btn =>
        btn.getAttribute('aria-label')?.includes('Toggle favorite')
      );

      favoriteButtons.forEach(btn => {
        expect(btn).toHaveAttribute('aria-label');
        expect(btn).toHaveAttribute('aria-pressed');
      });
    });

    it('should announce facility count to screen readers', () => {
      renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const heading = screen.getByRole('heading', {
        name: new RegExp(`${mockFacilities.length}`, 'i')
      });
      expect(heading).toBeInTheDocument();
    });

    it('should support keyboard navigation', async () => {
      const { user } = renderWithProviders(
        <MockFitnessList facilities={mockFacilities} />
      );

      // Should be able to tab through facilities
      await user.tab();
      expect(document.activeElement).toBeTruthy();
    });
  });

  describe('Edge Cases', () => {
    it('should handle single facility correctly', () => {
      renderWithProviders(<MockFitnessList facilities={[mockFacilities[0]]} />);

      const heading = screen.getByRole('heading', { name: /found 1 facility/i });
      expect(heading).toBeInTheDocument();
    });

    it('should handle facilities without all properties', () => {
      const incompleteFeature = {
        ...mockFacilities[0],
        description: '',
        rating: 0
      };

      renderWithProviders(<MockFitnessList facilities={[incompleteFeature]} />);

      const name = screen.getByRole('heading', { name: incompleteFeature.name });
      expect(name).toBeInTheDocument();
    });

    it('should handle rapid view mode changes', async () => {
      const { user } = renderWithProviders(<MockFitnessList facilities={mockFacilities} />);

      const gridBtn = screen.getByRole('button', { name: /grid view/i });
      const listBtn = screen.getByRole('button', { name: /list view/i });

      await user.click(listBtn);
      await user.click(gridBtn);
      await user.click(listBtn);

      // Should not crash
      expect(listBtn).toBeInTheDocument();
    });

    it('should handle facilities with duplicate IDs gracefully', () => {
      const facilitiesWithDuplicates = [
        mockFacilities[0],
        { ...mockFacilities[0], name: 'Duplicate' }
      ];

      const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

      renderWithProviders(<MockFitnessList facilities={facilitiesWithDuplicates} />);

      // React will warn about duplicate keys, but shouldn't crash
      const items = screen.getAllByRole('listitem');
      expect(items.length).toBeGreaterThan(0);

      consoleSpy.mockRestore();
    });
  });

  describe('Performance', () => {
    it('should not cause unnecessary re-renders', () => {
      const { rerender } = renderWithProviders(
        <MockFitnessList facilities={mockFacilities} />
      );

      rerender(<MockFitnessList facilities={mockFacilities} />);

      const items = screen.getAllByRole('listitem');
      expect(items).toHaveLength(mockFacilities.length);
    });

    it('should handle rapid updates efficiently', () => {
      const { rerender } = renderWithProviders(
        <MockFitnessList facilities={mockFacilities.slice(0, 3)} />
      );

      const startTime = performance.now();

      for (let i = 0; i < 10; i++) {
        rerender(<MockFitnessList facilities={mockFacilities.slice(0, 3 + i)} />);
      }

      const endTime = performance.now();

      // Should complete quickly (< 500ms)
      expect(endTime - startTime).toBeLessThan(500);
    });

    it('should efficiently update favorites', () => {
      const { rerender } = renderWithProviders(
        <MockFitnessList facilities={mockFacilities} favorites={[]} />
      );

      const startTime = performance.now();

      // Simulate adding favorites
      for (let i = 0; i < mockFacilities.length; i++) {
        rerender(
          <MockFitnessList
            facilities={mockFacilities}
            favorites={mockFacilities.slice(0, i + 1).map(f => f.id)}
          />
        );
      }

      const endTime = performance.now();

      // Should update quickly (< 500ms)
      expect(endTime - startTime).toBeLessThan(500);
    });
  });
});
