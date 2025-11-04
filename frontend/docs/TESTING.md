# Testing Guide

Comprehensive testing strategy and best practices for the FitFinder application.

## Testing Stack

- **Test Runner**: Vitest
- **Testing Library**: React Testing Library
- **Mocking**: Vitest's built-in mocking utilities
- **Coverage**: V8 coverage provider
- **User Interactions**: @testing-library/user-event

## Running Tests

```bash
# Run tests in watch mode (development)
npm test

# Run tests once (CI/CD)
npm test -- --run

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage

# Run specific test file
npm test -- LocationCard.test.tsx

# Run tests matching pattern
npm test -- --grep "SearchBar"
```

## Test File Structure

```
tests/
├── setup.ts                    # Global test configuration
├── helpers/                    # Test utilities
│   ├── renderWithProviders.tsx
│   ├── mockData.ts
│   └── testUtils.ts
├── unit/                       # Unit tests
│   └── components/
│       ├── Button.test.tsx
│       └── Input.test.tsx
├── integration/                # Integration tests
│   └── search-flow.test.tsx
└── e2e/                        # End-to-end tests (future)
```

## Test Configuration

The Vitest configuration is in `/frontend/vite.config.ts`:

```typescript
test: {
  globals: true,              // Use globals like describe, it, expect
  environment: 'jsdom',       // DOM environment for React
  setupFiles: './tests/setup.ts',
  coverage: {
    provider: 'v8',
    reporter: ['text', 'json', 'html'],
    exclude: [
      'node_modules/',
      'tests/',
      '**/*.config.*',
      '**/*.d.ts',
    ],
  },
}
```

## Testing Setup

### Global Setup File

```typescript
// tests/setup.ts
import { expect, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom';

// Cleanup after each test
afterEach(() => {
  cleanup();
});

// Mock window.matchMedia for responsive tests
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mock IntersectionObserver for lazy loading tests
global.IntersectionObserver = class IntersectionObserver {
  constructor() {}
  disconnect() {}
  observe() {}
  unobserve() {}
  takeRecords() {
    return [];
  }
};
```

## Testing Patterns

### 1. Component Unit Tests

#### Testing a Simple Component

```typescript
// src/components/common/Button/Button.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Button } from './Button';

describe('Button Component', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByRole('button')).toHaveTextContent('Click me');
  });

  it('calls onClick when clicked', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();

    render(<Button onClick={handleClick}>Submit</Button>);
    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('is disabled when loading', () => {
    render(<Button loading>Submit</Button>);

    const button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
  });

  it('applies correct variant class', () => {
    render(<Button variant="secondary">Click</Button>);
    expect(screen.getByRole('button')).toHaveClass('btn--secondary');
  });

  it('has accessible label when provided', () => {
    render(<Button ariaLabel="Close dialog">X</Button>);
    expect(screen.getByRole('button')).toHaveAccessibleName('Close dialog');
  });
});
```

#### Testing Components with Props

```typescript
// src/components/features/location/LocationCard/LocationCard.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { LocationCard } from './LocationCard';
import { mockLocation } from '@tests/helpers/mockData';

describe('LocationCard', () => {
  const defaultProps = {
    location: mockLocation,
    onSelect: vi.fn(),
  };

  it('renders location information', () => {
    render(<LocationCard {...defaultProps} />);

    expect(screen.getByText(mockLocation.name)).toBeInTheDocument();
    expect(screen.getByText(mockLocation.description)).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('alt', `${mockLocation.name} facility`);
  });

  it('calls onSelect with location id when clicked', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<LocationCard {...defaultProps} onSelect={onSelect} />);
    await user.click(screen.getByRole('button'));

    expect(onSelect).toHaveBeenCalledWith(mockLocation.id);
  });

  it('supports keyboard activation', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<LocationCard {...defaultProps} onSelect={onSelect} />);

    const card = screen.getByRole('button');
    card.focus();
    await user.keyboard('{Enter}');

    expect(onSelect).toHaveBeenCalledWith(mockLocation.id);
  });

  it('renders activity tags', () => {
    render(<LocationCard {...defaultProps} />);

    mockLocation.activityType.forEach(activity => {
      expect(screen.getByText(activity)).toBeInTheDocument();
    });
  });

  it('lazy loads images', () => {
    render(<LocationCard {...defaultProps} />);

    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('loading', 'lazy');
  });
});
```

### 2. Testing with Context Providers

