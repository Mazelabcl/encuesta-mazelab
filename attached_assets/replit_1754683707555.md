# Overview

This is a React-based form application for MazeLab's 2025 needs diagnosis system. The application presents users with a multi-step wizard to collect detailed information about their business requirements, focusing on event technology activations. It features a modern UI built with shadcn/ui components, smooth animations with Framer Motion, and a clean architectural separation between client and server.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui component library built on Radix UI primitives with Tailwind CSS for styling
- **Animations**: Framer Motion for smooth transitions and interactive elements
- **State Management**: TanStack Query (React Query) for server state management, local state handled with React hooks
- **Form Architecture**: Multi-step wizard pattern with centralized form state management
- **Styling**: Tailwind CSS with CSS custom properties for theming, supports both light and dark modes

## Backend Architecture
- **Server Framework**: Express.js with TypeScript
- **API Design**: RESTful API with form submission endpoints
- **Data Storage**: In-memory storage implementation (MemStorage class) as default, with interface for easy database integration
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Development Setup**: Vite integration for hot module replacement in development

## Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL with Neon Database serverless driver
- **Schema**: Single `form_submissions` table with JSON columns for complex data structures
- **Key Fields**: Contact information, company profile data, project requirements, and user preferences stored as structured JSON
- **Migrations**: Drizzle Kit for schema migrations with PostgreSQL dialect

## Form Structure
The application implements a 6-step wizard:
1. **Welcome Step**: Brand introduction and user onboarding
2. **Contact Step**: Basic contact information collection
3. **Company Profile**: Business focus and company size
4. **Project Requirements**: Client sectors, budget, and project details
5. **Preferences**: Pain points, priorities, and communication preferences
6. **Thank You**: Completion confirmation with next steps

## External Dependencies

- **Database**: Neon Database (PostgreSQL serverless) for production data storage
- **UI Components**: Radix UI primitives for accessible, unstyled components
- **Fonts**: Google Fonts (Inter and Space Grotesk) for typography
- **Icons**: Font Awesome for iconography throughout the application
- **Development**: Replit-specific plugins for development environment integration
- **Form Validation**: Zod for runtime type checking and validation, integrated with Drizzle schema generation