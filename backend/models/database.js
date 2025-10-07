// ============================================================================
// IN-MEMORY DATABASE
// This file simulates a database using JavaScript objects and arrays
// In production, you would use a real database like MongoDB, PostgreSQL, etc.
// ============================================================================

// CONCEPT: Data Storage - In-Memory Database
// Using JavaScript objects to store data (resets when server restarts)
const database = {
  users: [],      // Array to store user accounts
  profiles: [],   // Array to store user profiles
  nextUserId: 1,  // Auto-increment ID counter
  nextProfileId: 1
};

// ============================================================================
// USER MODEL OPERATIONS
// CRUD operations for user accounts
// ============================================================================

/**
 * Create a new user
 * @param {Object} userData - User data (email, password)
 * @returns {Object} Created user object
 */
const createUser = (userData) => {
  const user = {
    id: database.nextUserId++,
    email: userData.email,
    password: userData.password, // Will be hashed before storing
    createdAt: new Date().toISOString()
  };
  
  database.users.push(user);
  return user;
};

/**
 * Find user by email
 * @param {string} email - User email
 * @returns {Object|null} User object or null if not found
 */
const findUserByEmail = (email) => {
  return database.users.find(user => user.email === email) || null;
};

/**
 * Find user by ID
 * @param {number} userId - User ID
 * @returns {Object|null} User object or null if not found
 */
const findUserById = (userId) => {
  return database.users.find(user => user.id === userId) || null;
};

/**
 * Get all users (for admin purposes - passwords should be excluded)
 * @returns {Array} Array of users
 */
const getAllUsers = () => {
  return database.users.map(user => ({
    id: user.id,
    email: user.email,
    createdAt: user.createdAt
  }));
};

/**
 * Delete user by ID
 * @param {number} userId - User ID
 * @returns {boolean} True if deleted, false if not found
 */
const deleteUser = (userId) => {
  const index = database.users.findIndex(user => user.id === userId);
  if (index !== -1) {
    database.users.splice(index, 1);
    // Also delete associated profile
    deleteProfileByUserId(userId);
    return true;
  }
  return false;
};

// ============================================================================
// PROFILE MODEL OPERATIONS
// CRUD operations for user profiles
// ============================================================================

/**
 * Create a new profile for a user
 * @param {number} userId - User ID
 * @param {Object} profileData - Profile data
 * @returns {Object} Created profile object
 */
const createProfile = (userId, profileData = {}) => {
  const profile = {
    id: database.nextProfileId++,
    userId: userId,
    firstName: profileData.firstName || '',
    lastName: profileData.lastName || '',
    bio: profileData.bio || '',
    age: profileData.age || null,
    location: profileData.location || '',
    avatar: profileData.avatar || '',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  database.profiles.push(profile);
  return profile;
};

/**
 * Find profile by user ID
 * @param {number} userId - User ID
 * @returns {Object|null} Profile object or null if not found
 */
const findProfileByUserId = (userId) => {
  return database.profiles.find(profile => profile.userId === userId) || null;
};

/**
 * Update profile by user ID
 * @param {number} userId - User ID
 * @param {Object} updates - Profile updates
 * @returns {Object|null} Updated profile or null if not found
 */
const updateProfile = (userId, updates) => {
  const profile = findProfileByUserId(userId);
  
  if (!profile) {
    return null;
  }
  
  // Update allowed fields
  const allowedFields = ['firstName', 'lastName', 'bio', 'age', 'location', 'avatar'];
  allowedFields.forEach(field => {
    if (updates[field] !== undefined) {
      profile[field] = updates[field];
    }
  });
  
  profile.updatedAt = new Date().toISOString();
  return profile;
};

/**
 * Delete profile by user ID
 * @param {number} userId - User ID
 * @returns {boolean} True if deleted, false if not found
 */
const deleteProfileByUserId = (userId) => {
  const index = database.profiles.findIndex(profile => profile.userId === userId);
  if (index !== -1) {
    database.profiles.splice(index, 1);
    return true;
  }
  return false;
};

/**
 * Get all profiles (for admin purposes)
 * @returns {Array} Array of all profiles
 */
const getAllProfiles = () => {
  return database.profiles;
};

// ============================================================================
// DATABASE UTILITY FUNCTIONS
// ============================================================================

/**
 * Get database statistics
 * @returns {Object} Database stats
 */
const getDatabaseStats = () => {
  return {
    totalUsers: database.users.length,
    totalProfiles: database.profiles.length,
    timestamp: new Date().toISOString()
  };
};

/**
 * Clear all data (for testing purposes)
 */
const clearDatabase = () => {
  database.users = [];
  database.profiles = [];
  database.nextUserId = 1;
  database.nextProfileId = 1;
};

// ============================================================================
// EXPORTS
// Export all database functions for use in other modules
// ============================================================================
module.exports = {
  // User operations
  createUser,
  findUserByEmail,
  findUserById,
  getAllUsers,
  deleteUser,
  
  // Profile operations
  createProfile,
  findProfileByUserId,
  updateProfile,
  deleteProfileByUserId,
  getAllProfiles,
  
  // Utility functions
  getDatabaseStats,
  clearDatabase
};

