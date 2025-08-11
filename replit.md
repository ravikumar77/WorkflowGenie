# WorkflowBuilder

## Overview

WorkflowBuilder is a visual workflow automation platform built with React and Express. It provides a drag-and-drop interface for creating, configuring, and executing automated workflows with various triggers, actions, and logic nodes. The system features real-time execution monitoring, debugging tools, and a comprehensive node library supporting HTTP requests, email sending, database operations, and conditional logic.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **UI Library**: shadcn/ui components built on Radix UI primitives with Tailwind CSS for styling
- **State Management**: TanStack Query for server state management and React's built-in state for local component state
- **Workflow Canvas**: ReactFlow library for the visual node-based workflow editor with drag-and-drop functionality
- **Routing**: Wouter for client-side routing with support for workflow-specific URLs
- **Form Handling**: React Hook Form with Zod validation for type-safe form management

### Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Design**: RESTful API with JSON responses following standard HTTP conventions
- **Storage Layer**: Abstracted storage interface with in-memory implementation (designed for easy database integration)
- **Development Setup**: Vite middleware integration for hot module replacement in development
- **Error Handling**: Centralized error middleware with structured error responses

### Database Schema
- **ORM**: Drizzle ORM with PostgreSQL dialect for type-safe database operations
- **Schema Structure**: 
  - `workflows` table storing workflow definitions with JSONB node/edge data
  - `workflow_executions` table tracking execution instances with status and timing
  - `node_executions` table storing individual node execution results and performance metrics
- **Validation**: Zod schemas for runtime type checking and API request validation

### Workflow Engine
- **Execution Model**: Stateful execution tracking with real-time status updates
- **Node Types**: Extensible node system supporting triggers (manual, webhook, schedule), actions (HTTP, email, database), and logic (conditionals, loops, filters)
- **Debugging**: Comprehensive execution logging with timing, input/output capture, and error tracking
- **Real-time Updates**: Polling-based execution monitoring with configurable refresh intervals

### Development Tools
- **Hot Reloading**: Vite development server with React Fast Refresh
- **Type Safety**: Full TypeScript coverage with strict configuration
- **Code Quality**: ESLint configuration with React and TypeScript rules
- **Build Process**: Vite for frontend bundling and esbuild for backend compilation

## External Dependencies

### UI and Styling
- **Radix UI**: Comprehensive component library providing accessible primitives
- **Tailwind CSS**: Utility-first CSS framework with custom design system variables
- **ReactFlow**: Specialized library for node-based editors with built-in pan, zoom, and connection handling
- **Lucide React**: Icon library providing consistent iconography
- **Class Variance Authority**: Utility for managing component variants and conditional styling

### Data Management
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **Drizzle ORM**: Type-safe ORM with PostgreSQL support and migration management
- **Zod**: Schema validation library for runtime type checking and form validation
- **React Hook Form**: Form library with minimal re-renders and built-in validation

### Development and Build
- **Vite**: Fast build tool with ES modules and Hot Module Replacement
- **TypeScript**: Static type checking for enhanced developer experience
- **PostCSS**: CSS processing with Tailwind CSS and Autoprefixer plugins
- **ESBuild**: Fast JavaScript bundler for production builds

### Database and Hosting
- **Neon Database**: Serverless PostgreSQL database with connection pooling
- **Connect PG Simple**: PostgreSQL session store for Express sessions
- **Date-fns**: Date manipulation library for timestamp handling

### Planned Integrations
- **Email Services**: SMTP or service-based email delivery for notification nodes
- **Webhook Handling**: External webhook endpoints for trigger nodes
- **Third-party APIs**: HTTP request nodes supporting various external services
- **Authentication**: User authentication system for multi-tenant workflow management