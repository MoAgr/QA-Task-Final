# Web3Social - QA Testing Platform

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
- **PostgreSQL** database
- **Drizzle ORM** for database operations
- **Replit Auth** for authentication
- **Multer** for file uploads
- **Session management** with PostgreSQL store

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- PostgreSQL database
- MetaMask browser extension (for Web3 testing)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   ```bash
   DATABASE_URL=your_postgresql_connection_string
   SESSION_SECRET=your_session_secret
   REPL_ID=your_replit_id
   ```

4. Run database migrations:
   ```bash
   npm run db:push
   ```

5. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:5000`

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

#### Test Data Management
```sql
-- Create test users
INSERT INTO users (id, email, first_name, last_name) VALUES 
('test1', 'test1@example.com', 'Test', 'User1'),
('test2', 'test2@example.com', 'Test', 'User2');

-- Create test posts
INSERT INTO posts (user_id, content, image_url) VALUES 
('test1', 'Test post content', null),
('test2', 'Another test post', 'https://example.com/image.jpg');
```

#### Database Integrity Tests
- **Foreign Key Constraints**: Test data relationships
- **Data Validation**: Test schema validation
- **Cascade Operations**: Test deletion cascades
- **Performance**: Test query performance with large datasets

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

### Sample Users
```javascript
const testUsers = [
  {
    id: "test1",
    email: "alice@example.com",
    firstName: "Alice",
    lastName: "Johnson"
  },
  {
    id: "test2", 
    email: "bob@example.com",
    firstName: "Bob",
    lastName: "Smith"
  }
];
```

### Sample Posts
```javascript
const testPosts = [
  {
    content: "Welcome to Web3Social! 🚀",
    imageUrl: null,
    userId: "test1"
  },
  {
    content: "Just connected my MetaMask wallet!",
    imageUrl: null,
    userId: "test2"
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

### Database Issues
- **Connection Errors**: Check DATABASE_URL environment variable
- **Migration Errors**: Run `npm run db:push` to sync schema
- **Permission Errors**: Ensure database user has proper permissions

### Authentication Issues
- **Session Errors**: Check SESSION_SECRET environment variable
- **Redirect Loops**: Verify REPL_ID and domain configuration
- **CORS Issues**: Ensure proper domain configuration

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