# Overview

"The Sound of My Day" is an interactive web application that allows users to paint their mood on a digital canvas while AI generates unique music in real time based on their brush strokes and emotional color choices. The app combines digital art creation with procedural audio generation to create an emotionally engaging, shareable experience that blends creativity with personal expression.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built with React and TypeScript using Vite as the build tool. The application follows a component-based architecture with:
- **Routing**: Uses Wouter for lightweight client-side routing with two main routes - landing page and painting canvas
- **State Management**: React hooks for local state management with TanStack Query for server state (though minimal API usage currently)
- **UI Framework**: Shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **Canvas Rendering**: HTML5 Canvas API for drawing functionality with custom hooks for canvas management
- **Audio Engine**: Web Audio API implementation for real-time music generation based on user interactions

## Backend Architecture
The backend uses Express.js with TypeScript in a minimal REST API configuration:
- **Server Framework**: Express.js with middleware for JSON parsing and request logging
- **Development Setup**: Vite integration for hot module replacement and development server
- **Storage Interface**: Abstracted storage layer with in-memory implementation (expandable to database)
- **Route Structure**: Placeholder API route structure with `/api` prefix for future endpoints

## Audio System Design
The application features a sophisticated real-time audio generation system:
- **Emotion Mapping**: Six distinct emotions (happy, calm, energetic, focused, creative, peaceful) each mapped to specific musical scales and instruments
- **Spatial Audio**: Canvas position (x, y coordinates) influences pitch and stereo panning
- **Real-time Synthesis**: Web Audio API oscillators and gain nodes create sounds immediately on brush strokes
- **Musical Scales**: Each emotion uses different musical scales (C major for happy, A minor for calm, etc.)

## Component Architecture
The painting interface is composed of modular components:
- **DrawingCanvas**: Handles all canvas interactions, touch/mouse events, and drawing logic
- **ColorPalette**: Emotion-based color selection with brush size controls
- **AudioVisualizer**: Real-time display of current audio parameters and playback status
- **AppHeader**: Navigation and playback controls

## Styling and Design System
Uses a comprehensive design system built on:
- **Tailwind CSS**: Utility-first CSS framework with custom CSS variables for theming
- **Design Tokens**: Consistent color palette, typography, and spacing using CSS custom properties
- **Component Variants**: Class Variance Authority for component styling variants
- **Responsive Design**: Mobile-first approach with touch-friendly interactions

# External Dependencies

## Core Framework Dependencies
- **React & TypeScript**: Frontend framework with type safety
- **Vite**: Build tool and development server with HMR support
- **Express.js**: Backend web framework
- **Wouter**: Lightweight routing library for React

## UI and Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Radix UI**: Unstyled, accessible UI primitives for complex components
- **Shadcn/ui**: Pre-built component library built on Radix UI
- **Class Variance Authority**: Component styling variants
- **Lucide React**: Icon library

## Database and Storage
- **Drizzle ORM**: TypeScript ORM for database operations
- **Neon Database**: PostgreSQL-compatible serverless database (configured but not actively used)
- **Connect PG Simple**: PostgreSQL session store for Express

## Development and Tooling
- **TSX**: TypeScript execution for development server
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS & Autoprefixer**: CSS processing tools

## Audio Processing
- **Web Audio API**: Native browser API for real-time audio synthesis and manipulation
- **No external audio libraries**: Custom implementation using browser-native audio capabilities

## State Management and Data Fetching
- **TanStack React Query**: Server state management and caching (minimal usage currently)
- **React Hook Form**: Form handling with validation (included but not actively used)
- **Zod**: Schema validation library

## Replit-specific Integration
- **Replit Vite Plugins**: Development error overlay and cartographer for Replit environment
- **Development Banner**: Replit development environment indicator