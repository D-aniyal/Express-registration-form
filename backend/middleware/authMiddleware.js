// ============================================================================
// AUTHENTICATION MIDDLEWARE
// CONCEPT: Custom Middleware - Creating middleware to protect routes
// CONCEPT: Session Validation - Checking if user is authenticated
// ============================================================================

/**
 * CONCEPT: Authentication Middleware Function
 * 
 * Middleware functions have access to:
 * - req (request object)
 * - res (response object)
 * - next (function to pass control to the next middleware)
 * 
 * This middleware checks if a user is authenticated before allowing
 * access to protected routes
 */
const isAuthenticated = (req, res, next) => {
  // CONCEPT: Session Check - Verify if userId exists in session
  // If the user is logged in, req.session.userId will be set
  if (req.session && req.session.userId) {
    // User is authenticated, proceed to the next middleware/route handler
    // CONCEPT: next() - Passing control to the next function in the stack
    return next();
  }
  
  // User is not authenticated, send 401 Unauthorized response
  return res.status(401).json({
    success: false,
    message: 'Authentication required. Please log in.'
  });
};

/**
 * CONCEPT: Optional Authentication Middleware
 * 
 * This middleware checks authentication but doesn't block the request
 * Useful for routes that behave differently for authenticated vs. non-authenticated users
 */
const optionalAuth = (req, res, next) => {
  // Add an isAuthenticated flag to the request object
  req.isAuthenticated = !!(req.session && req.session.userId);
  
  // Always proceed to the next middleware
  next();
};

/**
 * CONCEPT: Role-Based Middleware (Educational Example)
 * 
 * This demonstrates how you could implement role-based access control
 * In this simple app, we don't use roles, but this shows the pattern
 */
const requireRole = (role) => {
  // This returns a middleware function (middleware factory pattern)
  return (req, res, next) => {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required'
      });
    }
    
    // In a real app, you would check the user's role from the database
    // For educational purposes, we'll just demonstrate the pattern
    const userRole = req.session.role || 'user';
    
    if (userRole !== role) {
      return res.status(403).json({
        success: false,
        message: 'Insufficient permissions'
      });
    }
    
    next();
  };
};

// ============================================================================
// EXPORTS
// Export middleware functions to be used in routes
// ============================================================================
module.exports = {
  isAuthenticated,
  optionalAuth,
  requireRole
};

