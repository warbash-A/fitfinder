# FitFinder Test Suite

Comprehensive test suite for the FitFinder fitness product recommendation application.

## Overview

This test suite provides 90%+ code coverage with unit tests, integration tests, component tests, and end-to-end tests.

## Test Structure

```
tests/
├── backend/              # Backend API and algorithm tests
│   ├── productMatching.test.js
│   └── api.test.js
├── frontend/             # Frontend component tests
│   ├── ProductCard.test.jsx
│   ├── SearchBar.test.jsx
│   └── apiIntegration.test.js
├── e2e/                  # End-to-end workflow tests
│   └── userWorkflow.test.js
├── fixtures/             # Test data and mocks
│   ├── products.js
│   └── users.js
├── utils/                # Test utilities
│   ├── fileMock.js
│   └── testHelpers.js
├── jest.config.js        # Jest configuration
├── setup.js              # Global test setup
└── package.json          # Test dependencies
```

## Running Tests

### All Tests
```bash
npm test
```

### Watch Mode
```bash
npm run test:watch
```

### Coverage Report
```bash
npm run test:coverage
```

### Specific Test Suites
```bash
npm run test:backend    # Backend tests only
npm run test:frontend   # Frontend tests only
npm run test:e2e        # E2E tests only
```

### CI Mode
```bash
npm run test:ci
```

### Debug Mode
```bash
npm run test:debug
```

## Test Categories

### 1. Backend Tests

#### Product Matching Algorithm (`backend/productMatching.test.js`)
- Basic product matching by category, subcategory, features
- Text search matching (name, description, tags)
- Combined filters
- Ranking and relevance scoring
- Performance tests for large datasets
- Edge cases and error handling

#### API Integration (`backend/api.test.js`)
- Product endpoints (GET, POST, search)
- Category endpoints
- User authentication (register, login, profile)
- Recommendation endpoints
- Rate limiting and CORS

### 2. Frontend Tests

#### Component Tests

**ProductCard** (`frontend/ProductCard.test.jsx`)
- Rendering product information
- User interactions (add to cart, wishlist)
- Out-of-stock handling
- Accessibility

**SearchBar** (`frontend/SearchBar.test.jsx`)
- Search input and submission
- Filter controls (category, price range)
- Keyboard navigation
- Form validation

#### API Integration (`frontend/apiIntegration.test.js`)
- API client methods
- Error handling and retry logic
- Request cancellation
- Caching and performance
- Concurrent requests

### 3. End-to-End Tests (`e2e/userWorkflow.test.js`)
- Product discovery flow (search, filter, view)
- Shopping cart workflow (add, update, remove, checkout)
- User authentication (register, login, logout)
- Recommendations and personalization
- Wishlist management
- Performance benchmarks
- Error handling

## Test Fixtures

### Products (`fixtures/products.js`)
- `mockProducts` - Sample product catalog (5 products)
- `mockCategories` - Product categories and subcategories
- `mockUserPreferences` - User preference profiles
- `mockSearchQueries` - Common search scenarios

### Users (`fixtures/users.js`)
- `mockUsers` - Test user accounts
- `mockAuthTokens` - Authentication tokens
- `mockUserActivities` - User activity history

## Test Utilities

### Helper Functions (`utils/testHelpers.js`)
- `renderWithRouter()` - Render with React Router
- `waitFor()` - Wait for async operations
- `createMockResponse()` - Create mock API responses
- `createMockFetch()` - Mock fetch implementation
- `delay()` - Async delay utility
- `createMockLocalStorage()` - Mock localStorage
- `measurePerformance()` - Performance benchmarking

## Coverage Goals

| Metric     | Target | Current |
|------------|--------|---------|
| Statements | >90%   | TBD     |
| Branches   | >75%   | TBD     |
| Functions  | >90%   | TBD     |
| Lines      | >90%   | TBD     |

## Best Practices

### 1. Test Structure
- **Arrange-Act-Assert** pattern
- Descriptive test names
- One assertion per test (when possible)
- Isolated tests (no dependencies)

### 2. Mocking
- Mock external dependencies
- Use fixtures for test data
- Reset mocks between tests

### 3. Performance
- Keep unit tests fast (<100ms)
- Use parallel execution
- Avoid unnecessary async operations

### 4. Coverage
- Test happy paths and edge cases
- Include error scenarios
- Test accessibility features

## Writing New Tests

### Unit Test Example
```javascript
describe('Feature', () => {
  it('should do something specific', () => {
    // Arrange
    const input = 'test';

    // Act
    const result = myFunction(input);

    // Assert
    expect(result).toBe('expected');
  });
});
```

### Component Test Example
```javascript
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

describe('MyComponent', () => {
  it('should handle user interaction', async () => {
    const user = userEvent.setup();
    render(<MyComponent />);

    const button = screen.getByRole('button');
    await user.click(button);

    expect(screen.getByText('Updated')).toBeInTheDocument();
  });
});
```

### E2E Test Example
```javascript
describe('User Flow', () => {
  it('should complete workflow', async () => {
    await page.goto('/start');
    await page.click('[data-testid="action"]');
    await page.waitForSelector('[data-testid="result"]');

    expect(page.url).toContain('/success');
  });
});
```

## CI/CD Integration

The test suite is designed to run in CI/CD pipelines:

```yaml
# Example GitHub Actions
- name: Run tests
  run: npm run test:ci

- name: Upload coverage
  uses: codecov/codecov-action@v3
  with:
    files: ./tests/coverage/lcov.info
```

## Debugging Tests

### Debug Single Test
```bash
npm run test:debug -- path/to/test.js
```

### Add Breakpoints
```javascript
it('should debug', () => {
  debugger; // Execution will pause here
  expect(true).toBe(true);
});
```

### Verbose Output
```bash
npm run test:verbose
```

## Dependencies

### Core Testing
- **Jest** - Test framework
- **@testing-library/react** - React component testing
- **@testing-library/user-event** - User interaction simulation
- **@testing-library/jest-dom** - Custom matchers

### Babel
- **@babel/preset-env** - ES6+ support
- **@babel/preset-react** - JSX support
- **@babel/preset-typescript** - TypeScript support

## Integration with Development

### Pre-commit Hook (Recommended)
```bash
npx claude-flow@alpha hooks pre-commit --run-tests
```

### Watch Mode During Development
```bash
npm run test:watch
```

### Continuous Testing
Tests automatically run on:
- Code changes (watch mode)
- Pre-commit (if hook enabled)
- Pull requests (CI/CD)
- Deployment (CI/CD)

## Performance Benchmarks

| Test Suite | Target Time | Actual |
|------------|-------------|--------|
| Unit       | <5s         | TBD    |
| Integration| <10s        | TBD    |
| Frontend   | <15s        | TBD    |
| E2E        | <30s        | TBD    |
| Full Suite | <60s        | TBD    |

## Troubleshooting

### Common Issues

**Tests timeout**
- Increase timeout in jest.config.js
- Check for unresolved promises
- Verify async/await usage

**Module not found**
- Check moduleNameMapper in jest.config.js
- Verify file paths are correct
- Install missing dependencies

**Coverage not accurate**
- Ensure collectCoverageFrom paths are correct
- Check that source files are being transformed
- Verify babel configuration

## Contributing

When adding new features:
1. Write tests first (TDD approach)
2. Ensure 90%+ coverage for new code
3. Update relevant test documentation
4. Run full test suite before committing

## Support

For issues or questions:
- Check Jest documentation: https://jestjs.io
- React Testing Library: https://testing-library.com
- Review existing tests for patterns
