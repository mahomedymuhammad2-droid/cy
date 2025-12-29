# Magic Worx Painters - Home Improvement Business Website

## Overview

A professional business website for Magic Worx Home Improvements, a painting and home renovation company based in Durban, South Africa. The site showcases their services, displays customer reviews, and provides a contact form for inquiries. Built as a full-stack TypeScript application with React frontend and Express backend.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing (lightweight alternative to React Router)
- **Styling**: Tailwind CSS with custom design tokens defined via CSS variables
- **UI Components**: shadcn/ui component library (Radix UI primitives with custom styling)
- **Animations**: Framer Motion for page transitions and scroll animations
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **State Management**: TanStack Query (React Query) for server state and caching
- **Fonts**: Outfit (display) and Plus Jakarta Sans (body) via Google Fonts

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response validation
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Database Schema**: Defined in `shared/schema.ts` - contains `reviews` and `inquiries` tables
- **Build System**: Vite for frontend bundling, esbuild for server compilation

### Project Structure
```
├── client/           # Frontend React application
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── pages/       # Route page components
│   │   ├── hooks/       # Custom React hooks
│   │   └── lib/         # Utilities and query client
├── server/           # Backend Express application
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route handlers
│   ├── storage.ts    # Database operations
│   └── db.ts         # Database connection
├── shared/           # Shared code between client/server
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # API route definitions with Zod schemas
└── migrations/       # Database migrations (Drizzle Kit)
```

### Development vs Production
- **Development**: Vite dev server with HMR, tsx for running TypeScript
- **Production**: Static build output to `dist/public`, server bundled to `dist/index.cjs`

### Key Design Decisions
1. **Shared Route Definitions**: API contracts defined once in `shared/routes.ts` and used by both client and server for type safety
2. **Drizzle-Zod Integration**: Schema definitions automatically generate Zod validation schemas via `drizzle-zod`
3. **Path Aliases**: `@/` maps to client source, `@shared/` maps to shared code for cleaner imports

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle Kit**: Schema migrations with `npm run db:push`

### Third-Party Services
- **Google Fonts**: Outfit and Plus Jakarta Sans font families loaded via CDN

### Key NPM Packages
- `drizzle-orm` + `pg`: Database ORM and PostgreSQL driver
- `@tanstack/react-query`: Server state management
- `framer-motion`: Animation library
- `react-hook-form` + `zod`: Form handling and validation
- `embla-carousel-react`: Reviews carousel component
- `wouter`: Client-side routing
- Full shadcn/ui component set via Radix UI primitives