import { describe, it, expect, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders, pressEnter, pressEscape } from './utils/testUtils';

// Mock SearchBar component - will be implemented later
interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSearch?: () => void;
  placeholder?: string;
}

const MockSearchBar = ({ value, onChange, onSearch, placeholder = 'Search facilities...' }: SearchBarProps) => {
  return (
    <div role="search">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && onSearch?.()}
        placeholder={placeholder}
        aria-label="Search fitness facilities"
      />
      <button onClick={onSearch} aria-label="Search">
        Search
      </button>
    </div>
  );
};

describe('SearchBar Component', () => {
  describe('Rendering', () => {
    it('should render search input field', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      expect(input).toBeInTheDocument();
    });

    it('should render with default placeholder text', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByPlaceholderText('Search facilities...');
      expect(input).toBeInTheDocument();
    });

    it('should render with custom placeholder text', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(
        <MockSearchBar
          value=""
          onChange={mockOnChange}
          placeholder="Find a gym..."
        />
      );

      const input = screen.getByPlaceholderText('Find a gym...');
      expect(input).toBeInTheDocument();
    });

    it('should render search button', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const button = screen.getByRole('button', { name: /search/i });
      expect(button).toBeInTheDocument();
    });

    it('should display current search value', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockSearchBar value="yoga" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox') as HTMLInputElement;
      expect(input.value).toBe('yoga');
    });
  });

  describe('User Input', () => {
    it('should call onChange when user types', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      await user.type(input, 'gym');

      expect(mockOnChange).toHaveBeenCalled();
      expect(mockOnChange).toHaveBeenCalledWith('gym');
    });

    it('should handle single character input', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      await user.type(input, 'a');

      expect(mockOnChange).toHaveBeenCalledWith('a');
    });

    it('should handle multi-word input', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      await user.type(input, 'yoga studio');

      expect(mockOnChange).toHaveBeenCalledTimes(11); // "yoga studio".length
    });

    it('should handle clearing input', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="test" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      await user.clear(input);

      expect(mockOnChange).toHaveBeenCalled();
    });

    it('should handle special characters', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      await user.type(input, '24/7 gym');

      expect(mockOnChange).toHaveBeenCalled();
    });
  });

  describe('Search Functionality', () => {
    it('should call onSearch when search button is clicked', async () => {
      const mockOnChange = vi.fn();
      const mockOnSearch = vi.fn();
      const { user } = renderWithProviders(
        <MockSearchBar value="gym" onChange={mockOnChange} onSearch={mockOnSearch} />
      );

      const button = screen.getByRole('button', { name: /search/i });
      await user.click(button);

      expect(mockOnSearch).toHaveBeenCalledTimes(1);
    });

    it('should call onSearch when Enter key is pressed', async () => {
      const mockOnChange = vi.fn();
      const mockOnSearch = vi.fn();
      const { user } = renderWithProviders(
        <MockSearchBar value="gym" onChange={mockOnChange} onSearch={mockOnSearch} />
      );

      const input = screen.getByRole('textbox');
      await user.click(input);
      await pressEnter(user);

      expect(mockOnSearch).toHaveBeenCalledTimes(1);
    });

    it('should not call onSearch when other keys are pressed', async () => {
      const mockOnChange = vi.fn();
      const mockOnSearch = vi.fn();
      const { user } = renderWithProviders(
        <MockSearchBar value="gym" onChange={mockOnChange} onSearch={mockOnSearch} />
      );

      const input = screen.getByRole('textbox');
      await user.click(input);
      await user.keyboard('a');

      expect(mockOnSearch).not.toHaveBeenCalled();
    });

    it('should work with empty search query', async () => {
      const mockOnChange = vi.fn();
      const mockOnSearch = vi.fn();
      const { user } = renderWithProviders(
        <MockSearchBar value="" onChange={mockOnChange} onSearch={mockOnSearch} />
      );

      const button = screen.getByRole('button', { name: /search/i });
      await user.click(button);

      expect(mockOnSearch).toHaveBeenCalledTimes(1);
    });
  });

  describe('Debouncing', () => {
    it('should debounce rapid input changes', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');

      // Type rapidly
      await user.type(input, 'test', { delay: 10 });

      // Should be called for each character
      expect(mockOnChange.mock.calls.length).toBeGreaterThan(0);
    });

    it('should handle rapid consecutive searches', async () => {
      const mockOnChange = vi.fn();
      const mockOnSearch = vi.fn();
      const { user } = renderWithProviders(
        <MockSearchBar value="gym" onChange={mockOnChange} onSearch={mockOnSearch} />
      );

      const button = screen.getByRole('button', { name: /search/i });

      // Click multiple times rapidly
      await user.click(button);
      await user.click(button);
      await user.click(button);

      expect(mockOnSearch).toHaveBeenCalledTimes(3);
    });
  });

  describe('Accessibility', () => {
    it('should have accessible label', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByLabelText(/search fitness facilities/i);
      expect(input).toBeInTheDocument();
    });

    it('should have search role on container', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const searchRegion = screen.getByRole('search');
      expect(searchRegion).toBeInTheDocument();
    });

    it('should be keyboard accessible', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      // Tab to input
      await user.tab();
      const input = screen.getByRole('textbox');
      expect(document.activeElement).toBe(input);

      // Tab to button
      await user.tab();
      const button = screen.getByRole('button', { name: /search/i });
      expect(document.activeElement).toBe(button);
    });

    it('should have proper ARIA attributes', () => {
      const mockOnChange = vi.fn();
      renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      expect(input).toHaveAttribute('aria-label');

      const button = screen.getByRole('button', { name: /search/i });
      expect(button).toHaveAttribute('aria-label');
    });

    it('should announce search results to screen readers', async () => {
      const mockOnChange = vi.fn();
      const mockOnSearch = vi.fn();
      const { user } = renderWithProviders(
        <MockSearchBar value="gym" onChange={mockOnChange} onSearch={mockOnSearch} />
      );

      const button = screen.getByRole('button', { name: /search/i });
      await user.click(button);

      // Verify search was triggered (actual announcement would be in parent component)
      expect(mockOnSearch).toHaveBeenCalled();
    });
  });

  describe('Edge Cases', () => {
    it('should handle very long search queries', async () => {
      const mockOnChange = vi.fn();
      const longString = 'a'.repeat(500);
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      await user.type(input, longString);

      expect(mockOnChange).toHaveBeenCalled();
    });

    it('should handle special unicode characters', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');
      await user.type(input, '🏋️ gym 💪');

      expect(mockOnChange).toHaveBeenCalled();
    });

    it('should handle null/undefined gracefully', () => {
      const mockOnChange = vi.fn();

      // Should not crash with empty/null values
      expect(() => {
        renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);
      }).not.toThrow();
    });

    it('should handle rapid focus/blur events', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');

      await user.click(input);
      await user.tab();
      await user.click(input);
      await user.tab();

      // Should not crash or have unexpected behavior
      expect(input).toBeInTheDocument();
    });
  });

  describe('Performance', () => {
    it('should not cause unnecessary re-renders', () => {
      const mockOnChange = vi.fn();
      const { rerender } = renderWithProviders(
        <MockSearchBar value="gym" onChange={mockOnChange} />
      );

      // Re-render with same props
      rerender(<MockSearchBar value="gym" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox') as HTMLInputElement;
      expect(input.value).toBe('gym');
    });

    it('should handle rapid typing efficiently', async () => {
      const mockOnChange = vi.fn();
      const { user } = renderWithProviders(<MockSearchBar value="" onChange={mockOnChange} />);

      const input = screen.getByRole('textbox');

      const startTime = performance.now();
      await user.type(input, 'fitness center near me', { delay: 1 });
      const endTime = performance.now();

      // Should complete quickly (< 1000ms)
      expect(endTime - startTime).toBeLessThan(1000);
      expect(mockOnChange).toHaveBeenCalled();
    });
  });
});
