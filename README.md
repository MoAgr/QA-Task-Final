# Web3Social - QA Testing Platform

## 🚀 Quick Start (No Setup Required!)

```bash
git clone <repository-url>
cd QA-Task
npm install
npm run dev
```

**That's it!** Visit `http://localhost:5000` and start testing immediately.
- ✅ No database to configure
- ✅ No environment variables needed  
- ✅ No external services required
- ✅ Pre-loaded with test data
- ✅ Automatic authentication in development

### 🪟 Windows Installation Notes

If you encounter errors during `npm install` on Windows, try one of these solutions:

**Option 1: Use Node.js LTS** (Recommended)
```bash
# Make sure you're using Node.js LTS (18.x or 20.x)
node --version  # Should show v18.x.x or v20.x.x
npm install
```

**Option 2: Use npm with legacy peer deps**
```bash
npm install --legacy-peer-deps
```

**Option 3: Clear cache and retry**
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

The project uses the latest version of `better-sqlite3` (v12.2.0) which has improved Windows compatibility and prebuilt binaries for most Node.js versions.

## Overview

Web3Social is a comprehensive decentralized social media platform built with React and Express, featuring real Web3 integration through MetaMask. This application is specifically designed for QA testing and evaluation of various testing skills including automated testing, API testing, Web3/blockchain integration testing, and frontend testing.

## Features

### Core Social Media Features
- **User Authentication**: Secure login/logout with Replit Auth
- **Post Management**: Create, edit, delete posts with image uploads (wallet-gated)
- **Social Interactions**: Like/unlike posts and comments system
- **User Profiles**: Customizable profiles with bio and profile images  
- **Search Functionality**: Search for users and posts in real-time
- **Real-time Feed**: Dynamic post feed showing all posts to all users

### Web3 Integration
- **MetaMask Connection**: Real wallet connection (not mock)
- **Wallet-Gated Posting**: Users must connect MetaMask wallet to create posts
- **Live ETH Balance**: Display current ETH balance in both ETH and USD
- **Network Detection**: Automatic network detection and switching
- **Transaction Handling**: Proper error handling for blockchain operations
- **Address Validation**: Wallet address validation and formatting
- **Wallet Address Display**: Shows connected wallet in truncated format

### UI/UX Features
- **Responsive Design**: Mobile-first responsive layout
- **Dark/Light Theme**: Toggle between themes with persistence
- **Loading States**: Comprehensive loading indicators
- **Error Handling**: User-friendly error messages and boundaries
- **Toast Notifications**: Real-time feedback for user actions

## Technology Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **shadcn/ui** component library
- **React Query** for state management
- **Wouter** for routing
- **React Hook Form** with Zod validation
- **Ethers.js** for Web3 integration

### Backend
- **Express.js** with TypeScript
- **SQLite** in-memory database (no setup required)
- **Drizzle ORM** for database operations
- **Replit Auth** for authentication (optional in development)
- **Multer** for file uploads
- **Session management** with in-memory store

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MetaMask browser extension (for Web3 testing)
- **No database setup required!** (Uses in-memory SQLite)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

**🎉 That's it! No database setup, no environment variables, no external dependencies required.**

### Features Available Out-of-the-Box

- **In-Memory Database**: SQLite database pre-populated with test data
- **Test Users**: Three pre-created users (Alice, Bob, Charlie) for testing
- **Sample Posts**: Ready-to-use content for testing social features  
- **Development Authentication**: Simplified auth flow for QA testing
- **Complete API**: All endpoints working without external setup

## QA Testing Guide

### 1. Authentication Testing

#### Manual Testing
- **Login Flow**: Test the complete authentication flow
- **Session Management**: Verify session persistence across browser refreshes
- **Logout Flow**: Ensure proper cleanup on logout
- **Unauthorized Access**: Test protected routes without authentication

#### Automated Testing Examples
```javascript
// Example: Login flow test
describe('Authentication', () => {
  test('should redirect to login when accessing protected routes', async () => {
    // Test unauthorized access
  });
  
  test('should maintain session after browser refresh', async () => {
    // Test session persistence
  });
});
```

### 2. API Testing

#### Endpoints to Test

**Authentication APIs**
- `GET /api/auth/user` - Get current user
- `GET /api/login` - Initiate login
- `GET /api/logout` - Logout user

**Post APIs**
- `GET /api/posts` - Get posts feed
- `POST /api/posts` - Create new post
- `GET /api/posts/:id` - Get specific post
- `PUT /api/posts/:id` - Update post
- `DELETE /api/posts/:id` - Delete post

