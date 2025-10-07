// ============================================================================
// PROFILE ROUTER
// CONCEPT: Express Router - Organizing profile routes into a module
// CONCEPT: RESTful API - Implementing CRUD operations (GET, PUT, DELETE)
// CONCEPT: Protected Routes - All routes here require authentication
// ============================================================================

const express = require('express');

// CONCEPT: Express Router - Creating a router instance
const router = express.Router();

// Import database functions
const {
  findProfileByUserId,
  updateProfile,
  deleteProfileByUserId,
  deleteUser
} = require('../models/database');

// ============================================================================
// ROUTE: GET /api/profile
// CONCEPT: RESTful API - GET method to retrieve a resource
// Retrieves the authenticated user's profile
// ============================================================================
router.get('/', (req, res, next) => {
  try {
    // CONCEPT: Session Data - Accessing user ID from session
    // The isAuthenticated middleware ensures req.session.userId exists
    const userId = req.session.userId;
    
    // Find the user's profile
    const profile = findProfileByUserId(userId);
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }
    
    // CONCEPT: RESTful Response - Sending JSON data
    res.json({
      success: true,
      profile: profile
    });
    
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// ROUTE: PUT /api/profile
// CONCEPT: RESTful API - PUT method to update a resource
// Updates the authenticated user's profile
// ============================================================================
router.put('/', (req, res, next) => {
  try {
    const userId = req.session.userId;
    const updates = req.body;
    
    // Validation: Check if updates are provided
    if (!updates || Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No updates provided'
      });
    }
    
    // Validation: Validate age if provided
    if (updates.age !== undefined) {
      const age = parseInt(updates.age);
      if (isNaN(age) || age < 0 || age > 150) {
        return res.status(400).json({
          success: false,
          message: 'Invalid age value'
        });
      }
      updates.age = age;
    }
    
    // Update the profile
    const updatedProfile = updateProfile(userId, updates);
    
    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }
    
    // CONCEPT: RESTful Response - Sending updated resource
    res.json({
      success: true,
      message: 'Profile updated successfully',
      profile: updatedProfile
    });
    
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// ROUTE: DELETE /api/profile
// CONCEPT: RESTful API - DELETE method to remove a resource
// Deletes the authenticated user's profile and account
// ============================================================================
router.delete('/', (req, res, next) => {
  try {
    const userId = req.session.userId;
    
    // Delete the user (this also deletes the associated profile)
    const deleted = deleteUser(userId);
    
    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }
    
    // CONCEPT: Session Destruction - Logout user after account deletion
    req.session.destroy((err) => {
      if (err) {
        return next(err);
      }
      
      res.clearCookie('connect.sid');
      
      // CONCEPT: RESTful Response - Confirming deletion
      res.json({
        success: true,
        message: 'Account and profile deleted successfully'
      });
    });
    
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// ROUTE: PATCH /api/profile
// CONCEPT: RESTful API - PATCH method for partial updates
// Alternative to PUT for updating specific fields
// ============================================================================
router.patch('/', (req, res, next) => {
  try {
    const userId = req.session.userId;
    const updates = req.body;
    
    // Validation: Check if updates are provided
    if (!updates || Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No updates provided'
      });
    }
    
    // Update the profile (same logic as PUT for this simple example)
    const updatedProfile = updateProfile(userId, updates);
    
    if (!updatedProfile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }
    
    res.json({
      success: true,
      message: 'Profile updated successfully',
      profile: updatedProfile
    });
    
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// CONCEPT: Route Parameters - Dynamic URL segments
// Example route showing how to use URL parameters
// This is educational - showing different ways to structure routes
// ============================================================================
router.get('/field/:fieldName', (req, res, next) => {
  try {
    const userId = req.session.userId;
    
    // CONCEPT: Route Parameters - Accessing URL parameters
    const fieldName = req.params.fieldName;
    
    const profile = findProfileByUserId(userId);
    
    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'Profile not found'
      });
    }
    
    // Check if the field exists in the profile
    if (!(fieldName in profile)) {
      return res.status(400).json({
        success: false,
        message: `Field '${fieldName}' does not exist in profile`
      });
    }
    
    res.json({
      success: true,
      field: fieldName,
      value: profile[fieldName]
    });
    
  } catch (error) {
    next(error);
  }
});

// ============================================================================
// CONCEPT: Exporting the Router
// This router will be mounted at /api/profile in app.js
// All routes here are protected by the isAuthenticated middleware
// ============================================================================
module.exports = router;