```typescript
// tests/helpers/renderWithProviders.tsx
import { ReactElement } from 'react';
import { render, RenderOptions } from '@testing-library/react';
import { SearchProvider } from '@/components/providers/SearchProvider';

interface ExtendedRenderOptions extends Omit<RenderOptions, 'wrapper'> {
  initialSearchState?: Partial<SearchState>;
}

export function renderWithProviders(
  ui: ReactElement,
  { initialSearchState, ...renderOptions }: ExtendedRenderOptions = {}
) {
  function Wrapper({ children }: { children: React.ReactNode }) {
    return (
      <SearchProvider initialState={initialSearchState}>
        {children}
      </SearchProvider>
    );
  }

  return render(ui, { wrapper: Wrapper, ...renderOptions });
}

// Usage in tests
import { renderWithProviders } from '@tests/helpers/renderWithProviders';

it('displays search results from context', () => {
  renderWithProviders(<SearchResults />, {
    initialSearchState: { query: 'yoga' }
  });

  expect(screen.getByText('yoga')).toBeInTheDocument();
});
```

### 3. Testing Hooks

```typescript
// src/hooks/useDebounce.test.ts
import { renderHook, waitFor } from '@testing-library/react';
import { useDebounce } from './useDebounce';

describe('useDebounce', () => {
  it('debounces value changes', async () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 500 } }
    );

    expect(result.current).toBe('initial');

    // Change value
    rerender({ value: 'updated', delay: 500 });

    // Value should not change immediately
    expect(result.current).toBe('initial');

    // Wait for debounce
    await waitFor(() => {
      expect(result.current).toBe('updated');
    }, { timeout: 600 });
  });
});
```

### 4. Testing Async Operations

```typescript
// src/components/features/search/SearchResults/SearchResults.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { SearchResults } from './SearchResults';
import * as api from '@/data/api';

vi.mock('@/data/api');

describe('SearchResults', () => {
  it('shows loading state while fetching', () => {
    vi.mocked(api.fetchLocations).mockImplementation(
      () => new Promise(resolve => setTimeout(resolve, 100))
    );

    render(<SearchResults query="yoga" />);

    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('displays results after successful fetch', async () => {
    const mockLocations = [
      { id: '1', name: 'Yoga Studio A', /* ... */ },
      { id: '2', name: 'Yoga Studio B', /* ... */ },
    ];

    vi.mocked(api.fetchLocations).mockResolvedValue(mockLocations);

    render(<SearchResults query="yoga" />);

    await waitFor(() => {
      expect(screen.getByText('Yoga Studio A')).toBeInTheDocument();
      expect(screen.getByText('Yoga Studio B')).toBeInTheDocument();
    });
  });

  it('displays error message on fetch failure', async () => {
    vi.mocked(api.fetchLocations).mockRejectedValue(
      new Error('Network error')
    );

    render(<SearchResults query="yoga" />);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/error/i);
    });
  });

  it('shows empty state when no results', async () => {
    vi.mocked(api.fetchLocations).mockResolvedValue([]);

    render(<SearchResults query="yoga" />);

    await waitFor(() => {
      expect(screen.getByText(/no results found/i)).toBeInTheDocument();
    });
  });
});
```

### 5. Testing User Interactions

```typescript
// src/components/features/search/FilterPanel/FilterPanel.test.tsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { FilterPanel } from './FilterPanel';

describe('FilterPanel', () => {
  it('updates filters when user changes inputs', async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();

    render(<FilterPanel onFilterChange={onFilterChange} />);

    // Change distance slider
    const distanceSlider = screen.getByLabelText(/distance/i);
    await user.clear(distanceSlider);
    await user.type(distanceSlider, '10');

    expect(onFilterChange).toHaveBeenCalledWith(
      expect.objectContaining({ distance: 10 })
    );
  });

  it('handles multiple activity type selections', async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();

    render(<FilterPanel onFilterChange={onFilterChange} />);

    await user.click(screen.getByLabelText(/yoga/i));
    await user.click(screen.getByLabelText(/pilates/i));

    expect(onFilterChange).toHaveBeenLastCalledWith(
      expect.objectContaining({
        activityType: expect.arrayContaining(['yoga', 'pilates'])
      })
    );
  });

  it('resets filters when reset button clicked', async () => {
    const user = userEvent.setup();
    const onFilterChange = vi.fn();

    render(<FilterPanel onFilterChange={onFilterChange} />);

    await user.click(screen.getByRole('button', { name: /reset/i }));

    expect(onFilterChange).toHaveBeenCalledWith({
      activityType: [],
      priceRange: [1, 4],
      rating: 0,
      distance: 25,
      type: []
    });
  });
});
```

