# FitFinder Test Suite

Comprehensive test suite for the FitFinder React application using Vitest and React Testing Library.

## Test Structure

```
tests/
├── setup.ts                    # Test configuration and global setup
├── utils/
│   ├── testUtils.tsx          # Custom render functions and helpers
│   └── mockData.ts            # Mock fitness facility data
├── App.test.tsx               # Main application tests
├── SearchBar.test.tsx         # Search functionality tests
├── FilterPanel.test.tsx       # Filter interactions tests
├── FitnessCard.test.tsx       # Card rendering tests
├── FitnessList.test.tsx       # List rendering and layout tests
└── integration.test.tsx       # Full workflow integration tests
```

## Running Tests

### Run all tests
```bash
npm test
```

### Run tests in watch mode
```bash
npm test -- --watch
```

### Run tests with UI
```bash
npm run test:ui
```

### Run tests with coverage
```bash
npm run test:coverage
```

### Run specific test file
```bash
npm test SearchBar.test.tsx
```

### Run tests matching a pattern
```bash
npm test -- --grep "accessibility"
```

## Coverage Goals

- **Lines**: >80%
- **Functions**: >80%
- **Branches**: >75%
- **Statements**: >80%

## Test Categories

### Unit Tests

Test individual components in isolation:

- **App.test.tsx**: Main app rendering, state management, data flow
- **SearchBar.test.tsx**: Search input, user interaction, debouncing
- **FilterPanel.test.tsx**: Filter selection, reset functionality
- **FitnessCard.test.tsx**: Card rendering, favorites, click handlers
- **FitnessList.test.tsx**: List rendering, empty/loading states, pagination

### Integration Tests

Test complete user workflows:

- **integration.test.tsx**:
  - Search + filter combinations
  - Favorites persistence
  - Complex multi-step workflows
  - Performance with large datasets

## Test Utilities

### Custom Render

```typescript
import { renderWithProviders } from './utils/testUtils';

const { user } = renderWithProviders(<MyComponent />);
```

Provides:
- User event setup
- Provider wrapping (if needed)
- Cleanup after each test

### Mock Data

```typescript
import { mockFacilities, mockFacility, mockFilterOptions } from './utils/mockData';
```

Includes:
- 5 sample fitness facilities
- Filter options (types, price ranges, ratings, amenities)
- Complete facility data with all properties

### Helper Functions

```typescript
import {
  waitForUpdate,
  delay,
  isVisible,
  pressTab,
  pressEnter,
  pressEscape,
  checkAccessibility
} from './utils/testUtils';
```

## Testing Best Practices

### 1. Use User-Centric Queries

```typescript
// ✅ Good
screen.getByRole('button', { name: /submit/i })
screen.getByLabelText(/email/i)

// ❌ Avoid
screen.getByTestId('submit-button')
screen.getByClassName('email-input')
```

### 2. Test User Behavior

```typescript
// ✅ Good
await user.type(input, 'yoga');
expect(screen.getByText(/yoga serenity/i)).toBeInTheDocument();

// ❌ Avoid
expect(component.state.searchQuery).toBe('yoga');
```

### 3. Accessibility Testing

Every test suite includes:
- ARIA label verification
- Keyboard navigation tests
- Screen reader compatibility
- Semantic HTML structure

### 4. Async Testing

```typescript
// Wait for elements
await waitFor(() => {
  expect(screen.getByText(/loading/i)).not.toBeInTheDocument();
});

// User interactions are async
await user.click(button);
await user.type(input, 'text');
```

### 5. Test Organization

Use descriptive describe blocks:

```typescript
describe('ComponentName', () => {
  describe('Rendering', () => { /* ... */ });
  describe('User Interactions', () => { /* ... */ });
  describe('Accessibility', () => { /* ... */ });
  describe('Edge Cases', () => { /* ... */ });
  describe('Performance', () => { /* ... */ });
});
```

## TDD Approach

This test suite was created using Test-Driven Development:

1. **Write tests first** - Define expected behavior
2. **Implement components** - Make tests pass
3. **Refactor** - Improve code while keeping tests green

### Current Status

Tests are written and ready. Components need to be implemented to match the test specifications.

## Common Test Patterns

### Testing State Changes

```typescript
it('should update on user input', async () => {
  const { user } = renderWithProviders(<Component />);

  const input = screen.getByRole('textbox');
  await user.type(input, 'text');

  expect(input).toHaveValue('text');
});
```

### Testing API Calls

```typescript
it('should load data on mount', async () => {
  const mockFetch = vi.fn().mockResolvedValue(mockData);

  renderWithProviders(<Component />);

  await waitFor(() => {
    expect(mockFetch).toHaveBeenCalled();
  });
});
```

### Testing Error States

```typescript
it('should display error message', () => {
  renderWithProviders(<Component error="Failed to load" />);

  const alert = screen.getByRole('alert');
  expect(alert).toHaveTextContent(/failed to load/i);
});
```

## Debugging Tests

### View Test UI

```bash
npm run test:ui
```

Opens an interactive UI to explore tests.

### Debug Specific Test

```typescript
it.only('should do something', () => {
  // This test will run in isolation
});
```

### View DOM State

```typescript
import { screen } from '@testing-library/react';

screen.debug(); // Prints current DOM
screen.logTestingPlaygroundURL(); // Get testing playground URL
```

## CI/CD Integration

Tests are configured for continuous integration:

```yaml
# .github/workflows/test.yml
- run: npm test -- --coverage
- run: npm run test:coverage
```

## Troubleshooting

### Tests Timeout

Increase timeout in vitest.config.ts:

```typescript
export default defineConfig({
  test: {
    testTimeout: 10000
  }
});
```

### Mock Not Working

Ensure mocks are cleared:

```typescript
beforeEach(() => {
  vi.clearAllMocks();
});
```

### Coverage Not Meeting Threshold

Run coverage report to see uncovered lines:

```bash
npm run test:coverage
# Opens HTML report in coverage/index.html
```

## Resources

- [Vitest Documentation](https://vitest.dev/)
- [React Testing Library](https://testing-library.com/react)
- [Testing Library Queries](https://testing-library.com/docs/queries/about)
- [ARIA Roles Reference](https://www.w3.org/TR/wai-aria-1.1/#role_definitions)

## Contributing

When adding new tests:

1. Follow existing patterns and structure
2. Include accessibility tests
3. Test edge cases and error states
4. Maintain >80% coverage
5. Use descriptive test names
6. Add tests to appropriate describe blocks

---

**Last Updated**: November 2025
**Framework**: Vitest 1.0.4
**Test Library**: React Testing Library 14.1.2
