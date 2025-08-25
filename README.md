# Pokémon Full-Stack Application

A modern full-stack web application built with React and Node.js that provides a comprehensive Pokémon browsing experience with search, pagination, and detailed views.

## Demo

### Search Functionality

![Search Demo](demos/search.gif)

### Pokémon Details Modal

![Pokemon Details Demo](demos/pokemon_details.gif)

## Architecture

### Client (`/client`)

- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and optimized builds
- **UI Library**: Mantine components with Tailwind CSS for styling
- **State Management**: Zustand for authentication and TanStack Query for server state
- **Icons**: Tabler Icons for consistent iconography

**Key Features:**

- Responsive design with mobile-first approach
- Real-time search with debouncing
- Modal-based detailed views
- JWT-based authentication with persistent sessions
- 3D tilt effects on interactive elements

### Server (`/server`)

- **Runtime**: Node.js with TypeScript
- **Framework**: Express.js with CORS support
- **Architecture**: Clean architecture with domain-driven design
- **Authentication**: JWT tokens with bcrypt password hashing
- **Data**: In-memory storage with structured Pokemon data
- **Testing**: Jest with comprehensive test coverage

**API Endpoints:**

- `POST /auth/login` - User authentication
- `GET /pokemon` - Paginated Pokemon list with search
- `GET /pokemon/:id` - Detailed Pokemon information

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Route-based page components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── services/       # API communication layer
│   │   ├── stores/         # Zustand state management
│   │   ├── types/          # TypeScript type definitions
│   │   └── utils/          # Helper functions and utilities
│   ├── public/             # Static assets
│   └── package.json
├── server/
│   ├── src/
│   │   ├── app/
│   │   │   ├── routes/     # Express route handlers
│   │   │   └── services/   # Business logic layer
│   │   ├── domain/         # Core business entities and types
│   │   ├── infra/          # Infrastructure and data access
│   │   └── shared/         # Shared utilities and middleware
│   └── package.json
├── demos/                  # Application demo GIFs
└── docker-compose.yml      # Container orchestration
```

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### Installation & Development

```bash
# Build and start application using docker
docker-compose build
docker-compose up
```

**Access URLs:**

- Frontend: http://localhost:5173
- Backend API: http://localhost:3001

## Features

### Authentication

- Secure login with `admin/admin` credentials
- JWT token-based session management
- Protected routes with automatic redirects
- Persistent authentication state

### Pokémon Browser

- Grid-based card layout with hover effects
- Real-time search functionality
- Smooth pagination with page indicators
- Responsive design for all screen sizes

### Detailed Views

- Modal-based Pokemon details
- Comprehensive information display (stats, abilities, types)
- Dynamic background colors based on Pokemon types
- Interactive 3D tilt effects (inspired by [CodePen example](https://codepen.io/rahulbaran/pen/vYxrqvq))

### Technical Highlights

- TypeScript throughout for type safety
- Comprehensive test coverage
- ESLint and Prettier for code quality
- Modern React patterns with hooks
- Clean architecture principles
- Docker containerization

## Available Scripts

```bash
# Development
pnpm dev          # Start development server
pnpm build        # Build for production
pnpm preview      # Preview production build

# Quality Assurance
pnpm test         # Run test suite
pnpm typecheck    # TypeScript validation
pnpm lint         # Code linting
pnpm format       # Code formatting
```

## Environment Configuration

### Server (`.env`)

```
PORT=3000
JWT_SECRET=your-secret-key
CORS_ORIGIN=http://localhost:5173
```

### Client (`.env`)

```
VITE_API_URL=http://localhost:3000
```

## Technology Stack

**Frontend:**

- React 18, TypeScript, Vite
- Mantine UI, Tailwind CSS
- TanStack Query, Zustand
- Tabler Icons, React Router

**Backend:**

- Node.js, Express, TypeScript
- JWT, bcrypt, CORS
- Jest testing framework

**DevOps:**

- Docker & Docker Compose
- ESLint, Prettier

## Development Notes

The server-side implementation was developed using ai-assisted programming with cursor IDE and claude-4-sonnet.
