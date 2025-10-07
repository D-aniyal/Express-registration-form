// ============================================================================
// AUTHENTICATION ROUTER
// CONCEPT: Express Router - Organizing authentication routes into a module
// CONCEPT: RESTful API - Implementing REST endpoints for authentication
// CONCEPT: Password Hashing - Using bcrypt for secure password storage
// CONCEPT: Sessions - Managing user login state with express-session
// ============================================================================

const express = require('express');
const bcrypt = require('bcrypt');

// CONCEPT: Express Router - Creating a router instance
const router = express.Router();

// Import database functions
const {
  createUser,
  findUserByEmail,
  createProfile
} = require('../models/database');

// ============================================================================
// ROUTE: POST /api/auth/register
// CONCEPT: RESTful API - POST method for creating a new resource (user account)
// CONCEPT: Password Hashing - Using bcrypt to hash passwords before storage
// ============================================================================
router.post('/register', async (req, res, next) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    
    // Validation: Check if required fields are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    
    // Validation: Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email format'
      });
    }
    
    // Validation: Check password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long'
      });
    }
    
    // Check if user already exists
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User with this email already exists'
      });
    }
    
    // CONCEPT: Bcrypt Password Hashing
    // Hash the password before storing it in the database
    // The salt rounds (10) determine the computational cost
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    // Create new user with hashed password
    const newUser = createUser({
      email,
      password: hashedPassword
    });
    
    // Create a profile for the new user
    const newProfile = createProfile(newUser.id, {
      firstName: firstName || '',
      lastName: lastName || ''
    });
    
    // CONCEPT: Express-Session - Storing user data in session
    // This creates a session and stores the user ID
    req.session.userId = newUser.id;
    req.session.email = newUser.email;
    
    // Send success response (exclude password from response)
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: newUser.id,
        email: newUser.email,
        createdAt: newUser.createdAt
      },
      profile: newProfile
    });
    
  } catch (error) {
    // CONCEPT: Error Handling - Passing errors to error handling middleware
    next(error);
  }
});

// ============================================================================
// ROUTE: POST /api/auth/login
// CONCEPT: RESTful API - POST method for authentication
// CONCEPT: Password Verification - Using bcrypt to compare passwords
// CONCEPT: Sessions - Creating a session upon successful login
// ============================================================================
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    // Validation: Check if credentials are provided
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    
    // Find user by email
    const user = findUserByEmail(email);
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    
    // CONCEPT: Bcrypt Password Comparison
    // Compare the provided password with the hashed password in database
    const isPasswordValid = await bcrypt.compare(password, user.password);
    
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }
    
    // CONCEPT: Express-Session - Creating a session for authenticated user
    // Store user information in the session
    req.session.userId = user.id;
    req.session.email = user.email;
    
    // Send success response
    res.json({
      success: true,
      message: 'Login successful',
      user: {
        id: user.id,
        email: user.email
      }
    });
    
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// ROUTE: POST /api/auth/logout
// CONCEPT: Sessions - Destroying a session to log out the user
// ============================================================================
router.post('/logout', (req, res, next) => {
  // CONCEPT: Session Destruction
  // req.session.destroy() removes the session from the store
  req.session.destroy((err) => {
    if (err) {
      return next(err);
    }
    
    // Clear the session cookie
    res.clearCookie('connect.sid');
    
    res.json({
      success: true,
      message: 'Logout successful'
    });
  });
});

// ============================================================================
// ROUTE: GET /api/auth/check
// CONCEPT: Sessions - Checking if a user is authenticated
// This endpoint allows the frontend to check authentication status
// ============================================================================
router.get('/check', (req, res) => {
  // CONCEPT: Session Data Access
  // Check if userId exists in the session
  if (req.session.userId) {
    res.json({
      success: true,
      authenticated: true,
      user: {
        id: req.session.userId,
        email: req.session.email
      }
    });
  } else {
    res.json({
      success: true,
      authenticated: false
    });
  }
});

// ============================================================================
// CONCEPT: Exporting the Router
// This router will be mounted at /api/auth in app.js
// ============================================================================
module.exports = router;