### 6. Accessibility Testing

```typescript
import { axe, toHaveNoViolations } from 'jest-axe';

expect.extend(toHaveNoViolations);

describe('LocationCard Accessibility', () => {
  it('has no accessibility violations', async () => {
    const { container } = render(
      <LocationCard location={mockLocation} onSelect={vi.fn()} />
    );

    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });

  it('supports keyboard navigation', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();

    render(<LocationCard location={mockLocation} onSelect={onSelect} />);

    const card = screen.getByRole('button');

    // Tab to card
    await user.tab();
    expect(card).toHaveFocus();

    // Activate with Space
    await user.keyboard(' ');
    expect(onSelect).toHaveBeenCalled();
  });

  it('provides screen reader context', () => {
    render(<LocationCard location={mockLocation} onSelect={vi.fn()} />);

    const card = screen.getByRole('button');
    expect(card).toHaveAccessibleName(/view details for/i);
  });
});
```

## Mock Data Helpers

```typescript
// tests/helpers/mockData.ts
import { FitnessLocation, ClassSchedule } from '@/types';

export const mockClassSchedule: ClassSchedule = {
  day: 'Monday',
  time: '09:00 AM',
  duration: 60,
  instructor: 'Jane Doe',
  spotsAvailable: 15,
};

export const mockLocation: FitnessLocation = {
  id: 'loc-1',
  name: 'Zen Yoga Studio',
  type: 'studio',
  activityType: ['yoga', 'meditation'],
  description: 'A peaceful yoga studio in the heart of downtown',
  address: '123 Main St',
  city: 'San Francisco',
  distance: 2.5,
  rating: 4.7,
  reviewCount: 342,
  priceRange: 2,
  image: 'https://example.com/zen-yoga.jpg',
  amenities: ['parking', 'showers', 'lockers', 'wifi'],
  schedule: [mockClassSchedule],
};

export const mockLocations: FitnessLocation[] = [
  mockLocation,
  { ...mockLocation, id: 'loc-2', name: 'CrossFit Box' },
  { ...mockLocation, id: 'loc-3', name: 'Fitness Center' },
];

export const createMockLocation = (
  overrides: Partial<FitnessLocation> = {}
): FitnessLocation => ({
  ...mockLocation,
  ...overrides,
});
```

## Coverage Goals

### Target Metrics

- **Overall Coverage**: > 80%
- **Branch Coverage**: > 75%
- **Function Coverage**: > 85%
- **Line Coverage**: > 80%

### Coverage Report

```bash
# Generate coverage report
npm run test:coverage

# View HTML report
open coverage/index.html
```

### Coverage Exclusions

Exclude from coverage:
- Configuration files (`*.config.ts`)
- Type definition files (`*.d.ts`)
- Test files themselves
- Third-party integrations (until stable)

## CI/CD Integration

```yaml
# .github/workflows/test.yml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm test -- --run --coverage
      - uses: codecov/codecov-action@v3
        with:
          files: ./coverage/coverage-final.json
```

## Testing Checklist

Before committing code, ensure:

- [ ] All tests pass (`npm test -- --run`)
- [ ] Coverage meets thresholds (>80%)
- [ ] No accessibility violations
- [ ] User interactions tested with userEvent
- [ ] Async operations properly awaited
- [ ] Error states tested
- [ ] Loading states tested
- [ ] Edge cases covered
- [ ] Mock data properly typed
- [ ] Test descriptions are clear

## Best Practices

1. **Test user behavior, not implementation**
   - Query by role, label, or text (user-visible)
   - Avoid querying by class names or test IDs

2. **Use userEvent over fireEvent**
   - More realistic user interactions
   - Handles timing and focus properly

3. **Wait for async operations**
   - Use `waitFor` for async state changes
   - Use `findBy` queries (async alternatives to `getBy`)

4. **Keep tests isolated**
   - Don't depend on test execution order
   - Clean up after each test (automatic with RTL)

5. **Mock external dependencies**
   - API calls
   - Browser APIs (localStorage, fetch)
   - Third-party libraries

6. **Test accessibility**
   - Use jest-axe for automated checks
   - Verify keyboard navigation
   - Check ARIA attributes

## Resources

- [Vitest Documentation](https://vitest.dev)
- [React Testing Library](https://testing-library.com/react)
- [Testing Library Queries](https://testing-library.com/docs/queries/about)
- [User Event API](https://testing-library.com/docs/user-event/intro)
- [Common Testing Mistakes](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
