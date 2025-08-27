# Overview

This is a Web3 decentralized identity platform called "Intuition Identity" that enables users to register and manage human-readable domain names (ending in .intuition) for their blockchain addresses. The application functions as a domain name service (DNS) for Web3, allowing users to transform complex wallet addresses into memorable names and manage associated profile information like avatars, websites, and social media links.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for client-side routing with simple path-based navigation
- **State Management**: TanStack Query (React Query) for server state management and caching
- **UI Framework**: Tailwind CSS with shadcn/ui component library for consistent design
- **Styling**: Dark theme by default with CSS custom properties for theming
- **Forms**: React Hook Form with Zod validation for type-safe form handling

## Backend Architecture
- **Runtime**: Node.js with Express.js as the web server framework
- **API Design**: RESTful API with routes for domain search, registration, and management
- **Data Storage**: In-memory storage implementation (MemStorage) with interface for easy database migration
- **Session Management**: Express sessions with connect-pg-simple for PostgreSQL session store
- **Development**: Hot module replacement with Vite middleware integration

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Current Implementation**: In-memory storage with sample data for development/testing

## Authentication and Authorization
- **Wallet Integration**: Mock wallet connection system simulating MetaMask integration
- **User Identification**: Wallet address-based user identification without traditional authentication
- **Session Persistence**: Local storage for wallet connection state
- **Security**: Domain ownership tied to wallet addresses for access control

## External Dependencies
- **Database**: Neon Database (@neondatabase/serverless) for PostgreSQL hosting
- **Blockchain Integration**: Prepared for Web3 wallet integration (currently mocked)
- **UI Components**: Radix UI primitives for accessible component foundations
- **Development Tools**: ESBuild for production builds, TypeScript for type safety
- **Deployment**: Replit-optimized with runtime error overlay and development banner