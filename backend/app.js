// ============================================================================
// MAIN EXPRESS APPLICATION
// This file demonstrates the core Express.js setup and configuration
// ============================================================================

// CONCEPT: Importing Express - The core framework
const express = require('express');

// CONCEPT: Built-in and Third-party Middleware
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');
const cors = require('cors');
const session = require('express-session');

// CONCEPT: Express Router - Importing route modules
// Routes are organized into separate files for better code organization
const authRouter = require('./routes/auth');
const profileRouter = require('./routes/profile');
const indexRouter = require('./routes/index');

// CONCEPT: Custom Middleware - Importing our custom middleware
const { requestLogger, errorHandler } = require('./middleware/customMiddleware');
const { isAuthenticated } = require('./middleware/authMiddleware');

// ============================================================================
// CONCEPT: Creating an Express Application Instance
// This is the foundation of every Express.js application
// ============================================================================
const app = express();

// ============================================================================
// CONCEPT: Application-Level Middleware
// Middleware functions are executed in the order they are defined
// Each middleware has access to request (req) and response (res) objects
// ============================================================================

// CONCEPT: Morgan - HTTP request logger middleware
// Logs all incoming requests in 'dev' format (colored by response status)
app.use(logger('dev'));

// CONCEPT: Express Built-in Middleware - JSON Parser
// Parses incoming requests with JSON payloads
// Makes the parsed data available in req.body
app.use(express.json());

// CONCEPT: Express Built-in Middleware - URL-encoded Parser
// Parses incoming requests with URL-encoded payloads (form data)
app.use(express.urlencoded({ extended: false }));

// CONCEPT: Cookie Parser Middleware
// Parses Cookie header and populates req.cookies
app.use(cookieParser());

// CONCEPT: Static Files Middleware
// Serves static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// CONCEPT: CORS Middleware - Cross-Origin Resource Sharing
// Allows the React frontend (running on different port) to make requests
app.use(cors({
  origin: 'http://localhost:5173', // React dev server default port
  credentials: true // Allow cookies to be sent with requests
}));

// ============================================================================
// CONCEPT: Express-Session Middleware
// Manages user sessions across HTTP requests (which are stateless by default)
// Sessions allow us to maintain user login state
// ============================================================================
app.use(session({
  // Secret used to sign the session ID cookie (should be in environment variable in production)
  secret: 'your-secret-key-change-in-production',
  
  // Don't save session if unmodified
  resave: false,
  
  // Don't create session until something is stored
  saveUninitialized: false,
  
  // Cookie configuration
  cookie: {
    // Session expires after 24 hours of inactivity
    maxAge: 24 * 60 * 60 * 1000,
    
    // Cookie only accessible via HTTP(S), not JavaScript
    httpOnly: true,
    
    // Cookie only sent over HTTPS in production
    secure: false // Set to true in production with HTTPS
  }
}));

// ============================================================================
// CONCEPT: Custom Middleware - Request Logger
// Our own middleware that logs details about each request
// Demonstrates how to create custom middleware functions
// ============================================================================
app.use(requestLogger);

// ============================================================================
// CONCEPT: Express Router - Mounting Routes
// Routes are organized into separate modules and mounted at specific paths
// This keeps the code organized and maintainable
// ============================================================================

// Public routes (no authentication required)
app.use('/', indexRouter);
app.use('/api/auth', authRouter);

// Protected routes (authentication required)
// CONCEPT: Route-Level Middleware - isAuthenticated middleware protects these routes
app.use('/api/profile', isAuthenticated, profileRouter);

// ============================================================================
// CONCEPT: Error Handling Middleware
// Error handling middleware must be defined AFTER all other middleware and routes
// It has 4 parameters: (err, req, res, next)
// ============================================================================

// 404 Handler - Catches requests that don't match any routes
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// CONCEPT: Custom Error Handler Middleware
// Centralized error handling for the entire application
app.use(errorHandler);

// ============================================================================
// CONCEPT: Starting the Server
// The app listens on a specific port for incoming HTTP requests
// ============================================================================
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('='.repeat(60));
  console.log('🚀 User Profile Manager - Express.js Educational Server');
  console.log('='.repeat(60));
  console.log(`📡 Server running on: http://localhost:${PORT}`);
  console.log(`🎯 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`📅 Started at: ${new Date().toLocaleString()}`);
  console.log('='.repeat(60));
  console.log('\n📚 Express.js Concepts Demonstrated:');
  console.log('  ✓ Express Application Setup');
  console.log('  ✓ Middleware Stack (morgan, cors, json, urlencoded)');
  console.log('  ✓ Express-Session for Authentication');
  console.log('  ✓ Express Router for Route Organization');
  console.log('  ✓ Custom Middleware (logging, auth, error handling)');
  console.log('  ✓ RESTful API Design');
  console.log('  ✓ Static File Serving');
  console.log('='.repeat(60));
});

// Export the app for testing purposes
module.exports = app;

