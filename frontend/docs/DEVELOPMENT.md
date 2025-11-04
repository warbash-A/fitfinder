# Development Workflow & Best Practices

This document outlines the development workflow, coding standards, and best practices for contributing to the FitFinder frontend application.

## Development Environment Setup

### Required Tools

- **Node.js**: >= 18.0.0 (LTS recommended)
- **npm**: >= 9.0.0
- **Git**: Latest stable version
- **Code Editor**: VS Code (recommended) or equivalent

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "dbaeumer.vscode-eslint",
    "esbenp.prettier-vscode",
    "bradlc.vscode-tailwindcss",
    "ms-vscode.vscode-typescript-next",
    "streetsidesoftware.code-spell-checker"
  ]
}
```

### Initial Setup

```bash
# Clone the repository
git clone <repository-url>
cd fitfinder/frontend

# Install dependencies
npm install

# Verify setup
npm run typecheck
npm run lint
npm test -- --run

# Start development server
npm run dev
```

## Git Workflow

### Branch Naming Convention

```
feature/<issue-number>-brief-description
bugfix/<issue-number>-brief-description
hotfix/<issue-number>-brief-description
refactor/<brief-description>
docs/<brief-description>
```

**Examples:**
- `feature/123-add-location-filter`
- `bugfix/456-fix-search-crash`
- `refactor/improve-performance`
- `docs/update-component-guide`

### Commit Messages

Follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, no logic change)
- `refactor`: Code refactoring
- `perf`: Performance improvements
- `test`: Adding or updating tests
- `chore`: Build process or auxiliary tool changes

**Examples:**

```bash
feat(search): add distance filter to search results

Implement distance-based filtering with slider component.
Users can now filter locations by maximum distance.

Closes #123
```

```bash
fix(location-card): resolve keyboard navigation issue

Fixed focus trap in LocationCard component. Enter and Space
keys now properly trigger card selection.

Fixes #456
```

### Pull Request Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/123-add-feature
   ```

2. **Make Changes**
   - Write code following our standards
   - Add tests for new functionality
   - Update documentation as needed

3. **Pre-commit Checks**
   ```bash
   npm run typecheck
   npm run lint
   npm test -- --run
   npm run build
   ```

4. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat(scope): description"
   ```

5. **Push and Create PR**
   ```bash
   git push origin feature/123-add-feature
   ```

6. **PR Checklist**
   - [ ] All tests passing
   - [ ] Type checking passes
   - [ ] Linting passes
   - [ ] Code coverage maintained/improved
   - [ ] Documentation updated
   - [ ] Accessibility verified
   - [ ] No console errors or warnings

## Code Style Guidelines

### TypeScript Standards

#### Use Strict TypeScript

```typescript
// ✅ GOOD - Explicit types
interface ButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ onClick, children, variant = 'primary', disabled = false }) => {
  // Implementation
};

// ❌ BAD - Implicit any
const Button = ({ onClick, children, variant, disabled }) => {
  // Implementation
};
```

#### Avoid `any` Type

```typescript
// ✅ GOOD - Proper typing
function filterLocations(locations: FitnessLocation[], filters: FilterOptions): FitnessLocation[] {
  return locations.filter(loc => meetsFilterCriteria(loc, filters));
}

// ❌ BAD - Using any
function filterLocations(locations: any, filters: any): any {
  return locations.filter((loc: any) => meetsFilterCriteria(loc, filters));
}
```

#### Use Type Guards

```typescript
// ✅ GOOD - Type guard
function isFitnessLocation(obj: unknown): obj is FitnessLocation {
  return (
    typeof obj === 'object' &&
    obj !== null &&
    'id' in obj &&
    'name' in obj &&
    'type' in obj
  );
}

// Usage
const data: unknown = await fetchData();
if (isFitnessLocation(data)) {
  // TypeScript knows data is FitnessLocation here
  console.log(data.name);
}
```

### React Best Practices

#### Component Structure

```typescript
// ✅ GOOD - Well-structured component
import { useState, useCallback, useMemo } from 'react';
import type { FitnessLocation } from '@/types';

interface LocationListProps {
  locations: FitnessLocation[];
  onLocationSelect: (id: string) => void;
}

