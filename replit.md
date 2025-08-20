# Vibecoding Portfolio Website

## Overview

This is a modern portfolio website built with a full-stack architecture featuring a React frontend and Express backend. The project showcases a creative agency called "Vibecoding" with sections for services, testimonials, and contact information. The application is designed with a dark, neon-themed aesthetic using modern web technologies and follows a monorepo structure with shared types and schemas.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for type safety and modern component development
- **Vite** as the build tool and development server for fast hot module replacement
- **Tailwind CSS** with custom theming for utility-first styling and consistent design
- **shadcn/ui** component library providing accessible, customizable UI components built on Radix UI primitives
- **Framer Motion** for smooth animations and transitions throughout the user interface
- **Wouter** as a lightweight client-side routing solution
- **TanStack React Query** for server state management and data fetching

The frontend follows a component-based architecture with reusable UI components, custom hooks, and a clean separation of concerns. The application uses a single-page design with smooth scrolling navigation between sections.

### Backend Architecture  
- **Express.js** server with TypeScript for API development
- **Modular route registration** system for organizing API endpoints
- **Custom middleware** for request logging and error handling
- **Storage interface abstraction** allowing for flexible data persistence implementations
- **Development/production environment** configuration with Vite integration

The backend is structured with a clear separation between route definitions, storage logic, and server configuration. Currently uses in-memory storage but is designed to easily swap in database implementations.

### Database Schema
- **Drizzle ORM** with PostgreSQL dialect for type-safe database operations
- **User management** with username/password authentication schema
- **Zod validation** schemas derived from Drizzle tables for runtime type checking
- **Migration system** using drizzle-kit for database schema versioning

The database design follows a simple user model with plans for expansion. The ORM setup provides full TypeScript integration and compile-time query validation.

### Styling and Theming
- **CSS custom properties** for consistent theming across components
- **Dark mode optimized** color scheme with neon purple accents
- **Responsive design** with mobile-first approach using Tailwind breakpoints
- **Custom animations** and transitions for enhanced user experience

### Project Structure
- **Monorepo organization** with client, server, and shared directories
- **Shared type definitions** between frontend and backend for consistency
- **Path aliases** for clean imports and better developer experience
- **TypeScript configuration** spanning the entire project with strict type checking

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless** - Serverless PostgreSQL database connection for cloud deployment
- **drizzle-orm** and **drizzle-kit** - Type-safe ORM and migration tools for database management

### UI and Animation Libraries
- **@radix-ui/** components - Comprehensive set of accessible, unstyled UI primitives
- **framer-motion** - Production-ready motion library for React animations
- **class-variance-authority** - Utility for managing component variants and styling
- **tailwindcss** - Utility-first CSS framework for rapid UI development

### Development and Build Tools
- **vite** - Modern frontend build tool with fast development server
- **tsx** - TypeScript execution environment for Node.js development
- **esbuild** - Fast JavaScript bundler for production builds

### State Management and Data Fetching
- **@tanstack/react-query** - Powerful server state management and caching library
- **wouter** - Minimalist routing library for React applications

### Form Handling and Validation
- **react-hook-form** with **@hookform/resolvers** - Performant form library with validation
- **zod** - TypeScript-first schema validation library

### Additional Utilities
- **date-fns** - Modern JavaScript date utility library
- **nanoid** - Secure, URL-friendly unique ID generator
- **clsx** - Utility for constructing className strings conditionally