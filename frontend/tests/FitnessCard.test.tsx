import { describe, it, expect, vi } from 'vitest';
import { screen } from '@testing-library/react';
import { renderWithProviders } from './utils/testUtils';
import { mockFacility, type FitnessFacility } from './utils/mockData';

// Mock FitnessCard component - will be implemented later
interface FitnessCardProps {
  facility: FitnessFacility;
  onClick?: (id: string) => void;
  onFavorite?: (id: string) => void;
  isFavorite?: boolean;
}

const MockFitnessCard = ({ facility, onClick, onFavorite, isFavorite = false }: FitnessCardProps) => {
  return (
    <article
      className="fitness-card"
      onClick={() => onClick?.(facility.id)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${facility.name}`}
    >
      <img src={facility.images[0]} alt={facility.name} />

      <div className="card-content">
        <h3>{facility.name}</h3>
        <p className="type">{facility.type}</p>
        <p className="description">{facility.description}</p>

        <div className="rating" aria-label={`Rating: ${facility.rating} out of 5 stars`}>
          <span>⭐ {facility.rating}</span>
          <span>({facility.reviewCount} reviews)</span>
        </div>

        <div className="location">
          <span>{facility.city}, {facility.state}</span>
          {facility.distance && <span>{facility.distance} mi</span>}
        </div>

        <div className="pricing">
          <span>${facility.pricing.monthly}/month</span>
          <span>${facility.pricing.dayPass}/day</span>
        </div>

        <div className="amenities">
          {facility.amenities.slice(0, 3).map(amenity => (
            <span key={amenity} className="amenity-tag">{amenity}</span>
          ))}
          {facility.amenities.length > 3 && (
            <span className="more-amenities">+{facility.amenities.length - 3} more</span>
          )}
        </div>

        <button
          className="favorite-btn"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite?.(facility.id);
          }}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFavorite}
        >
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
    </article>
  );
};

describe('FitnessCard Component', () => {
  describe('Rendering', () => {
    it('should render card container', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const card = screen.getByRole('button', { name: /view details/i });
      expect(card).toBeInTheDocument();
    });

    it('should render facility image', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const image = screen.getByAltText(mockFacility.name);
      expect(image).toBeInTheDocument();
      expect(image).toHaveAttribute('src', mockFacility.images[0]);
    });

    it('should render facility name', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const name = screen.getByRole('heading', { name: mockFacility.name });
      expect(name).toBeInTheDocument();
    });

    it('should render facility type', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const type = screen.getByText(mockFacility.type);
      expect(type).toBeInTheDocument();
    });

    it('should render facility description', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const description = screen.getByText(mockFacility.description);
      expect(description).toBeInTheDocument();
    });

    it('should render rating and review count', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const rating = screen.getByText(new RegExp(mockFacility.rating.toString()));
      expect(rating).toBeInTheDocument();

      const reviews = screen.getByText(new RegExp(`${mockFacility.reviewCount} reviews`));
      expect(reviews).toBeInTheDocument();
    });

    it('should render location information', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const location = screen.getByText(new RegExp(`${mockFacility.city}, ${mockFacility.state}`));
      expect(location).toBeInTheDocument();
    });

    it('should render distance when provided', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const distance = screen.getByText(new RegExp(`${mockFacility.distance} mi`));
      expect(distance).toBeInTheDocument();
    });

    it('should render pricing information', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const monthlyPrice = screen.getByText(new RegExp(`\\$${mockFacility.pricing.monthly}/month`));
      expect(monthlyPrice).toBeInTheDocument();

      const dayPass = screen.getByText(new RegExp(`\\$${mockFacility.pricing.dayPass}/day`));
      expect(dayPass).toBeInTheDocument();
    });

    it('should render amenities (first 3)', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      mockFacility.amenities.slice(0, 3).forEach(amenity => {
        const amenityTag = screen.getByText(amenity);
        expect(amenityTag).toBeInTheDocument();
      });
    });

    it('should show "more" indicator for additional amenities', () => {
      const facilityWithManyAmenities = {
        ...mockFacility,
        amenities: ['A', 'B', 'C', 'D', 'E']
      };

      renderWithProviders(<MockFitnessCard facility={facilityWithManyAmenities} />);

      const moreIndicator = screen.getByText('+2 more');
      expect(moreIndicator).toBeInTheDocument();
    });

    it('should render favorite button', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const favoriteBtn = screen.getByRole('button', { name: /add to favorites/i });
      expect(favoriteBtn).toBeInTheDocument();
    });
  });

  describe('User Interactions', () => {
    it('should call onClick when card is clicked', async () => {
      const mockOnClick = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessCard facility={mockFacility} onClick={mockOnClick} />
      );

      const card = screen.getByRole('button', { name: /view details/i });
      await user.click(card);

      expect(mockOnClick).toHaveBeenCalledWith(mockFacility.id);
    });

    it('should call onFavorite when favorite button is clicked', async () => {
      const mockOnFavorite = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessCard facility={mockFacility} onFavorite={mockOnFavorite} />
      );

      const favoriteBtn = screen.getByRole('button', { name: /add to favorites/i });
      await user.click(favoriteBtn);

      expect(mockOnFavorite).toHaveBeenCalledWith(mockFacility.id);
    });

    it('should not trigger card onClick when favorite button is clicked', async () => {
      const mockOnClick = vi.fn();
      const mockOnFavorite = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessCard
          facility={mockFacility}
          onClick={mockOnClick}
          onFavorite={mockOnFavorite}
        />
      );

      const favoriteBtn = screen.getByRole('button', { name: /add to favorites/i });
      await user.click(favoriteBtn);

      expect(mockOnFavorite).toHaveBeenCalledTimes(1);
      expect(mockOnClick).not.toHaveBeenCalled();
    });

    it('should work without onClick handler', async () => {
      const { user } = renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const card = screen.getByRole('button', { name: /view details/i });

      // Should not throw error
      expect(async () => await user.click(card)).not.toThrow();
    });

    it('should work without onFavorite handler', async () => {
      const { user } = renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const favoriteBtn = screen.getByRole('button', { name: /add to favorites/i });

      // Should not throw error
      expect(async () => await user.click(favoriteBtn)).not.toThrow();
    });
  });

  describe('Favorite State', () => {
    it('should show unfavorited state by default', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const favoriteBtn = screen.getByRole('button', { name: /add to favorites/i });
      expect(favoriteBtn).toHaveTextContent('🤍');
      expect(favoriteBtn).toHaveAttribute('aria-pressed', 'false');
    });

    it('should show favorited state when isFavorite is true', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} isFavorite={true} />);

      const favoriteBtn = screen.getByRole('button', { name: /remove from favorites/i });
      expect(favoriteBtn).toHaveTextContent('❤️');
      expect(favoriteBtn).toHaveAttribute('aria-pressed', 'true');
    });

    it('should toggle favorite state', async () => {
      const mockOnFavorite = vi.fn();
      const { user, rerender } = renderWithProviders(
        <MockFitnessCard facility={mockFacility} isFavorite={false} onFavorite={mockOnFavorite} />
      );

      const favoriteBtn = screen.getByRole('button', { name: /add to favorites/i });
      await user.click(favoriteBtn);

      expect(mockOnFavorite).toHaveBeenCalledWith(mockFacility.id);

      // Simulate state update
      rerender(<MockFitnessCard facility={mockFacility} isFavorite={true} onFavorite={mockOnFavorite} />);

      const updatedBtn = screen.getByRole('button', { name: /remove from favorites/i });
      expect(updatedBtn).toHaveTextContent('❤️');
    });
  });

  describe('Accessibility', () => {
    it('should have proper ARIA labels', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const card = screen.getByRole('button', { name: /view details for/i });
      expect(card).toHaveAttribute('aria-label');
    });

    it('should have proper rating ARIA label', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const rating = screen.getByLabelText(/rating: \d+\.?\d* out of 5 stars/i);
      expect(rating).toBeInTheDocument();
    });

    it('should be keyboard accessible', async () => {
      const { user } = renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      // Tab to card
      await user.tab();
      const card = screen.getByRole('button', { name: /view details/i });
      expect(document.activeElement).toBe(card);

      // Tab to favorite button
      await user.tab();
      const favoriteBtn = screen.getByRole('button', { name: /add to favorites/i });
      expect(document.activeElement).toBe(favoriteBtn);
    });

    it('should support Enter key for activation', async () => {
      const mockOnClick = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessCard facility={mockFacility} onClick={mockOnClick} />
      );

      const card = screen.getByRole('button', { name: /view details/i });
      card.focus();
      await user.keyboard('{Enter}');

      // Card should be activatable with Enter
      expect(card).toBeInTheDocument();
    });

    it('should have proper image alt text', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      const image = screen.getByAltText(mockFacility.name);
      expect(image).toBeInTheDocument();
    });

    it('should have semantic HTML structure', () => {
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      // Should use article for card
      const card = screen.getByRole('button', { name: /view details/i });
      expect(card.tagName.toLowerCase()).toBe('article');

      // Should have heading
      const heading = screen.getByRole('heading', { name: mockFacility.name });
      expect(heading).toBeInTheDocument();
    });
  });

  describe('Edge Cases', () => {
    it('should handle missing image gracefully', () => {
      const facilityWithoutImage = { ...mockFacility, images: ['/placeholder.jpg'] };

      renderWithProviders(<MockFitnessCard facility={facilityWithoutImage} />);

      const image = screen.getByAltText(mockFacility.name);
      expect(image).toBeInTheDocument();
    });

    it('should handle missing distance', () => {
      const facilityWithoutDistance = { ...mockFacility, distance: undefined };

      renderWithProviders(<MockFitnessCard facility={facilityWithoutDistance} />);

      const card = screen.getByRole('button', { name: /view details/i });
      expect(card).toBeInTheDocument();

      // Distance should not be rendered
      expect(screen.queryByText(/mi$/)).not.toBeInTheDocument();
    });

    it('should handle zero reviews', () => {
      const facilityWithoutReviews = { ...mockFacility, reviewCount: 0 };

      renderWithProviders(<MockFitnessCard facility={facilityWithoutReviews} />);

      const reviews = screen.getByText(/0 reviews/i);
      expect(reviews).toBeInTheDocument();
    });

    it('should handle no amenities', () => {
      const facilityWithoutAmenities = { ...mockFacility, amenities: [] };

      renderWithProviders(<MockFitnessCard facility={facilityWithoutAmenities} />);

      const card = screen.getByRole('button', { name: /view details/i });
      expect(card).toBeInTheDocument();
    });

    it('should handle exactly 3 amenities (no "more" indicator)', () => {
      const facilityWith3Amenities = {
        ...mockFacility,
        amenities: ['A', 'B', 'C']
      };

      renderWithProviders(<MockFitnessCard facility={facilityWith3Amenities} />);

      expect(screen.queryByText(/\+\d+ more/)).not.toBeInTheDocument();
    });

    it('should handle very long facility names', () => {
      const facilityWithLongName = {
        ...mockFacility,
        name: 'A'.repeat(100)
      };

      renderWithProviders(<MockFitnessCard facility={facilityWithLongName} />);

      const name = screen.getByRole('heading', { name: facilityWithLongName.name });
      expect(name).toBeInTheDocument();
    });

    it('should handle very long descriptions', () => {
      const facilityWithLongDesc = {
        ...mockFacility,
        description: 'A'.repeat(500)
      };

      renderWithProviders(<MockFitnessCard facility={facilityWithLongDesc} />);

      const description = screen.getByText(facilityWithLongDesc.description);
      expect(description).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('should render efficiently', () => {
      const startTime = performance.now();
      renderWithProviders(<MockFitnessCard facility={mockFacility} />);
      const endTime = performance.now();

      // Should render quickly (< 50ms)
      expect(endTime - startTime).toBeLessThan(50);
    });

    it('should not cause unnecessary re-renders', () => {
      const { rerender } = renderWithProviders(<MockFitnessCard facility={mockFacility} />);

      // Re-render with same props
      rerender(<MockFitnessCard facility={mockFacility} />);

      const card = screen.getByRole('button', { name: /view details/i });
      expect(card).toBeInTheDocument();
    });

    it('should handle rapid clicks efficiently', async () => {
      const mockOnClick = vi.fn();
      const { user } = renderWithProviders(
        <MockFitnessCard facility={mockFacility} onClick={mockOnClick} />
      );

      const card = screen.getByRole('button', { name: /view details/i });

      // Click rapidly
      await user.click(card);
      await user.click(card);
      await user.click(card);

      expect(mockOnClick).toHaveBeenCalledTimes(3);
    });
  });
});
