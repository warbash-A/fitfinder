# FitFinder - Frontend Application

A modern, responsive React application for finding fitness classes, gyms, and studios.

## Features

- 🔍 **Real-time Search**: Instant search and filtering of fitness locations
- 🎯 **Advanced Filters**: Filter by activity type, price, rating, distance, and location type
- 📱 **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- 🎨 **Modern UI**: Clean, intuitive interface with smooth animations
- 📊 **Multiple Views**: Switch between grid and list layouts
- 💪 **Rich Content**: Detailed information including schedules, amenities, and reviews

## Getting Started

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm start
```

Opens at [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
```

## Tech Stack

- React 18 + TypeScript
- CSS3 with custom properties
- React Scripts

## Project Structure

```
frontend/
├── src/
│   ├── components/    # React components
│   ├── data/          # Mock data
│   ├── types/         # TypeScript types
│   └── styles/        # CSS styles
├── public/            # Static files
└── package.json
```

## Components

- **App.tsx** - Main application with state management
- **SearchBar.tsx** - Search and quick filters
- **FilterPanel.tsx** - Advanced filtering options
- **FitnessCard.tsx** - Individual location card
- **FitnessList.tsx** - Grid/list view container
- **Header.tsx** - Navigation header
- **Footer.tsx** - Application footer

## License

Part of the FitFinder application suite.
