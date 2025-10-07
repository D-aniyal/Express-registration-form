// ============================================================================
// API SERVICE
// Centralized API client for making requests to the Express backend
// Uses axios for HTTP requests
// ============================================================================

import axios from 'axios';

// Create axios instance with default configuration
const api = axios.create({
  baseURL: 'http://localhost:3000',
  withCredentials: true, // Important: Send cookies with requests for session management
  headers: {
    'Content-Type': 'application/json'
  }
});

// ============================================================================
// AUTHENTICATION API CALLS
// ============================================================================

/**
 * Register a new user
 * @param {Object} userData - User registration data
 * @returns {Promise} API response
 */
export const register = async (userData) => {
  const response = await api.post('/api/auth/register', userData);
  return response.data;
};

/**
 * Login user
 * @param {Object} credentials - User login credentials
 * @returns {Promise} API response
 */
export const login = async (credentials) => {
  const response = await api.post('/api/auth/login', credentials);
  return response.data;
};

/**
 * Logout user
 * @returns {Promise} API response
 */
export const logout = async () => {
  const response = await api.post('/api/auth/logout');
  return response.data;
};

/**
 * Check authentication status
 * @returns {Promise} API response
 */
export const checkAuth = async () => {
  const response = await api.get('/api/auth/check');
  return response.data;
};

// ============================================================================
// PROFILE API CALLS
// ============================================================================

/**
 * Get user profile
 * @returns {Promise} API response
 */
export const getProfile = async () => {
  const response = await api.get('/api/profile');
  return response.data;
};

/**
 * Update user profile
 * @param {Object} profileData - Profile update data
 * @returns {Promise} API response
 */
export const updateProfile = async (profileData) => {
  const response = await api.put('/api/profile', profileData);
  return response.data;
};

/**
 * Delete user account and profile
 * @returns {Promise} API response
 */
export const deleteAccount = async () => {
  const response = await api.delete('/api/profile');
  return response.data;
};

// ============================================================================
// AXIOS INTERCEPTORS
// Handle errors globally
// ============================================================================

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle specific error cases
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      if (status === 401) {
        // Unauthorized - could redirect to login
        console.error('Unauthorized access');
      } else if (status === 404) {
        console.error('Resource not found');
      } else if (status === 500) {
        console.error('Server error');
      }
      
      // Return the error data for component handling
      return Promise.reject(data);
    } else if (error.request) {
      // Request made but no response received
      console.error('No response from server');
      return Promise.reject({ message: 'Network error. Please check your connection.' });
    } else {
      // Something else happened
      console.error('Error:', error.message);
      return Promise.reject({ message: error.message });
    }
  }
);

export default api;

