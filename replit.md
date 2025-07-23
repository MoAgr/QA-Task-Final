# Web3Social - QA Testing Platform

## Overview

Web3Social is a comprehensive decentralized social media platform built with React and Express, featuring real Web3 integration through MetaMask. The application is specifically designed for thorough QA testing with comprehensive functionality including user authentication, social media features, and blockchain integration.

## Recent Changes

### January 23, 2025
- **Fixed critical post creation bug**: Resolved FormData parsing issue in apiRequest function that was preventing posts from being created
- **Removed follow system**: Eliminated suggested users section, follow buttons, and all follow-related features as requested
- **Simplified navigation**: Removed explore, notifications, and messages sections from sidebar navigation
- **Added wallet-gated posting**: Users must now connect their MetaMask wallet before creating posts
- **Enhanced wallet section**: Now displays connected wallet address in truncated format (0x1234...5678)
- **Fixed search navigation**: Search results for posts are now clickable and properly navigate to post detail view
- **Removed trending section**: Eliminated "Trending in Web3" section from sidebar as requested
- **Streamlined UI**: Cleaned up CreatePost component to focus on essential functionality with wallet integration
- **Improved responsive design**: Enhanced mobile and tablet layouts across all components
  - Mobile-first navigation with bottom bar on mobile devices
  - Responsive spacing, typography, and component sizing
  - Hidden/adapted elements for smaller screens (search bar, wallet section, etc.)
  - Optimized touch targets and button sizes for mobile interaction

### January 16, 2025
- Fixed Express import error in server/routes.ts that was causing application crashes
- Added backend API endpoint `/api/eth-price` to handle ETH price fetching and resolve CORS issues
- Updated frontend Web3 hook to use backend API instead of direct external API calls
- Improved MetaMask connection handling using proper ethereum.request() method
- Created comprehensive README.md with detailed QA testing instructions and guidelines
- Database schema properly migrated and application is fully functional

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18** with TypeScript for type safety and modern React features
- **Component-based architecture** using shadcn/ui components for consistent UI
- **Client-side routing** with Wouter for lightweight navigation
- **State management** through React Query for server state and React hooks for local state
- **Responsive design** with Tailwind CSS and mobile-first approach
- **Theme support** with light/dark mode toggle

### Backend Architecture
- **Express.js** with TypeScript for API server
- **RESTful API design** with proper HTTP methods and status codes
- **Middleware-based architecture** for authentication, logging, and error handling
- **File upload handling** with Multer for image processing
- **Session-based authentication** using PostgreSQL session store

### Database Architecture
- **PostgreSQL** as the primary database
- **Drizzle ORM** for type-safe database operations
- **Relational schema** with proper foreign key relationships
- **Optimized queries** with proper indexing for performance

## Key Components

### Authentication System
- **Replit Auth integration** for secure user authentication
- **OpenID Connect** protocol implementation
- **Session management** with PostgreSQL-backed sessions
- **User profile management** with bio, wallet address, and image uploads

### Social Media Features
- **Post management** with CRUD operations for creating, editing, and deleting posts
- **Image uploads** with file validation and storage
- **Like system** for post interactions
- **Comment system** for threaded discussions
- **Follow/unfollow** functionality with follower counts
- **Search functionality** for users and posts with real-time results

### Web3 Integration
- **MetaMask connectivity** for wallet authentication
- **Ethereum balance display** in ETH and USD
- **Network detection** and chain switching
- **Real blockchain transactions** with proper error handling
- **Wallet address management** and validation

### UI Components
- **Comprehensive component library** using shadcn/ui
- **Responsive navigation** with mobile-optimized layouts
- **Loading states** and error boundaries for better UX
- **Toast notifications** for user feedback
- **Form validation** with React Hook Form and Zod schemas

## Data Flow

### Authentication Flow
1. User initiates login through `/api/login` endpoint
2. Replit Auth handles OAuth flow with OpenID Connect
3. Session created and stored in PostgreSQL
4. User data synchronized with local database
5. Frontend receives user data through `/api/auth/user`

### Social Media Flow
1. Posts created through `/api/posts` with optional image upload
2. Real-time updates through React Query invalidation
3. Like/unlike operations update database and refresh UI
4. Comments stored with proper threading support
5. Search results fetched with debounced queries

### Web3 Flow
1. MetaMask connection requested through browser extension
2. Wallet address and balance retrieved from Ethereum network
3. ETH price fetched from external API for USD conversion
4. Network changes detected and UI updated accordingly
5. Transaction confirmations handled with proper error states

## External Dependencies

### Core Dependencies
- **React ecosystem**: React 18, React Query, React Hook Form
- **UI framework**: Tailwind CSS, shadcn/ui components
- **Backend**: Express.js, PostgreSQL, Drizzle ORM
- **Authentication**: Replit Auth with OpenID Connect
- **Web3**: Ethers.js for blockchain interactions

### Development Tools
- **Build system**: Vite for fast development and building
- **TypeScript**: Full type safety across frontend and backend
- **Database migrations**: Drizzle Kit for schema management
- **File processing**: Multer for image uploads

### External Services
- **Database**: PostgreSQL (can be provisioned through Replit)
- **Authentication**: Replit Auth service
- **Blockchain**: Ethereum network through MetaMask
- **Price data**: External API for ETH/USD conversion

## Deployment Strategy

### Development Environment
- **Hot reload** with Vite for frontend development
- **TypeScript compilation** with proper path aliases
- **Database migrations** through Drizzle Kit
- **Environment variables** for configuration management

### Production Build
- **Static assets** built with Vite and served by Express
- **Server bundle** created with esbuild for optimal performance
- **Database schema** pushed to production PostgreSQL
- **Session management** with proper security headers

### Configuration Requirements
- `DATABASE_URL`: PostgreSQL connection string
- `SESSION_SECRET`: Secret key for session encryption
- `REPL_ID`: Replit environment identifier
- `ISSUER_URL`: OAuth issuer URL (defaults to Replit)

The application is designed to be easily deployable on Replit with automatic database provisioning and authentication setup. The modular architecture allows for easy testing and maintenance while providing a comprehensive social media experience with Web3 integration.