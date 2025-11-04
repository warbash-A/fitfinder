# Component Architecture Guide

This document outlines the component structure, patterns, and best practices for the FitFinder frontend application.

## Component Organization

### Directory Structure

```
src/components/
├── common/              # Shared UI components
│   ├── Button/
│   ├── Input/
│   ├── Card/
│   └── Modal/
├── layout/              # Layout components
│   ├── Header/
│   ├── Footer/
│   └── Navigation/
├── features/            # Feature-specific components
│   ├── search/
│   │   ├── SearchBar/
│   │   ├── FilterPanel/
│   │   └── SearchResults/
│   ├── location/
│   │   ├── LocationCard/
│   │   ├── LocationDetails/
│   │   └── LocationMap/
│   └── booking/
│       ├── ClassSchedule/
│       └── BookingForm/
└── providers/           # Context providers
    ├── ThemeProvider/
    └── SearchProvider/
```

## Type Definitions

The application uses the following core types (defined in `/src/types/index.ts`):

### FitnessLocation

```typescript
interface FitnessLocation {
  id: string;
  name: string;
  type: 'gym' | 'studio' | 'outdoor' | 'virtual';
  activityType: string[];        // e.g., ['yoga', 'pilates', 'strength']
  description: string;
  address: string;
  city: string;
  distance: number;               // in miles
  rating: number;                 // 0-5
  reviewCount: number;
  priceRange: number;             // 1-4 ($-$$$$)
  image: string;
  amenities: string[];            // e.g., ['parking', 'showers', 'wifi']
  schedule: ClassSchedule[];
}
```

### ClassSchedule

```typescript
interface ClassSchedule {
  day: string;                    // e.g., 'Monday'
  time: string;                   // e.g., '09:00 AM'
  duration: number;               // in minutes
  instructor: string;
  spotsAvailable: number;
}
```

### FilterOptions

```typescript
interface FilterOptions {
  activityType: string[];
  priceRange: [number, number];  // min, max
  rating: number;                 // minimum rating
  distance: number;               // maximum distance in miles
  type: string[];                 // location types to include
}
```

## Component Patterns

### 1. Common UI Components

#### Button Component

```typescript
// src/components/common/Button/Button.tsx
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  ariaLabel?: string;
  type?: 'button' | 'submit' | 'reset';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  loading = false,
  onClick,
  children,
  ariaLabel,
  type = 'button'
}) => {
  return (
    <button
      type={type}
      className={`btn btn--${variant} btn--${size}`}
      disabled={disabled || loading}
      onClick={onClick}
      aria-label={ariaLabel}
      aria-busy={loading}
    >
      {loading ? <Spinner size={size} /> : children}
    </button>
  );
};
```

**Best Practices:**
- Always provide `ariaLabel` for buttons without text
- Handle loading and disabled states
- Use semantic button types
- Support keyboard navigation

#### Input Component

```typescript
// src/components/common/Input/Input.tsx
interface InputProps {
  id: string;
  label: string;
  type?: 'text' | 'email' | 'number' | 'search';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
}

export const Input: React.FC<InputProps> = ({
  id,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  required = false,
  disabled = false
}) => {
  return (
    <div className="input-wrapper">
      <label htmlFor={id} className="input-label">
        {label}
        {required && <span aria-label="required">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        required={required}
        disabled={disabled}
        className={error ? 'input input--error' : 'input'}
      />
      {error && (
        <p id={`${id}-error`} className="input-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
};
```

**Best Practices:**
- Always associate labels with inputs
- Use `aria-invalid` for validation errors
- Provide error messages with proper ARIA attributes
- Support required field indicators

### 2. Feature Components

#### LocationCard Component

```typescript
// src/components/features/location/LocationCard/LocationCard.tsx
interface LocationCardProps {
  location: FitnessLocation;
  viewMode?: ViewMode;
  onSelect: (id: string) => void;
}

export const LocationCard: React.FC<LocationCardProps> = ({
  location,
  viewMode = 'grid',
  onSelect
}) => {
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(location.id);
    }
  };

  return (
    <article
      className={`location-card location-card--${viewMode}`}
      onClick={() => onSelect(location.id)}
      onKeyPress={handleKeyPress}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${location.name}`}
    >
      <img
        src={location.image}
        alt={`${location.name} facility`}
        className="location-card__image"
        loading="lazy"
      />
      <div className="location-card__content">
        <h3 className="location-card__title">{location.name}</h3>
        <div className="location-card__meta">
          <Rating value={location.rating} count={location.reviewCount} />
          <PriceIndicator level={location.priceRange} />
          <Distance value={location.distance} />
        </div>
        <p className="location-card__description">{location.description}</p>
        <div className="location-card__tags">
          {location.activityType.map((activity) => (
            <span key={activity} className="tag">
              {activity}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
};
```

**Best Practices:**
- Use semantic HTML (`<article>`, `<h3>`)
- Support both click and keyboard interactions
- Lazy load images for performance
- Provide descriptive ARIA labels
- Extract sub-components (Rating, PriceIndicator, Distance)

#### SearchBar Component

```typescript
// src/components/features/search/SearchBar/SearchBar.tsx
interface SearchBarProps {
  onSearch: (query: string, location: string) => void;
  initialQuery?: string;
  initialLocation?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSearch,
  initialQuery = '',
  initialLocation = ''
}) => {
  const [query, setQuery] = useState(initialQuery);
  const [location, setLocation] = useState(initialLocation);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, location);
  };

  return (
    <form onSubmit={handleSubmit} role="search" className="search-bar">
      <Input
        id="search-query"
        label="Activity or Location Name"
        type="search"
        value={query}
        onChange={setQuery}
        placeholder="Yoga, CrossFit, Swimming..."
      />
      <Input
        id="search-location"
        label="Location"
        type="text"
        value={location}
        onChange={setLocation}
        placeholder="City, ZIP code..."
      />
      <Button type="submit" ariaLabel="Search for fitness locations">
        Search
      </Button>
    </form>
  );
};
```

**Best Practices:**
- Use `role="search"` for search forms
- Provide clear placeholder text
- Support enter key submission
- Maintain search state properly

### 3. Context Providers

#### SearchProvider

```typescript
// src/components/providers/SearchProvider/SearchProvider.tsx
interface SearchContextValue {
  searchState: SearchState;
  setQuery: (query: string) => void;
  setLocation: (location: string) => void;
  updateFilters: (filters: Partial<FilterOptions>) => void;
  resetFilters: () => void;
}