**User APIs**
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update profile
- `GET /api/users/search` - Search users

**Social APIs**
- `POST /api/posts/:id/like` - Like post
- `DELETE /api/posts/:id/like` - Unlike post
- `GET /api/posts/:id/likes` - Get post likes
- `POST /api/posts/:id/comments` - Add comment
- `GET /api/posts/:id/comments` - Get post comments

**Web3 APIs**
- `GET /api/eth-price` - Get current ETH price

#### API Testing Examples
```bash
# Test authentication
curl -X GET http://localhost:5000/api/auth/user

# Test post creation
curl -X POST http://localhost:5000/api/posts \
  -H "Content-Type: application/json" \
  -d '{"content": "Test post", "imageUrl": null}'

# Test ETH price endpoint
curl -X GET http://localhost:5000/api/eth-price
```

### 3. Web3/Blockchain Testing

#### MetaMask Integration Testing
- **Wallet Connection**: Test MetaMask connection process
- **Wallet-Gated Features**: Test posting requires wallet connection
- **Balance Display**: Verify ETH balance accuracy
- **Network Switching**: Test different Ethereum networks
- **Transaction Handling**: Test error scenarios
- **Price Fetching**: Verify real-time ETH price updates
- **Address Display**: Test wallet address truncation and display

#### Test Scenarios
1. **No MetaMask Installed**
   - Should show appropriate error message
   - Should not break the application

2. **MetaMask Connection Rejected**
   - Should handle user rejection gracefully
   - Should allow retry attempts

3. **Network Switching**
   - Should detect network changes
   - Should update balance accordingly

4. **Price API Failures**
   - Should handle API failures gracefully
   - Should show fallback values

### 4. Frontend Testing

#### Component Testing
- **Post Components**: Test post creation, editing, deletion
- **User Profile**: Test profile updates and image uploads
- **Search Functionality**: Test search with various queries
- **Navigation**: Test routing and navigation
- **Theme Toggle**: Test dark/light mode switching

#### Integration Testing
- **User Flows**: Test complete user journeys
- **Error Boundaries**: Test error handling
- **Loading States**: Test async operations
- **Responsive Design**: Test mobile and desktop layouts

#### Testing Tools & Frameworks
- **Jest** for unit testing
- **React Testing Library** for component testing
- **Cypress** or **Playwright** for E2E testing
- **Storybook** for component documentation

### 5. Database Testing

#### In-Memory Database Benefits
- **No Setup Required**: Database initializes automatically
- **Clean State**: Fresh data on each restart, perfect for testing
- **Fast Performance**: In-memory operations for quick test cycles
- **Pre-Populated Data**: Test users and posts ready for immediate testing

#### Test Data Available
```javascript
// Pre-created test users
const testUsers = [
  {
    id: "test1",
    email: "alice@example.com",
    firstName: "Alice",
    lastName: "Johnson",
    bio: "QA Test User 1 - Testing various scenarios"
  },
  {
    id: "test2", 
    email: "bob@example.com",
    firstName: "Bob",
    lastName: "Smith",
    bio: "QA Test User 2 - Web3 enthusiast"
  },
  {
    id: "test3",
    email: "charlie@example.com",
    firstName: "Charlie", 
    lastName: "Wilson",
    bio: "QA Test User 3 - Social media lover"
  }
];

// Pre-created test posts
const testPosts = [
  {
    content: "Welcome to Web3Social! 🚀 This is a test post for QA validation.",
    userId: "test1"
  },
  {
    content: "Just connected my MetaMask wallet! Testing Web3 integration 💰",
    userId: "test2"
  },
  {
    content: "Testing the social features - likes, comments, and follows! 👥",
    userId: "test3"
  }
];
```

#### Database Integrity Tests
- **Foreign Key Constraints**: SQLite enforces relationships
- **Data Validation**: Schema validation with Drizzle ORM
- **CRUD Operations**: Test all database operations
- **Performance**: Test with larger datasets (data persists during session)

### 6. Performance Testing

#### Load Testing
- Test API endpoints under load
- Test concurrent user scenarios
- Monitor database performance
- Test file upload limits

#### Tools
- **Apache JMeter** for load testing
- **k6** for performance testing
- **Lighthouse** for frontend performance

### 7. Security Testing

#### Authentication Security
- Test session management
- Test CSRF protection
- Test XSS prevention
- Test SQL injection prevention