export const LocationList: React.FC<LocationListProps> = ({ locations, onLocationSelect }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const handleSelect = useCallback((id: string) => {
    setSelectedId(id);
    onLocationSelect(id);
  }, [onLocationSelect]);

  const sortedLocations = useMemo(
    () => [...locations].sort((a, b) => a.distance - b.distance),
    [locations]
  );

  return (
    <ul className="location-list" role="list">
      {sortedLocations.map(location => (
        <LocationCard
          key={location.id}
          location={location}
          onSelect={handleSelect}
          isSelected={location.id === selectedId}
        />
      ))}
    </ul>
  );
};
```

#### State Management

```typescript
// ✅ GOOD - Proper state updates
const [filters, setFilters] = useState<FilterOptions>(defaultFilters);

// Update specific filter
const updateDistance = useCallback((distance: number) => {
  setFilters(prev => ({ ...prev, distance }));
}, []);

// ❌ BAD - Mutating state
const updateDistance = (distance: number) => {
  filters.distance = distance; // Don't mutate!
  setFilters(filters);
};
```

#### Effect Dependencies

```typescript
// ✅ GOOD - All dependencies listed
useEffect(() => {
  const fetchData = async () => {
    const results = await searchLocations(query, filters);
    setResults(results);
  };
  fetchData();
}, [query, filters]); // All external values used inside

// ❌ BAD - Missing dependencies
useEffect(() => {
  const fetchData = async () => {
    const results = await searchLocations(query, filters);
    setResults(results);
  };
  fetchData();
}, [query]); // Missing 'filters'!
```

### Performance Optimization

#### Memoization

```typescript
// ✅ GOOD - Memoize expensive computations
const expensiveValue = useMemo(() => {
  return locations
    .filter(applyFilters)
    .sort(sortByRelevance)
    .slice(0, 20);
}, [locations, filters]);

// ✅ GOOD - Memoize callbacks
const handleSearch = useCallback((query: string) => {
  setSearchQuery(query);
  fetchResults(query);
}, [fetchResults]);

// ❌ BAD - Creating new objects in render
function LocationCard({ location }) {
  const style = { color: 'blue' }; // New object every render!
  return <div style={style}>{location.name}</div>;
}
```

#### Lazy Loading

```typescript
// ✅ GOOD - Lazy load heavy components
const LocationMap = lazy(() => import('@/components/features/location/LocationMap'));

function LocationDetails() {
  return (
    <Suspense fallback={<MapSkeleton />}>
      <LocationMap locationId={id} />
    </Suspense>
  );
}
```

### Accessibility Standards

#### Semantic HTML

```typescript
// ✅ GOOD - Semantic structure
<main>
  <h1>Find Fitness Locations</h1>
  <form role="search">
    <label htmlFor="search-input">Search</label>
    <input id="search-input" type="search" />
  </form>
  <section aria-label="Search results">
    <ul role="list">
      {/* Results */}
    </ul>
  </section>
</main>

// ❌ BAD - Divs everywhere
<div>
  <div className="title">Find Fitness Locations</div>
  <div>
    <div>Search</div>
    <div><div contentEditable /></div>
  </div>
  <div>
    <div>{/* Results */}</div>
  </div>
</div>
```

#### ARIA Labels

```typescript
// ✅ GOOD - Proper ARIA usage
<button
  onClick={handleClose}
  aria-label="Close dialog"
  aria-controls="modal-content"
>
  <CloseIcon aria-hidden="true" />
</button>

// Live region for dynamic content
<div role="status" aria-live="polite" aria-atomic="true">
  {`${resultCount} locations found`}
</div>
```

#### Keyboard Navigation

```typescript
// ✅ GOOD - Keyboard support
const handleKeyDown = (e: React.KeyboardEvent) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    handleSelect();
  }
  if (e.key === 'Escape') {
    handleClose();
  }
};

<div
  role="button"
  tabIndex={0}
  onClick={handleSelect}
  onKeyDown={handleKeyDown}
  aria-label="Select location"
>
  {content}
</div>
```

## Error Handling

### Component Error Boundaries

```typescript
// src/components/common/ErrorBoundary/ErrorBoundary.tsx
import { Component, ErrorInfo, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Log to error reporting service
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback || <DefaultErrorFallback error={this.state.error} />;
    }

    return this.props.children;
  }
}
```

### Async Error Handling

```typescript
// ✅ GOOD - Proper error handling
const [error, setError] = useState<Error | null>(null);
const [loading, setLoading] = useState(false);

const fetchLocations = async () => {
  setLoading(true);
  setError(null);

  try {
    const data = await api.searchLocations(query);
    setResults(data);
  } catch (err) {
    setError(err instanceof Error ? err : new Error('Unknown error'));
    // Optionally log to error tracking service
  } finally {
    setLoading(false);
  }
};

