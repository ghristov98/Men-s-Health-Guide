# Men's Health Guide - PDE5i Non-Responder Application

## Overview

This is a comprehensive web application providing educational content about PDE5 inhibitor non-responsiveness in men's health. The application features a full-stack architecture with user authentication, interactive AI chatbot assistance, content bookmarking, and admin management capabilities. Built as a medical education platform for healthcare providers and patients, it offers evidence-based information on treatment optimization strategies, contributing factors, and alternative therapeutic approaches.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a monorepo structure with clear separation between client-side React application, server-side Express API, and shared TypeScript schemas. The architecture emphasizes type safety, modern development practices, and seamless integration between frontend and backend components.

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type-safe component development
- **Build Tool**: Vite for fast development builds and optimized production bundles
- **Routing**: Wouter for lightweight client-side routing without heavy dependencies
- **State Management**: TanStack React Query for server state management and caching
- **UI Components**: Shadcn/ui component library built on Radix UI primitives for accessibility
- **Styling**: Tailwind CSS with CSS custom properties for theming and responsive design
- **Form Management**: React Hook Form with Zod validation resolvers for type-safe forms

### Backend Architecture
- **Runtime**: Node.js with Express.js framework for RESTful API endpoints
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations and migrations
- **Authentication**: Replit's OpenID Connect authentication system with session-based auth
- **Session Storage**: PostgreSQL-backed session store using connect-pg-simple for persistence
- **API Design**: RESTful APIs with proper error handling, logging middleware, and consistent response formats

### Key Features
- **Authentication System**: Secure OIDC authentication with automatic user management and session persistence
- **AI Chat Assistant**: OpenAI GPT-4 integration for medical education queries with conversation history
- **Content Bookmarking**: Personalized content saving system for users to track important sections
- **Admin Management**: Role-based access control with admin privileges for content and user management
- **Search Functionality**: Full-text search across guide content with relevant result ranking
- **Responsive Design**: Mobile-first approach with adaptive layouts and touch-friendly interfaces

### Database Schema
- **Users Table**: Core user information with Replit integration and admin role management
- **Sessions Table**: Authentication session persistence with configurable TTL
- **User Bookmarks**: Content bookmarking system for personalized content curation
- **Chat System**: Conversation and message tables for AI assistant interaction history

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL database with connection pooling via `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database toolkit with migration support and schema validation

### Authentication & Session Management
- **Replit OIDC**: OpenID Connect authentication provider for secure user authentication
- **Express Session**: Session management with PostgreSQL storage backend
- **Passport.js**: Authentication middleware for handling OIDC authentication flow

### AI Services
- **OpenAI API**: GPT-4 integration for intelligent medical education assistance and chat functionality

### UI & Component Libraries
- **Radix UI**: Accessible component primitives for building the user interface
- **Shadcn/ui**: Pre-built component library with consistent design system
- **Tailwind CSS**: Utility-first CSS framework for responsive design and theming
- **Lucide Icons**: Icon library for consistent visual elements throughout the application

### Development & Build Tools
- **Vite**: Frontend build tool with hot module replacement and optimized production builds
- **TypeScript**: Type safety across the entire application stack
- **ESBuild**: Fast JavaScript bundler for server-side code compilation
- **PostCSS**: CSS processing with Tailwind CSS integration and autoprefixer support