#### File Upload Security
- Test file type validation
- Test file size limits
- Test malicious file uploads

### 8. Mobile Testing

#### Responsive Design
- Test various screen sizes
- Test touch interactions
- Test mobile navigation
- Test mobile-specific features

## Test Data

### Sample Users (Pre-loaded)
```javascript
const testUsers = [
  {
    id: "test1",
    email: "alice@example.com",
    firstName: "Alice",
    lastName: "Johnson",
    bio: "QA Test User 1 - Testing various scenarios"
  },
  {
    id: "test2", 
    email: "bob@example.com",
    firstName: "Bob",
    lastName: "Smith", 
    bio: "QA Test User 2 - Web3 enthusiast"
  },
  {
    id: "test3",
    email: "charlie@example.com",
    firstName: "Charlie",
    lastName: "Wilson",
    bio: "QA Test User 3 - Social media lover"
  },
  {
    id: "dev-user-1",
    email: "dev@example.com",
    firstName: "Dev",
    lastName: "User" // This user is automatically logged in during development
  }
];
```

### Sample Posts (Pre-loaded)
```javascript
const testPosts = [
  {
    content: "Welcome to Web3Social! 🚀 This is a test post for QA validation.",
    userId: "test1"
  },
  {
    content: "Just connected my MetaMask wallet! Testing Web3 integration 💰",
    userId: "test2"
  },
  {
    content: "Testing the social features - likes, comments, and follows! 👥",
    userId: "test3"
  }
];
```

## Known Issues for QA Testing

The application contains intentional bugs and edge cases for QA discovery:

### Rate Limiting Issues
- **ETH Price API**: Frequently hits rate limits (429 errors) - test error handling
- **Multiple Requests**: Rapid API calls may cause temporary failures

### Database Type Issues  
- **Search Edge Cases**: Empty search queries may cause database errors
- **Parameter Validation**: Some endpoints have loose parameter validation

### UI/UX Edge Cases
- **Mobile Responsiveness**: Some components may have minor mobile layout issues
- **Loading States**: Race conditions in data loading
- **Error Boundaries**: Not all error scenarios are perfectly handled

### Web3 Integration Issues
- **Connection Persistence**: Wallet connection may not persist across sessions
- **Network Changes**: Balance updates may lag behind network switches

## Common Issues & Troubleshooting

### Windows Installation Issues

If you encounter compilation errors during `npm install` on Windows (particularly with `better-sqlite3`), try these solutions:

**Error: "Could not find any Visual Studio installation"**
- Solution 1: Use Node.js LTS version (18.x or 20.x) which has precompiled binaries
- Solution 2: Install with `npm install --legacy-peer-deps`
- Solution 3: Clear npm cache with `npm cache clean --force` and retry

**Error: "No prebuilt binaries found"**
- The project now uses `better-sqlite3` v12.2.0 with improved Windows support
- Try updating Node.js to the latest LTS version
- Run `npm config set prefer-binary true` before installation

**General Windows Tips:**
- Use PowerShell or Command Prompt as Administrator if needed
- Ensure you have the latest npm version: `npm install -g npm@latest`
- The `.npmrc` file in the project root configures npm for better Windows compatibility

### Database Issues
- **No Setup Issues**: In-memory SQLite eliminates connection problems
- **No Migration Errors**: Schema created automatically
- **No Permission Issues**: No external database access required
- **Instant Reset**: Restart server to reset all data to initial state

### Authentication Issues
- **Development Mode**: Automatic login as "dev-user-1" for easy testing
- **Session Errors**: Uses in-memory session store (no configuration needed)
- **No External Auth Required**: Simplified authentication for QA focus

### Web3 Issues
- **MetaMask Not Detected**: User needs to install MetaMask extension  
- **Network Errors**: Check Ethereum network connectivity
- **Balance Issues**: Verify wallet has ETH for testing
- **Wallet Connection Required**: Posts cannot be created without wallet connection
- **Rate Limiting**: ETH price API may return errors due to rate limits

### File Upload Issues
- **Upload Failures**: Check file size and type restrictions
- **Storage Issues**: Ensure uploads directory exists and is writable

## Reporting Issues

When reporting issues, please include:
1. Steps to reproduce
2. Expected vs actual behavior
3. Browser and version
4. Console errors (if any)
5. Network requests (if relevant)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests for new functionality
4. Ensure all tests pass
5. Submit a pull request

## License

MIT License - feel free to use this for educational and testing purposes.