const SearchContext = createContext<SearchContextValue | undefined>(undefined);

export const SearchProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [searchState, setSearchState] = useState<SearchState>({
    query: '',
    location: '',
    filters: {
      activityType: [],
      priceRange: [1, 4],
      rating: 0,
      distance: 25,
      type: []
    }
  });

  const value = useMemo(() => ({
    searchState,
    setQuery: (query: string) => setSearchState(prev => ({ ...prev, query })),
    setLocation: (location: string) => setSearchState(prev => ({ ...prev, location })),
    updateFilters: (filters: Partial<FilterOptions>) =>
      setSearchState(prev => ({ ...prev, filters: { ...prev.filters, ...filters } })),
    resetFilters: () => setSearchState(prev => ({ ...prev, filters: defaultFilters }))
  }), [searchState]);

  return <SearchContext.Provider value={value}>{children}</SearchContext.Provider>;
};

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error('useSearch must be used within SearchProvider');
  }
  return context;
};
```

**Best Practices:**
- Memoize context values to prevent unnecessary re-renders
- Provide custom hooks for consuming context
- Throw errors when context is used incorrectly
- Type context values properly

## Accessibility Requirements

### WCAG 2.1 AA Compliance

1. **Keyboard Navigation**
   - All interactive elements must be keyboard accessible
   - Visible focus indicators required
   - Logical tab order maintained

2. **Screen Reader Support**
   - Use semantic HTML elements
   - Provide ARIA labels for non-semantic elements
   - Use ARIA live regions for dynamic content
   - Include skip links for main content

3. **Color Contrast**
   - Minimum 4.5:1 for normal text
   - Minimum 3:1 for large text (18pt+)
   - Don't rely on color alone for information

4. **Form Accessibility**
   - Associate labels with inputs
   - Provide error messages
   - Use fieldsets for grouped inputs
   - Indicate required fields

### Example: Accessible Filter Panel

```typescript
<aside
  className="filter-panel"
  role="complementary"
  aria-label="Search filters"
>
  <h2 id="filter-heading">Filter Results</h2>
  <div role="group" aria-labelledby="filter-heading">
    {/* Filter controls */}
  </div>
  <div role="status" aria-live="polite" aria-atomic="true">
    {resultCount} locations found
  </div>
</aside>
```

## Performance Optimization

### 1. Code Splitting

```typescript
// Lazy load route components
const LocationDetails = lazy(() => import('@/components/features/location/LocationDetails'));

// Use Suspense for loading states
<Suspense fallback={<LoadingSpinner />}>
  <LocationDetails id={locationId} />
</Suspense>
```

### 2. Memoization

```typescript
// Memoize expensive computations
const sortedLocations = useMemo(
  () => locations.sort((a, b) => a.distance - b.distance),
  [locations]
);

// Memoize callbacks to prevent re-renders
const handleSelect = useCallback(
  (id: string) => {
    navigate(`/location/${id}`);
  },
  [navigate]
);
```

### 3. Virtual Scrolling

For large lists of results:

```typescript
import { useVirtualizer } from '@tanstack/react-virtual';

const VirtualizedResults: React.FC<{ locations: FitnessLocation[] }> = ({ locations }) => {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: locations.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 200,
  });

  // Render only visible items
};
```

## Testing Components

See [TESTING.md](./TESTING.md) for detailed testing strategies.

### Quick Example

```typescript
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('calls onClick when clicked', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click me</Button>);

    fireEvent.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('shows loading state', () => {
    render(<Button loading>Submit</Button>);

    expect(screen.getByRole('button')).toHaveAttribute('aria-busy', 'true');
  });
});
```

## Component Checklist

Before committing a new component, ensure:

- [ ] TypeScript props interface defined
- [ ] Accessibility attributes included (ARIA, semantic HTML)
- [ ] Keyboard navigation supported
- [ ] Loading and error states handled
- [ ] Responsive design implemented
- [ ] Unit tests written (>80% coverage)
- [ ] Performance optimizations applied (memoization where needed)
- [ ] Documentation comments added
- [ ] No console errors or warnings

## Resources

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [ARIA Authoring Practices](https://www.w3.org/WAI/ARIA/apg/)
- [React Performance Optimization](https://react.dev/learn/render-and-commit)
