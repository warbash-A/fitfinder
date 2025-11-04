# FitFinder Frontend

Modern React frontend for the FitFinder B2C product finder application.

## Features

- **Modern UI**: Clean, responsive design with Tailwind CSS
- **Product Discovery**: Advanced search with multiple criteria
- **Smart Recommendations**: AI-powered product recommendations
- **Category Navigation**: Hierarchical category filtering
- **Product Details**: Comprehensive product information with image galleries
- **Type Safety**: Full TypeScript implementation
- **Mobile-First**: Responsive design optimized for all devices

## Tech Stack

- **React 18**: Modern React with hooks and functional components
- **TypeScript**: Full type safety throughout the application
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **React Router**: Client-side routing
- **Axios**: HTTP client for API communication
- **Vite**: Fast build tool and development server
- **Lucide React**: Beautiful icon library

## Project Structure

```
frontend/
├── components/          # React components
│   ├── ProductCard.tsx         # Individual product display
│   ├── ProductList.tsx         # Grid of products
│   ├── SearchBar.tsx           # Advanced search interface
│   ├── CategoryFilter.tsx      # Category navigation
│   ├── RecommendationEngine.tsx # AI recommendations
│   └── ProductDetail.tsx       # Detailed product view
├── services/           # API integration
│   └── api.ts          # API service layer
├── hooks/              # Custom React hooks
│   ├── useProducts.ts  # Product fetching hook
│   └── useProduct.ts   # Single product hook
├── types/              # TypeScript definitions
│   └── index.ts        # Type definitions
├── styles/             # Global styles
│   └── index.css       # Tailwind CSS entry point
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.html          # HTML template

## Getting Started

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

Build for production:

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

## Components

### ProductCard
Displays individual product information with image, price, rating, and quick actions.

### ProductList
Responsive grid layout for displaying multiple products with loading and error states.

### SearchBar
Advanced search interface with:
- Text search
- Price range filtering
- Brand filtering
- Rating filtering
- Sorting options
- Stock availability toggle

### CategoryFilter
Hierarchical category navigation with:
- Expandable subcategories
- Product counts
- Active category highlighting

### RecommendationEngine
AI-powered product recommendations with:
- Personalized suggestions
- Recommendation reasons
- Carousel navigation

### ProductDetail
Comprehensive product view featuring:
- Image gallery
- Detailed specifications
- Reviews and ratings
- Add to cart functionality
- Similar products

## API Integration

The frontend communicates with the backend API through the `apiService` singleton:

```typescript
import { apiService } from '@/services/api';

// Search products
const response = await apiService.searchProducts(criteria, pagination);

// Get product details
const product = await apiService.getProduct(productId);

// Get recommendations
const recommendations = await apiService.getRecommendations();
```

## State Management

Uses React hooks and Context API for state management:
- `useProducts` - Product search and filtering
- `useProduct` - Single product fetching
- Local state for favorites and cart

## Responsive Design

Mobile-first approach with breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## Performance Optimizations

- Lazy loading images
- Code splitting with React Router
- Memoized components
- Efficient re-rendering with React hooks
- Optimized API calls

## Future Enhancements

- User authentication
- Shopping cart persistence
- Wishlist management
- Product reviews
- Advanced filters (color, size, etc.)
- Comparison tool
- Recently viewed products

## License

MIT