// Display error to user
{error && (
  <div role="alert" className="error-message">
    <strong>Error:</strong> {error.message}
  </div>
)}
```

## File Organization

### Component File Structure

```
ComponentName/
├── ComponentName.tsx           # Component implementation
├── ComponentName.test.tsx      # Component tests
├── ComponentName.module.css    # Component styles (if using CSS modules)
├── types.ts                    # Component-specific types
├── utils.ts                    # Component-specific utilities
└── index.ts                    # Public exports
```

### Import Order

```typescript
// 1. React and external libraries
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// 2. Internal absolute imports (using @/ alias)
import { Button } from '@/components/common/Button';
import { useFetch } from '@/hooks/useFetch';
import type { FitnessLocation } from '@/types';

// 3. Relative imports
import { filterLocations } from './utils';
import type { LocationCardProps } from './types';

// 4. Styles
import './LocationCard.css';
```

## Security Best Practices

### Input Sanitization

```typescript
// ✅ GOOD - Sanitize user input
import DOMPurify from 'dompurify';

function UserReview({ content }: { content: string }) {
  const sanitized = DOMPurify.sanitize(content);
  return <div dangerouslySetInnerHTML={{ __html: sanitized }} />;
}
```

### Safe Data Rendering

```typescript
// ✅ GOOD - Safe rendering (React escapes by default)
<div>{userInput}</div>

// ⚠️ CAUTION - Only with sanitized data
<div dangerouslySetInnerHTML={{ __html: sanitizedHtml }} />

// ❌ NEVER - Direct HTML injection
<div innerHTML={userInput} /> // This doesn't work in React, good!
```

### Environment Variables

```typescript
// ✅ GOOD - Use environment variables for config
const API_URL = import.meta.env.VITE_API_URL;
const API_KEY = import.meta.env.VITE_API_KEY;

// Never commit .env files with secrets
// Use .env.example for documentation
```

## Code Review Checklist

### For Authors

- [ ] Code follows TypeScript best practices
- [ ] All props and state properly typed
- [ ] Components are accessible (ARIA, keyboard nav)
- [ ] Tests written and passing (>80% coverage)
- [ ] No console.log statements
- [ ] Error handling implemented
- [ ] Performance optimized (memoization where needed)
- [ ] Documentation updated
- [ ] Responsive design implemented
- [ ] Browser compatibility verified

### For Reviewers

- [ ] Code is clear and maintainable
- [ ] TypeScript types are appropriate
- [ ] No potential security issues
- [ ] Accessibility standards met
- [ ] Tests are comprehensive
- [ ] Performance considerations addressed
- [ ] Error handling is robust
- [ ] Consistent with project patterns
- [ ] Documentation is accurate

## Common Pitfalls

### 1. Stale Closures

```typescript
// ❌ BAD - Stale closure
const [count, setCount] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setCount(count + 1); // Always uses initial count value!
  }, 1000);
  return () => clearInterval(interval);
}, []); // Empty deps = stale closure

// ✅ GOOD - Use functional update
useEffect(() => {
  const interval = setInterval(() => {
    setCount(prev => prev + 1);
  }, 1000);
  return () => clearInterval(interval);
}, []);
```

### 2. Missing Cleanup

```typescript
// ❌ BAD - No cleanup
useEffect(() => {
  const subscription = api.subscribe(handleUpdate);
}, []);

// ✅ GOOD - Proper cleanup
useEffect(() => {
  const subscription = api.subscribe(handleUpdate);
  return () => subscription.unsubscribe();
}, [handleUpdate]);
```

### 3. Unnecessary Re-renders

```typescript
// ❌ BAD - New object every render
function Parent() {
  return <Child config={{ theme: 'dark' }} />; // New object!
}

// ✅ GOOD - Memoize object
function Parent() {
  const config = useMemo(() => ({ theme: 'dark' }), []);
  return <Child config={config} />;
}
```

## Continuous Integration

The project uses GitHub Actions for CI/CD:

```yaml
# Runs on every push and PR
- TypeScript compilation check
- ESLint (no warnings allowed)
- Vitest tests (must pass)
- Coverage report (>80% required)
- Build verification
```

## Resources

- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app/)
- [TypeScript Do's and Don'ts](https://www.typescriptlang.org/docs/handbook/declaration-files/do-s-and-don-ts.html)
- [React Best Practices](https://react.dev/learn)
- [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Conventional Commits](https://www.conventionalcommits.org/)

## Getting Help

- Check documentation in `/frontend/docs`
- Review similar components for patterns
- Ask in team chat or create a GitHub discussion
- Refer to linked resources above

---

**Remember**: Write code for humans first, machines second. Clarity and maintainability are more important than clever solutions.
