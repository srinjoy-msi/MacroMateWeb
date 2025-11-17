# MacroMate - Nutrition Tracking Application

## Overview

MacroMate is a comprehensive macro tracking and nutrition planning web application that helps users monitor their daily food intake, set nutritional goals, and receive personalized food suggestions. The application features a clean, modern interface inspired by health tracking apps like MyFitnessPal and Cronometer, combined with the productivity-focused design of tools like Linear and Notion.

The platform enables users to search for foods, calculate macronutrients, track daily meals, set macro requirements, explore goal-based meal plans, and visualize their nutrition data through an interactive dashboard.

**Status:** Fully functional MVP with all core features implemented and tested (November 17, 2025)

## Recent Changes

**November 17, 2025 - Complete Backend Integration**
- Implemented server-side meal ID generation using randomUUID() for data consistency
- Added comprehensive Zod validation on all API endpoints to prevent malformed data
- Enhanced error handling with toast notifications on all frontend mutations
- Verified complete meal tracking flow (add/delete/list) through end-to-end testing
- Fixed React navigation issues (removed nested anchor tags, used programmatic navigation)
- All features tested and architect-approved

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot module replacement
- Wouter for lightweight client-side routing
- Single-page application (SPA) architecture with route-based code organization

**UI Component System**
- Shadcn/ui component library (New York style variant) for consistent, accessible components
- Radix UI primitives for headless, accessible component foundations
- Tailwind CSS for utility-first styling with custom design tokens
- Custom typography system using Inter (UI elements) and DM Sans (headings) from Google Fonts
- Responsive grid layouts with mobile-first breakpoints

**State Management**
- TanStack Query (React Query) for server state management and API data caching
- Custom hooks for shared logic and component behavior
- LocalStorage-based persistence layer for client-side data storage and offline capability

**Design System**
- Color theming with CSS custom properties supporting light/dark modes
- Elevation system using shadow utilities (hover-elevate, active-elevate-2)
- Consistent spacing scale (2, 4, 6, 8, 12, 16 Tailwind units)
- Card-based layout pattern as the primary UI component
- Visual macro tracking with progress bars and pie charts using Recharts

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript for type safety
- Cookie-based session management using randomUUID for session identification
- RESTful API design pattern with JSON request/response bodies
- Request logging middleware for development debugging

**Data Layer**
- In-memory storage implementation (MemStorage class) for development
- Drizzle ORM configured for PostgreSQL with schema definitions in shared directory
- Session-based data isolation (meals, requirements, goals stored per session)
- Static food database with comprehensive nutritional information

**API Structure**
- `/api/foods/search` - Food search with query parameter
- `/api/foods` - Get all foods
- `/api/foods/:id` - Get food by ID
- `/api/meals/today` - Today's meal entries
- `/api/meals` - Add meal entry
- `/api/meals/:id` - Remove meal entry
- `/api/requirements` - Macro requirements endpoints
- `/api/goals` - Goal management endpoints

**Code Organization**
- Shared schema definitions between client and server in `/shared` directory
- Type-safe data models using Zod schemas with Drizzle integration
- Separation of concerns: routes, storage layer, and business logic

### Database Design

**Drizzle ORM Configuration**
- PostgreSQL dialect configured via Neon serverless driver
- Schema-first approach with TypeScript type inference
- Migration files stored in `/migrations` directory
- Database connection via environment variable `DATABASE_URL`

**Data Models**
- Users table with username/password authentication
- FoodItem interface for nutritional data (calories, protein, carbs, fats, fiber)
- MealEntry interface for tracking consumed foods with portions
- MacroRequirements interface for daily nutritional targets
- Goal interface for predefined meal plans and macro targets

**Data Persistence Strategy**
- Development: In-memory storage with session-based isolation
- Production-ready: PostgreSQL with Drizzle ORM (configured but not yet fully implemented)
- Client-side: LocalStorage for user preferences and offline data access

### Authentication & Session Management

**Current Implementation**
- Cookie-based session tracking using UUID identifiers
- No password hashing or secure authentication in current implementation
- Session ID persisted in cookies and used to isolate user data
- Designed for extension to secure authentication system

### Development & Build Process

**Development Workflow**
- `npm run dev` - Starts development server with Vite HMR
- `npm run check` - TypeScript type checking without build
- `npm run db:push` - Push Drizzle schema changes to database

**Production Build**
- Vite builds client code to `dist/public`
- esbuild bundles server code to `dist/index.js`
- ESM module format throughout the application
- Static asset serving in production mode

**Developer Tools**
- Replit-specific plugins for error overlay and development banner
- Source maps via @jridgewell/trace-mapping
- TypeScript strict mode enabled for comprehensive type checking

## External Dependencies

### UI & Component Libraries
- **Radix UI**: Headless component primitives (accordion, dialog, dropdown, popover, slider, tabs, toast, etc.)
- **Shadcn/ui**: Pre-built component library built on Radix UI
- **Lucide React**: Icon library for consistent iconography
- **cmdk**: Command menu component for keyboard-driven interfaces
- **Recharts**: Charting library for nutrition data visualization
- **date-fns**: Date manipulation and formatting utilities

### Backend Services
- **Neon Database**: PostgreSQL serverless database provider (via @neondatabase/serverless)
- **Drizzle ORM**: Type-safe ORM for PostgreSQL interactions
- **connect-pg-simple**: PostgreSQL session store for Express (configured for future use)

### Development Tools
- **Vite**: Build tool and dev server with HMR support
- **esbuild**: Fast JavaScript/TypeScript bundler for production builds
- **tsx**: TypeScript execution engine for development server
- **Tailwind CSS**: Utility-first CSS framework with PostCSS
- **Replit Development Plugins**: Runtime error modal, cartographer, dev banner

### Form & Validation
- **React Hook Form**: Form state management and validation
- **Zod**: Schema validation library integrated with Drizzle
- **@hookform/resolvers**: Resolver integration for Zod validation

### Styling & Theming
- **Tailwind CSS**: Utility-first CSS with custom configuration
- **class-variance-authority**: Variant-based component styling
- **clsx & tailwind-merge**: Utility class name management
- **Google Fonts**: Inter and DM Sans font families

### State Management
- **TanStack Query**: Server state management with caching and invalidation
- **Wouter**: Lightweight client-side routing library