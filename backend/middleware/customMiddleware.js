// ============================================================================
// CUSTOM MIDDLEWARE
// CONCEPT: Creating custom middleware functions for various purposes
// Demonstrates logging, validation, and error handling middleware
// ============================================================================

/**
 * CONCEPT: Request Logger Middleware
 * 
 * Logs detailed information about each incoming request
 * Demonstrates how middleware can inspect and log request data
 */
const requestLogger = (req, res, next) => {
  // Get current timestamp
  const timestamp = new Date().toISOString();
  
  // CONCEPT: Request Object Properties
  // The req object contains all information about the HTTP request
  const logData = {
    timestamp,
    method: req.method,           // HTTP method (GET, POST, etc.)
    url: req.url,                 // Requested URL
    ip: req.ip,                   // Client IP address
    userAgent: req.get('user-agent') // Browser/client information
  };
  
  // Log to console (in production, you'd use a proper logging library)
  console.log(`[${logData.timestamp}] ${logData.method} ${logData.url} - IP: ${logData.ip}`);
  
  // CONCEPT: Response Event Listeners
  // We can listen to the response 'finish' event to log response details
  res.on('finish', () => {
    console.log(`[${timestamp}] Response: ${res.statusCode} - ${req.method} ${req.url}`);
  });
  
  // CONCEPT: next() - Pass control to the next middleware
  next();
};

/**
 * CONCEPT: Request Validation Middleware
 * 
 * Validates that the request body is valid JSON
 * This is an example of validation middleware
 */
const validateJSON = (req, res, next) => {
  // Only validate for requests with a body (POST, PUT, PATCH)
  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    // Check if Content-Type is application/json
    const contentType = req.get('Content-Type');
    
    if (contentType && !contentType.includes('application/json')) {
      return res.status(400).json({
        success: false,
        message: 'Content-Type must be application/json'
      });
    }
  }
  
  next();
};

/**
 * CONCEPT: Rate Limiting Middleware (Simple Implementation)
 * 
 * Demonstrates how to implement basic rate limiting
 * In production, use a library like express-rate-limit
 */
const rateLimiter = (() => {
  // Store request counts per IP address
  const requests = new Map();
  const WINDOW_MS = 60 * 1000; // 1 minute window
  const MAX_REQUESTS = 100;    // Max requests per window
  
  return (req, res, next) => {
    const ip = req.ip;
    const now = Date.now();
    
    // Get or initialize request data for this IP
    if (!requests.has(ip)) {
      requests.set(ip, { count: 0, resetTime: now + WINDOW_MS });
    }
    
    const requestData = requests.get(ip);
    
    // Reset if window has passed
    if (now > requestData.resetTime) {
      requestData.count = 0;
      requestData.resetTime = now + WINDOW_MS;
    }
    
    // Increment request count
    requestData.count++;
    
    // Check if limit exceeded
    if (requestData.count > MAX_REQUESTS) {
      return res.status(429).json({
        success: false,
        message: 'Too many requests. Please try again later.'
      });
    }
    
    // Add rate limit headers
    res.set({
      'X-RateLimit-Limit': MAX_REQUESTS,
      'X-RateLimit-Remaining': MAX_REQUESTS - requestData.count,
      'X-RateLimit-Reset': new Date(requestData.resetTime).toISOString()
    });
    
    next();
  };
})();

/**
 * CONCEPT: CORS Preflight Handler (Educational)
 * 
 * Handles OPTIONS requests for CORS preflight
 * Note: We use the cors package in app.js, but this shows how it works
 */
const corsHandler = (req, res, next) => {
  // Set CORS headers
  res.header('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, PATCH, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.header('Access-Control-Allow-Credentials', 'true');
  
  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  
  next();
};

/**
 * CONCEPT: Error Handling Middleware
 * 
 * Centralized error handler for the entire application
 * Error handling middleware MUST have 4 parameters: (err, req, res, next)
 */
const errorHandler = (err, req, res, next) => {
  // Log the error (in production, use a proper logging service)
  console.error('Error occurred:', {
    message: err.message,
    stack: err.stack,
    url: req.url,
    method: req.method,
    timestamp: new Date().toISOString()
  });
  
  // CONCEPT: Error Response
  // Send appropriate error response based on error type
  
  // Default error status and message
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';
  
  // Handle specific error types
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation failed';
  } else if (err.name === 'UnauthorizedError') {
    statusCode = 401;
    message = 'Unauthorized access';
  }
  
  // Send error response
  res.status(statusCode).json({
    success: false,
    message: message,
    // Only include stack trace in development
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
};

/**
 * CONCEPT: Not Found Middleware
 * 
 * Handles requests to routes that don't exist
 * Should be placed after all other routes
 */
const notFoundHandler = (req, res, next) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.url}`,
    availableEndpoints: {
      auth: ['/api/auth/register', '/api/auth/login', '/api/auth/logout'],
      profile: ['/api/profile (GET, PUT, DELETE)']
    }
  });
};

/**
 * CONCEPT: Request Timing Middleware
 * 
 * Measures how long each request takes to process
 */
const requestTimer = (req, res, next) => {
  // Record start time
  const startTime = Date.now();
  
  // Listen for response finish event
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(`⏱️  ${req.method} ${req.url} - ${duration}ms`);
  });
  
  next();
};

// ============================================================================
// EXPORTS
// Export all custom middleware functions
// ============================================================================
module.exports = {
  requestLogger,
  validateJSON,
  rateLimiter,
  corsHandler,
  errorHandler,
  notFoundHandler,
  requestTimer
};

