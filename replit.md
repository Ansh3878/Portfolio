# Personal Portfolio Application

## Overview

This is a modern full-stack portfolio website built with React and Express.js. The application showcases a developer's skills, projects, and contact information with an elegant dark theme and smooth animations. It features a single-page application design with sections for hero/home, about, skills, projects, and contact information.

The portfolio includes interactive elements like particle backgrounds, 3D animations using Three.js, smooth scrolling navigation, and a contact form with toast notifications. The design emphasizes modern web aesthetics with glassmorphism effects, gradient text, and responsive layouts.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The client-side is built as a React SPA using Vite as the build tool and development server. The application follows a component-based architecture with:

- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: React Query for server state management and built-in React hooks for local state
- **UI Framework**: Custom component library based on Radix UI primitives with shadcn/ui styling
- **Styling**: Tailwind CSS with custom CSS variables for theming, including dark mode support
- **Animations**: CSS-based animations with Intersection Observer for scroll-triggered effects
- **3D Graphics**: Three.js integration for interactive 3D elements

The frontend structure separates concerns with dedicated directories for components, pages, hooks, and utilities. Components are organized into UI primitives and feature-specific components.

### Backend Architecture
The server-side uses Express.js with a minimal REST API structure:

- **Framework**: Express.js with TypeScript support
- **Development**: Hot reload support via Vite integration in development mode
- **Storage Interface**: Abstracted storage layer with in-memory implementation (MemStorage)
- **Error Handling**: Centralized error handling middleware
- **Logging**: Request/response logging for API endpoints

The backend follows a clean architecture pattern with separated concerns for routing, storage, and server setup. The storage interface allows for easy swapping between different persistence layers.

### Database Layer
Currently implements an in-memory storage system for user data with a clean interface that can be extended:

- **Schema Definition**: Drizzle ORM schema with PostgreSQL dialect configuration
- **Type Safety**: Zod validation schemas generated from Drizzle schemas
- **Migration Support**: Drizzle Kit configured for database migrations
- **Future PostgreSQL**: Infrastructure prepared for Neon Database serverless PostgreSQL

### Build and Development
The application uses a modern toolchain optimized for development experience:

- **Build Tool**: Vite for fast development and optimized production builds
- **TypeScript**: Full TypeScript support across client and server
- **Module Resolution**: ESM modules with path aliases for clean imports
- **Development Server**: Integrated development server with HMR and error overlays
- **Production Build**: Separate builds for client (static assets) and server (Node.js bundle)

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL provider configured via DATABASE_URL environment variable
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect support

### UI and Styling
- **Radix UI**: Headless UI primitives for accessible components (dialogs, dropdowns, forms, etc.)
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration
- **Lucide React**: Icon library for consistent iconography
- **Three.js**: 3D graphics library for interactive animations

### Development Tools
- **Vite**: Build tool and development server
- **TypeScript**: Type checking and development experience
- **ESBuild**: Fast JavaScript bundler for production server builds
- **Replit Integration**: Development environment plugins for Replit compatibility

### Form and Data Management
- **React Hook Form**: Form state management with Hookform resolvers
- **Zod**: Runtime type validation and schema definition
- **TanStack React Query**: Server state management and caching
- **Date-fns**: Date manipulation utilities

### Server Dependencies
- **Express.js**: Web application framework
- **Connect-pg-simple**: PostgreSQL session store (prepared for future use)
- **CORS and Security**: Standard Express middleware for API security