// ============================================================================
// INDEX ROUTER - Welcome/Health Check Routes
// CONCEPT: Express Router - Creating a router module
// ============================================================================

const express = require('express');

// CONCEPT: Creating a Router Instance
// Router is like a mini Express application that handles routes
const router = express.Router();

// ============================================================================
// CONCEPT: Route Handler - GET Request
// Defines what happens when a GET request is made to the root path
// ============================================================================
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to User Profile Manager API',
    version: '1.0.0',
    endpoints: {
      auth: {
        register: 'POST /api/auth/register',
        login: 'POST /api/auth/login',
        logout: 'POST /api/auth/logout',
        checkAuth: 'GET /api/auth/check'
      },
      profile: {
        getProfile: 'GET /api/profile',
        updateProfile: 'PUT /api/profile',
        deleteProfile: 'DELETE /api/profile'
      }
    }
  });
});

// Health check endpoint
router.get('/health', (req, res) => {
  res.json({
    success: true,
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

// CONCEPT: Exporting the Router
// This router will be imported and mounted in app.js
module.exports = router;

