# FitFinder - B2C Product Finder Platform

> An intelligent product recommendation platform that helps consumers find the perfect products based on their preferences, needs, and budget.

## 🚀 Overview

FitFinder is a modern B2C e-commerce platform that uses intelligent matching algorithms to help users discover products across multiple categories including clothing, electronics, home goods, beauty products, and more.

## ✨ Features

- **Intelligent Product Matching** - Smart algorithm that scores products based on user preferences, budget, and requirements
- **Multi-Category Support** - Clothing, Electronics, Home Goods, Beauty, Sports & Outdoors
- **Advanced Search** - Filter by category, price, brand, rating, availability, and more
- **Personalized Recommendations** - AI-powered suggestions based on user behavior and preferences
- **Responsive Design** - Mobile-first approach with beautiful UI
- **RESTful API** - Well-documented API endpoints for easy integration
- **Type-Safe** - Full TypeScript support across frontend and backend

## 🏗️ Architecture

```
FitFinder/
├── src/
│   ├── backend/          # Node.js/Express API server
│   ├── frontend/         # React frontend application
│   └── database/         # Prisma schema and migrations
├── tests/                # Comprehensive test suite
├── docs/                 # Architecture documentation
├── .github/workflows/    # CI/CD pipelines
└── docker-compose.yml    # Local development environment
```

## 🛠️ Technology Stack

### Backend
- **Node.js** + **Express** - RESTful API server
- **TypeScript** - Type safety and better DX
- **Prisma** - Modern ORM for PostgreSQL
- **PostgreSQL** - Primary database
- **Redis** - Caching layer

### Frontend
- **React 18** - Modern UI framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling
- **Vite** - Fast build tool
- **Axios** - HTTP client

### DevOps
- **Docker** - Containerization
- **GitHub Actions** - CI/CD pipelines
- **Nginx** - Production web server
- **Jest** - Testing framework

## 🚀 Quick Start

### Prerequisites

- Node.js 20+
- PostgreSQL 14+
- Redis 7+
- Docker & Docker Compose (optional)

### Option 1: Docker (Recommended)

```bash
# Clone the repository
git clone <repository-url>
cd fitfinder

# Copy environment variables
cp .env.example .env

# Start all services
npm run docker:up

# The application will be available at:
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# Prisma Studio: http://localhost:5555
```

### Option 2: Local Development

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your database credentials

# Setup database
cd src/database
npm install
npm run db:migrate
npm run db:seed

# Start backend
cd ../backend
npm install
npm run dev

# Start frontend (in new terminal)
cd ../frontend
npm install
npm run dev
```

## 📖 Documentation

- **[Architecture Guide](docs/architecture.md)** - System design and technical decisions
- **[API Documentation](docs/API.md)** - Complete API reference
- **[Database Schema](src/database/README.md)** - Database design and queries
- **[DevOps Setup](docs/DEVOPS_SETUP.md)** - CI/CD and deployment guide

## 🧪 Testing

```bash
# Run all tests
npm test

# Run with coverage
npm run test:coverage

# Run specific test suites
npm run test:backend
npm run test:frontend
npm run test:e2e

# Watch mode
npm run test:watch
```

## 📦 Available Scripts

### Development
```bash
npm run dev              # Start all services in development mode
npm run build            # Build backend and frontend
npm start                # Start production servers
```

### Testing
```bash
npm test                 # Run all tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Generate coverage report
npm run test:integration # Integration tests
npm run test:e2e         # End-to-end tests
```

### Database
```bash
npm run db:migrate       # Run database migrations
npm run db:seed          # Seed database with sample data
npm run db:reset         # Reset database (WARNING: deletes all data)
npm run db:studio        # Open Prisma Studio
```

### Code Quality
```bash
npm run lint             # Run ESLint
npm run lint:fix         # Fix linting issues
npm run format           # Format code with Prettier
npm run typecheck        # TypeScript type checking
```

### Docker
```bash
npm run docker:up        # Start all Docker services
npm run docker:down      # Stop all Docker services
npm run docker:build     # Build Docker images
npm run docker:logs      # View Docker logs
npm run docker:clean     # Remove all Docker containers/volumes
```

## 🌐 API Endpoints

### Products
- `GET /api/products` - List products with filters
- `GET /api/products/:id` - Get product details
- `POST /api/products/search` - Advanced product search

### Recommendations
- `POST /api/recommendations` - Get personalized recommendations

### Categories
- `GET /api/categories` - List all categories

### Health
- `GET /api/health` - API health check

See [API Documentation](docs/API.md) for detailed endpoint specifications.

## 🔒 Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
# Backend
NODE_ENV=development
PORT=8000
API_URL=http://localhost:8000

# Database
DATABASE_URL=postgresql://postgres:password@localhost:5432/fitfinder
REDIS_URL=redis://localhost:6379

# Frontend
VITE_API_URL=http://localhost:8000

# Security
JWT_SECRET=your-secret-key
JWT_EXPIRES_IN=7d
```

See `.env.example` for complete list of environment variables.

## 🚢 Deployment

### Production Build

```bash
# Build all services
npm run build

# Build Docker images
docker-compose -f docker-compose.prod.yml build

# Deploy
docker-compose -f docker-compose.prod.yml up -d
```

### CI/CD

The project includes GitHub Actions workflows for:
- **Build & Test** - Automated testing on every push
- **Code Quality** - Linting, type checking, security scanning
- **Deployment** - Automated deployments to staging/production

See [DevOps Setup Guide](docs/DEVOPS_SETUP.md) for detailed deployment instructions.

## 🎯 Product Categories

FitFinder supports the following product categories:

- **Clothing** - Shirts, Pants, Shoes, Accessories
- **Electronics** - Smartphones, Laptops, Headphones, Tablets
- **Home Goods** - Furniture, Kitchen, Decor, Bedding
- **Beauty** - Skincare, Makeup, Haircare, Fragrance
- **Sports & Outdoors** - Fitness Equipment, Outdoor Gear

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Authors

- **Nate Aune** - Initial work

## 🙏 Acknowledgments

- Built with SPARC methodology and Claude Code
- Powered by modern web technologies
- Designed for scalability and performance

## 📞 Support

For issues, questions, or contributions:
- Open an issue on GitHub
- Check the [documentation](docs/)
- Review the [architecture guide](docs/architecture.md)

---

**Built with ❤️ using SPARC methodology and modern web technologies**
