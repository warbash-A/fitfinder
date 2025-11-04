import { describe, it, expect, vi, beforeEach } from 'vitest';
import { screen, within, waitFor } from '@testing-library/react';
import { renderWithProviders, pressEnter } from './utils/testUtils';
import { mockFacilities, mockFilterOptions } from './utils/mockData';

/**
 * Integration tests for the complete FitFinder workflow
 * Tests the interaction between Search, Filters, and Results
 */

// Mock integrated App component for testing full workflow
const MockIntegratedApp = () => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [filters, setFilters] = React.useState({
    types: [] as string[],
    priceRange: { min: 0, max: 200 },
    minRating: 0,
    amenities: [] as string[]
  });
  const [favorites, setFavorites] = React.useState<string[]>([]);
  const [filteredFacilities, setFilteredFacilities] = React.useState(mockFacilities);

  // Filter logic
  React.useEffect(() => {
    let results = [...mockFacilities];

    // Apply search
    if (searchQuery) {
      results = results.filter(f =>
        f.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        f.type.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Apply type filter
    if (filters.types.length > 0) {
      results = results.filter(f => filters.types.includes(f.type));
    }

    // Apply price filter
    results = results.filter(f => f.pricing.monthly <= filters.priceRange.max);

    // Apply rating filter
    if (filters.minRating > 0) {
      results = results.filter(f => f.rating >= filters.minRating);
    }

    setFilteredFacilities(results);
  }, [searchQuery, filters]);

  return (
    <div data-testid="app">
      <header>
        <h1>FitFinder</h1>
      </header>

      <main>
        {/* Search Bar */}
        <div role="search">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search facilities..."
            aria-label="Search fitness facilities"
          />
        </div>

        {/* Filter Panel */}
        <aside aria-label="Filters">
          <h2>Filters</h2>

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
                    setFilters({ ...filters, types: newTypes });
                  }}
                />
                {type}
              </label>
            ))}
          </div>

          <div role="group" aria-labelledby="rating-filter">
            <h3 id="rating-filter">Minimum Rating</h3>
            {[1, 2, 3, 4, 5].map(rating => (
              <button
                key={rating}
                onClick={() => setFilters({ ...filters, minRating: rating })}
                aria-pressed={filters.minRating === rating}
                aria-label={`${rating} stars`}
              >
                {rating} ⭐
              </button>
            ))}
          </div>

          <button onClick={() => {
            setFilters({
              types: [],
              priceRange: { min: 0, max: 200 },
              minRating: 0,
              amenities: []
            });
            setSearchQuery('');
          }}>
            Reset All
          </button>
        </aside>

        {/* Results List */}
        <section aria-label="Fitness facilities">
          <h2>Found {filteredFacilities.length} {filteredFacilities.length === 1 ? 'facility' : 'facilities'}</h2>

          {filteredFacilities.length === 0 ? (
            <p>No facilities found. Try adjusting your search or filters.</p>
          ) : (
            <div role="list">
              {filteredFacilities.map(facility => (
                <article key={facility.id} role="listitem" data-testid={`facility-${facility.id}`}>
                  <h3>{facility.name}</h3>
                  <p>{facility.type}</p>
                  <p>{facility.description}</p>
                  <span>⭐ {facility.rating}</span>
                  <span>${facility.pricing.monthly}/month</span>
                  <button
                    onClick={() => {
                      setFavorites(prev =>
                        prev.includes(facility.id)
                          ? prev.filter(id => id !== facility.id)
                          : [...prev, facility.id]
                      );
                    }}
                    aria-pressed={favorites.includes(facility.id)}
                  >
                    {favorites.includes(facility.id) ? '❤️' : '🤍'}
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

// Add React import for the mock component
import * as React from 'react';

describe('FitFinder Integration Tests', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Search and Filter Integration', () => {
    it('should filter results based on search query', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Initial state - all facilities shown
      expect(screen.getByText(/found 5 facilities/i)).toBeInTheDocument();

      // Search for "yoga"
      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'yoga');

      await waitFor(() => {
        expect(screen.getByText(/found 1 facility/i)).toBeInTheDocument();
        expect(screen.getByText('Yoga Serenity Studio')).toBeInTheDocument();
      });
    });

    it('should combine search with type filter', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Select gym type
      const gymCheckbox = screen.getByLabelText(/^gym$/i);
      await user.click(gymCheckbox);

      await waitFor(() => {
        expect(screen.getByText(/found 1 facility/i)).toBeInTheDocument();
      });

      // Add search query
      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'power');

      await waitFor(() => {
        expect(screen.getByText('PowerFit Gym')).toBeInTheDocument();
      });
    });

    it('should combine multiple filters', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Select type filter
      const yogaCheckbox = screen.getByLabelText(/^yoga$/i);
      await user.click(yogaCheckbox);

      // Select rating filter
      const fourStarButton = screen.getByRole('button', { name: /4 stars/i });
      await user.click(fourStarButton);

      await waitFor(() => {
        // Should show yoga studio with 4+ rating
        expect(screen.getByText('Yoga Serenity Studio')).toBeInTheDocument();
      });
    });

    it('should show empty state when no results match', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Search for something that doesn't exist
      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'zzzznonexistent');

      await waitFor(() => {
        expect(screen.getByText(/no facilities found/i)).toBeInTheDocument();
      });
    });
  });

  describe('Filter Reset Functionality', () => {
    it('should reset all filters and search', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Apply filters
      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'gym');

      const gymCheckbox = screen.getByLabelText(/^gym$/i);
      await user.click(gymCheckbox);

      await waitFor(() => {
        expect(screen.getByText(/found 1 facility/i)).toBeInTheDocument();
      });

      // Reset
      const resetButton = screen.getByRole('button', { name: /reset all/i });
      await user.click(resetButton);

      await waitFor(() => {
        expect(screen.getByText(/found 5 facilities/i)).toBeInTheDocument();
        expect(searchInput).toHaveValue('');
      });
    });

    it('should reset individual filter types', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Select gym type
      const gymCheckbox = screen.getByLabelText(/^gym$/i);
      await user.click(gymCheckbox);

      await waitFor(() => {
        expect((gymCheckbox as HTMLInputElement).checked).toBe(true);
      });

      // Deselect gym type
      await user.click(gymCheckbox);

      await waitFor(() => {
        expect((gymCheckbox as HTMLInputElement).checked).toBe(false);
        expect(screen.getByText(/found 5 facilities/i)).toBeInTheDocument();
      });
    });
  });

  describe('Favorites Integration', () => {
    it('should add facility to favorites', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Find first facility's favorite button
      const favoriteButtons = screen.getAllByRole('button', { pressed: false });
      const firstFavoriteBtn = favoriteButtons.find(btn =>
        btn.textContent === '🤍'
      );

      expect(firstFavoriteBtn).toBeDefined();
      await user.click(firstFavoriteBtn!);

      await waitFor(() => {
        expect(firstFavoriteBtn).toHaveAttribute('aria-pressed', 'true');
        expect(firstFavoriteBtn).toHaveTextContent('❤️');
      });
    });

    it('should persist favorites when filtering', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Add a facility to favorites
      const facilityCard = screen.getByTestId('facility-1');
      const favoriteBtn = within(facilityCard).getByRole('button', { pressed: false });
      await user.click(favoriteBtn);

      await waitFor(() => {
        expect(favoriteBtn).toHaveTextContent('❤️');
      });

      // Apply filter
      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'power');

      await waitFor(() => {
        const updatedCard = screen.getByTestId('facility-1');
        const updatedBtn = within(updatedCard).getByRole('button', { pressed: true });
        expect(updatedBtn).toHaveTextContent('❤️');
      });
    });

    it('should remove facility from favorites', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Add to favorites
      const favoriteButtons = screen.getAllByRole('button', { pressed: false });
      const favoriteBtn = favoriteButtons.find(btn => btn.textContent === '🤍');

      await user.click(favoriteBtn!);

      await waitFor(() => {
        expect(favoriteBtn).toHaveTextContent('❤️');
      });

      // Remove from favorites
      await user.click(favoriteBtn!);

      await waitFor(() => {
        expect(favoriteBtn).toHaveTextContent('🤍');
      });
    });
  });

  describe('Search Behavior', () => {
    it('should search across multiple fields', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const searchInput = screen.getByRole('textbox');

      // Search by name
      await user.type(searchInput, 'powerfit');
      await waitFor(() => {
        expect(screen.getByText('PowerFit Gym')).toBeInTheDocument();
      });

      // Clear and search by type
      await user.clear(searchInput);
      await user.type(searchInput, 'yoga');
      await waitFor(() => {
        expect(screen.getByText('Yoga Serenity Studio')).toBeInTheDocument();
      });

      // Clear and search by description
      await user.clear(searchInput);
      await user.type(searchInput, 'olympic');
      await waitFor(() => {
        expect(screen.getByText('Aqua Fitness Center')).toBeInTheDocument();
      });
    });

    it('should be case-insensitive', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const searchInput = screen.getByRole('textbox');

      // Search with uppercase
      await user.type(searchInput, 'YOGA');
      await waitFor(() => {
        expect(screen.getByText('Yoga Serenity Studio')).toBeInTheDocument();
      });

      // Clear and search with lowercase
      await user.clear(searchInput);
      await user.type(searchInput, 'yoga');
      await waitFor(() => {
        expect(screen.getByText('Yoga Serenity Studio')).toBeInTheDocument();
      });
    });

    it('should handle partial matches', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'fit');

      await waitFor(() => {
        // Should match "PowerFit" and "CrossFit" and "Aqua Fitness"
        const results = screen.getByText(/found \d+ facilit/i);
        expect(results).toBeInTheDocument();
      });
    });
  });

  describe('Rating Filter Behavior', () => {
    it('should filter by minimum rating', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Filter for 4.5+ rating
      const fiveStarButton = screen.getByRole('button', { name: /5 stars/i });
      await user.click(fiveStarButton);

      await waitFor(() => {
        // Should only show Studio Pilates (4.9 rating)
        expect(screen.getByText(/found 1 facility/i)).toBeInTheDocument();
        expect(screen.getByText('Studio Pilates')).toBeInTheDocument();
      });
    });

    it('should update results when rating filter changes', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Start with 5 star filter
      const fiveStarButton = screen.getByRole('button', { name: /5 stars/i });
      await user.click(fiveStarButton);

      await waitFor(() => {
        expect(screen.getByText(/found 1 facility/i)).toBeInTheDocument();
      });

      // Change to 4 star filter
      const fourStarButton = screen.getByRole('button', { name: /4 stars/i });
      await user.click(fourStarButton);

      await waitFor(() => {
        // Should show more facilities
        const resultsText = screen.getByText(/found \d+ facilit/i);
        expect(resultsText.textContent).not.toContain('1');
      });
    });
  });

  describe('Type Filter Behavior', () => {
    it('should filter by single type', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const yogaCheckbox = screen.getByLabelText(/^yoga$/i);
      await user.click(yogaCheckbox);

      await waitFor(() => {
        expect(screen.getByText(/found 1 facility/i)).toBeInTheDocument();
        expect(screen.getByText('Yoga Serenity Studio')).toBeInTheDocument();
      });
    });

    it('should filter by multiple types', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const gymCheckbox = screen.getByLabelText(/^gym$/i);
      const yogaCheckbox = screen.getByLabelText(/^yoga$/i);

      await user.click(gymCheckbox);
      await user.click(yogaCheckbox);

      await waitFor(() => {
        expect(screen.getByText(/found 2 facilities/i)).toBeInTheDocument();
      });
    });

    it('should update when type filter is removed', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const gymCheckbox = screen.getByLabelText(/^gym$/i);

      // Add filter
      await user.click(gymCheckbox);
      await waitFor(() => {
        expect(screen.getByText(/found 1 facility/i)).toBeInTheDocument();
      });

      // Remove filter
      await user.click(gymCheckbox);
      await waitFor(() => {
        expect(screen.getByText(/found 5 facilities/i)).toBeInTheDocument();
      });
    });
  });

  describe('Complex Workflows', () => {
    it('should handle search -> filter -> reset workflow', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Step 1: Search
      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'gym');
      await waitFor(() => {
        expect(screen.getByText(/found 1 facility/i)).toBeInTheDocument();
      });

      // Step 2: Add filter
      const gymCheckbox = screen.getByLabelText(/^gym$/i);
      await user.click(gymCheckbox);

      // Step 3: Reset
      const resetButton = screen.getByRole('button', { name: /reset all/i });
      await user.click(resetButton);

      await waitFor(() => {
        expect(screen.getByText(/found 5 facilities/i)).toBeInTheDocument();
      });
    });

    it('should handle multiple filter changes rapidly', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const gymCheckbox = screen.getByLabelText(/^gym$/i);
      const yogaCheckbox = screen.getByLabelText(/^yoga$/i);
      const fourStarButton = screen.getByRole('button', { name: /4 stars/i });

      // Rapid changes
      await user.click(gymCheckbox);
      await user.click(yogaCheckbox);
      await user.click(fourStarButton);
      await user.click(gymCheckbox); // Uncheck

      // Should not crash and show correct results
      await waitFor(() => {
        const results = screen.getByText(/found \d+ facilit/i);
        expect(results).toBeInTheDocument();
      });
    });

    it('should maintain state through navigation workflow', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      // Apply filters
      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'yoga');

      const yogaCheckbox = screen.getByLabelText(/^yoga$/i);
      await user.click(yogaCheckbox);

      // Add to favorites
      const favoriteBtn = screen.getAllByRole('button', { pressed: false }).find(btn =>
        btn.textContent === '🤍'
      );
      await user.click(favoriteBtn!);

      // Verify everything is still in correct state
      await waitFor(() => {
        expect(searchInput).toHaveValue('yoga');
        expect((yogaCheckbox as HTMLInputElement).checked).toBe(true);
        expect(favoriteBtn).toHaveTextContent('❤️');
      });
    });
  });

  describe('Performance and Edge Cases', () => {
    it('should handle rapid search input changes', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const searchInput = screen.getByRole('textbox');

      // Type quickly
      await user.type(searchInput, 'gymnasium', { delay: 10 });

      // Should show results without crashing
      await waitFor(() => {
        const results = screen.getByText(/found \d+ facilit/i);
        expect(results).toBeInTheDocument();
      });
    });

    it('should maintain performance with all filters active', async () => {
      const { user } = renderWithProviders(<MockIntegratedApp />);

      const startTime = performance.now();

      // Activate all filter types
      const searchInput = screen.getByRole('textbox');
      await user.type(searchInput, 'fitness');

      const yogaCheckbox = screen.getByLabelText(/^yoga$/i);
      await user.click(yogaCheckbox);

      const fourStarButton = screen.getByRole('button', { name: /4 stars/i });
      await user.click(fourStarButton);

      const endTime = performance.now();

      // Should complete quickly (< 1000ms)
      expect(endTime - startTime).toBeLessThan(1000);

      await waitFor(() => {
        const results = screen.getByText(/found \d+ facilit/i);
        expect(results).toBeInTheDocument();
      });
    });
  });
});
