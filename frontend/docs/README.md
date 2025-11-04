# FitFinder - Frontend Application

A modern, accessible fitness location discovery platform built with React, TypeScript, and Vite.

## Overview

FitFinder helps users discover and book fitness locations including gyms, studios, outdoor activities, and virtual classes. The application provides intelligent search, filtering, and location-based recommendations.

## Tech Stack

- **Framework**: React 18.3
- **Language**: TypeScript 5.3 (Strict mode)
- **Build Tool**: Vite 5.0
- **Testing**: Vitest + React Testing Library
- **Code Quality**: ESLint + TypeScript ESLint

## Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

## Getting Started

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open automatically at `http://localhost:3000`

### Development

```bash
# Run development server with hot reload
npm run dev

# Run type checking
npm run typecheck

# Run linter
npm run lint

# Run all checks before committing
npm run typecheck && npm run lint
```

### Building

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

The build output will be in the `/frontend/dist` directory with:
- Source maps enabled for debugging
- Vendor chunks separated for optimal caching
- Optimized bundle size

### Testing

```bash
# Run tests in watch mode
npm test

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

Coverage reports are generated in:
- Text format (console output)
- JSON format (`coverage/coverage-final.json`)
- HTML format (`coverage/index.html`)

## Project Structure

```
frontend/
├── src/
│   ├── components/     # React components
│   ├── data/          # Data fetching and state management
│   ├── styles/        # Global styles and theme
│   └── types/         # TypeScript type definitions
├── tests/             # Test files
│   └── setup.ts       # Test configuration
├── public/            # Static assets
└── docs/              # Documentation
    ├── README.md          # This file
    ├── COMPONENTS.md      # Component documentation
    ├── TESTING.md         # Testing guide
    └── DEVELOPMENT.md     # Development workflow
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server on port 3000 |
| `npm run build` | Build for production with type checking |
| `npm run lint` | Run ESLint on TypeScript files |
| `npm run preview` | Preview production build locally |
| `npm test` | Run tests in watch mode |
| `npm run test:ui` | Open Vitest UI for interactive testing |
| `npm run test:coverage` | Generate test coverage report |
| `npm run typecheck` | Run TypeScript compiler without emitting |

## Path Aliases

The project uses TypeScript path aliases for cleaner imports:

```typescript
// Instead of: import { FitnessLocation } from '../../../types'
import { FitnessLocation } from '@/types';

// Instead of: import { setup } from '../../../tests/helpers'
import { setup } from '@tests/helpers';
```

## Environment Setup

### VS Code Extensions (Recommended)

- ESLint
- TypeScript and JavaScript Language Features
- Vite

### Browser DevTools

- React Developer Tools
- Redux DevTools (if using Redux)

## Key Features to Implement

1. **Search & Discovery**
   - Location-based search
   - Activity type filtering
   - Price range and rating filters
   - Distance-based sorting

2. **Location Details**
   - Detailed information display
   - Class schedules
   - Reviews and ratings
   - Amenities list

3. **Responsive Design**
   - Mobile-first approach
   - Grid and list view modes
   - Touch-friendly interactions

4. **Accessibility**
   - WCAG 2.1 AA compliance
   - Keyboard navigation
   - Screen reader support
   - ARIA labels and landmarks

## Performance Targets

- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3.0s
- **Lighthouse Score**: > 90
- **Bundle Size**: < 200KB (gzipped)

## Browser Support

- Chrome/Edge: Last 2 versions
- Firefox: Last 2 versions
- Safari: Last 2 versions
- Mobile Safari: iOS 12+
- Chrome Mobile: Last 2 versions

## Contributing

See [DEVELOPMENT.md](./DEVELOPMENT.md) for development workflow and coding standards.

## Troubleshooting

### Port 3000 already in use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or use a different port
npm run dev -- --port 3001
```

### Type errors after dependency update

```bash
# Clear TypeScript cache
rm -rf node_modules/.vite
npm run typecheck
```

### Tests failing after update

```bash
# Clear Vitest cache
npx vitest run --clearCache
npm test
```

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Vitest Documentation](https://vitest.dev)
- [Testing Library](https://testing-library.com/react)

## License

See LICENSE file in the root directory.
