# Personal Portfolio Application

## Overview

This is a modern, minimalistic portfolio website built with React and Express.js. The application showcases Anshul Sharma's skills, projects, and contact information with a clean dark theme and sophisticated scroll animations. It features a single-page application design with sections for hero/home, about, skills, projects, and contact information.

The portfolio emphasizes minimalist design principles with subtle particle backgrounds, smooth scroll-triggered animations, clean typography, and professional layouts. The design focuses on content hierarchy and readability while maintaining visual interest through carefully crafted animations and micro-interactions.

## User Preferences

Preferred communication style: Simple, everyday language.
Design preference: Minimalistic and clean design, professional appearance without childish elements.
Animation preference: Smooth scroll animations, subtle transitions, sophisticated effects.

## System Architecture

### Frontend Architecture
The client-side is built as a React SPA using Vite as the build tool and development server. The application follows a component-based architecture with:

- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: React Query for server state management and built-in React hooks for local state
- **UI Framework**: Minimalist design system with clean, professional components
- **Styling**: Tailwind CSS with custom CSS variables for a refined color palette and typography
- **Animations**: Sophisticated scroll-triggered animations using Intersection Observer with staggered effects
- **3D Graphics**: Subtle Three.js integration for ambient 3D elements
- **Particle System**: Custom canvas-based particle background with reduced visual noise

The frontend emphasizes clean design principles, removing unnecessary visual clutter while maintaining engaging user interactions. Components are designed to be content-focused with professional aesthetics.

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