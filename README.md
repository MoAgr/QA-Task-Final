# Web3Social - QA Testing Platform

A comprehensive decentralized social media platform built with React, Express, and real Web3 integration. This application is specifically designed for thorough QA testing with comprehensive functionality and real-world scenarios.

## 🚀 Features

### Core Social Media Features
- **User Authentication**: Secure login/logout with Replit Auth
- **Post Management**: Create, edit, delete posts with image uploads
- **Social Interactions**: Like, comment, share posts
- **User Profiles**: Complete profile management with bio, wallet address
- **Follow System**: Follow/unfollow users with follower/following counts
- **Search Functionality**: Search users and posts with real-time results
- **Responsive Design**: Mobile-first design with dark/light theme support

### Web3 Integration
- **Real MetaMask Connection**: Connect actual MetaMask wallet
- **Live Balance Display**: Show real Ethereum balance in ETH and USD
- **Wallet Address Management**: Display and manage wallet addresses
- **Network Detection**: Detect and display current network
- **Transaction Handling**: Real blockchain transaction confirmations

### QA Testing Features
- **Comprehensive Error Handling**: Detailed error messages for all scenarios
- **Loading States**: Proper loading indicators for all async operations
- **Form Validation**: Client and server-side validation with clear error messages
- **File Upload**: Image upload with size and type validation
- **Rate Limiting**: Simulated rate limiting for API endpoints
- **Edge Cases**: Proper handling of empty states, network errors, and edge cases
- **Cross-browser Compatibility**: Tested across modern browsers
- **Performance Optimization**: Optimized for large datasets and pagination

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** for UI components
- **React Query** for data fetching and caching
- **Wouter** for routing
- **React Hook Form** for form handling
- **Ethers.js** for Web3 integration
- **Framer Motion** for animations

### Backend
- **Express.js** with TypeScript
- **PostgreSQL** with Drizzle ORM
- **Replit Auth** for authentication
- **Multer** for file uploads
- **Helmet** for security
- **CORS** middleware
- **Session management** with connect-pg-simple

### Development Tools
- **Vite** for build and development
- **ESLint** and **Prettier** for code quality
- **TypeScript** for type safety
- **Tailwind CSS** for consistent styling

## 📋 Prerequisites

Before running the application, ensure you have:

1. **Node.js** (v18 or higher)
2. **PostgreSQL** database
3. **MetaMask** browser extension (for Web3 features)
4. **Replit** account (for authentication)

## 🚀 Getting Started

### 1. Clone and Install

```bash
git clone <repository-url>
cd web3social
npm install
