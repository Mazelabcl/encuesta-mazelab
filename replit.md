# Overview

This is a React-based form application for MazeLab's 2025 needs diagnosis system. The application presents users with a multi-step wizard to collect detailed information about their business requirements, project needs, and preferences. Built as a full-stack application with a modern React frontend and Express.js backend, it's designed to provide MazeLab with comprehensive client assessment data through an intuitive user experience.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool for fast development and optimized production builds
- **Routing**: Wouter for lightweight client-side routing, chosen over React Router for minimal bundle size
- **UI Framework**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling, providing accessible and customizable components
- **State Management**: TanStack Query (React Query) for server state management with local state handled through React hooks and custom wizard hook
- **Form Architecture**: Multi-step wizard pattern with centralized form state management through custom `useWizard` hook
- **Styling**: Tailwind CSS with CSS custom properties for theming, supporting both light and dark modes with neutral base color scheme
- **Animations**: Framer Motion integrated for smooth transitions between wizard steps

## Backend Architecture
- **Server Framework**: Express.js with TypeScript for type safety and modern JavaScript features
- **API Design**: RESTful API with form submission endpoints (`/api/form-submission`) and admin endpoints for retrieving submissions
- **Data Storage**: Configurable storage layer with interface-based design - currently using in-memory storage (MemStorage class) with easy migration path to database storage
- **Error Handling**: Centralized error middleware with proper HTTP status codes and validation error handling
- **Development Setup**: Integrated with Vite for hot module replacement and seamless full-stack development experience

## Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- **Schema Design**: Single `form_submissions` table with JSON columns for flexible data structures including contact info, company profile, project requirements, and user preferences
- **Data Validation**: Zod schemas integrated with Drizzle for runtime type checking and API validation
- **Migrations**: Drizzle Kit configured for schema migrations with PostgreSQL dialect

## Form Structure
The application implements a 6-step wizard flow:
1. **Welcome Step**: Brand introduction and user onboarding
2. **Contact Step**: Basic contact information collection
3. **Company Profile**: Business focus and company size details
4. **Project Requirements**: Client sectors, budget, and project specifications
5. **Preferences**: Pain points, priorities, and communication preferences
6. **Thank You**: Completion confirmation with next steps

Each step includes validation, progress tracking, and smooth transitions with the ability to navigate backwards through completed steps.

# External Dependencies

- **Database**: Neon Database (PostgreSQL serverless) for production data storage with connection pooling
- **UI Components**: Radix UI primitives for accessible, unstyled foundational components
- **Fonts**: Google Fonts (Inter and Space Grotesk) for typography - Inter for body text, Space Grotesk for display text
- **Icons**: Font Awesome for consistent iconography throughout the application
- **Development Tools**: Replit-specific plugins for development environment integration and error overlay
- **Form Validation**: Zod for runtime type checking and validation, with automatic schema generation from Drizzle models
- **Session Management**: PostgreSQL session store (connect-pg-simple) for persistent user sessions