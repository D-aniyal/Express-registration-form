# Express.js Concepts - Detailed Breakdown

This document provides a detailed breakdown of where each Express.js concept is demonstrated in the codebase.

## 📋 Table of Contents

1. [Express Application Setup](#1-express-application-setup)
2. [Middleware](#2-middleware)
3. [Express Router](#3-express-router)
4. [RESTful API Design](#4-restful-api-design)
5. [Express-Session](#5-express-session)
6. [Custom Middleware](#6-custom-middleware)
7. [Password Hashing](#7-password-hashing)
8. [Error Handling](#8-error-handling)
9. [CORS Configuration](#9-cors-configuration)
10. [Static File Serving](#10-static-file-serving)

---

## 1. Express Application Setup

**Location:** `backend/app.js` (Lines 1-30)

### What You'll Learn:
- How to import and create an Express application
- Basic Express app configuration
- Starting a server and listening on a port

### Code Example:
```javascript
const express = require('express');
const app = express();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Key Points:
- `express()` creates an Express application instance
- `app.listen()` starts the server on a specified port
- The app object is the core of your Express application

---

## 2. Middleware

**Location:** `backend/app.js` (Lines 31-95)

### What You'll Learn:
- Built-in middleware (`express.json()`, `express.urlencoded()`, `express.static()`)
- Third-party middleware (`morgan`, `cors`, `cookie-parser`)
- Application-level middleware
- Middleware execution order

### Code Examples:

#### Built-in Middleware:
```javascript
app.use(express.json());  // Parse JSON bodies
app.use(express.urlencoded({ extended: false }));  // Parse URL-encoded bodies
app.use(express.static(path.join(__dirname, 'public')));  // Serve static files
```

#### Third-party Middleware:
```javascript
app.use(logger('dev'));  // Morgan - HTTP request logger
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));  // CORS
app.use(cookieParser());  // Parse cookies
```

### Key Points:
- Middleware functions execute in the order they are defined
- `app.use()` applies middleware to all routes
- Each middleware has access to `req`, `res`, and `next`
- Calling `next()` passes control to the next middleware

---

## 3. Express Router

**Location:** 
- `backend/routes/index.js`
- `backend/routes/auth.js`
- `backend/routes/profile.js`

### What You'll Learn:
- Creating router modules
- Organizing routes by functionality
- Mounting routers at specific paths
- Route modularity

### Code Example:
```javascript
// In routes/auth.js
const express = require('express');
const router = express.Router();

router.post('/register', (req, res) => { /* ... */ });
router.post('/login', (req, res) => { /* ... */ });

module.exports = router;

// In app.js
const authRouter = require('./routes/auth');
app.use('/api/auth', authRouter);
```

### Key Points:
- `express.Router()` creates a modular route handler
- Routers are like mini Express applications
- Routes are mounted at a base path (e.g., `/api/auth`)
- Keeps code organized and maintainable

---

## 4. RESTful API Design

**Location:** 
- `backend/routes/auth.js` (Lines 20-200)
- `backend/routes/profile.js` (Lines 20-180)

### What You'll Learn:
- HTTP methods (GET, POST, PUT, DELETE)
- RESTful endpoint design
- Proper HTTP status codes
- JSON request/response handling

### Code Examples:

#### GET - Retrieve a resource:
```javascript
router.get('/profile', (req, res) => {
  const profile = findProfileByUserId(req.session.userId);
  res.json({ success: true, profile });
});
```

#### POST - Create a resource:
```javascript
router.post('/register', async (req, res) => {
  const user = createUser(req.body);
  res.status(201).json({ success: true, user });
});
```

#### PUT - Update a resource:
```javascript
router.put('/profile', (req, res) => {
  const updated = updateProfile(req.session.userId, req.body);
  res.json({ success: true, profile: updated });
});
```

#### DELETE - Remove a resource:
```javascript
router.delete('/profile', (req, res) => {
  deleteUser(req.session.userId);
  res.json({ success: true, message: 'Deleted' });
});
```

### Key Points:
- Use appropriate HTTP methods for different operations
- Return proper status codes (200, 201, 400, 401, 404, 500)
- Use JSON for request and response bodies
- Follow REST conventions for endpoint naming

---

## 5. Express-Session

**Location:** 
- `backend/app.js` (Lines 70-90)
- `backend/routes/auth.js` (Lines 60-180)

### What You'll Learn:
- Session configuration
- Storing data in sessions
- Retrieving session data
- Session destruction (logout)
- Cookie configuration

### Code Examples:

#### Session Configuration:
```javascript
app.use(session({
  secret: 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    maxAge: 24 * 60 * 60 * 1000,  // 24 hours
    httpOnly: true,
    secure: false  // true in production with HTTPS
  }
}));
```

#### Storing Session Data:
```javascript
req.session.userId = user.id;
req.session.email = user.email;
```

#### Retrieving Session Data:
```javascript
const userId = req.session.userId;
```

#### Destroying Session:
```javascript
req.session.destroy((err) => {
  res.clearCookie('connect.sid');
  res.json({ success: true });
});
```

### Key Points:
- Sessions maintain state across HTTP requests
- Session data is stored server-side
- Session ID is stored in a cookie on the client
- Use sessions for authentication state

---

## 6. Custom Middleware

**Location:** 
- `backend/middleware/authMiddleware.js`
- `backend/middleware/customMiddleware.js`

### What You'll Learn:
- Creating custom middleware functions
- Authentication middleware
- Request logging middleware
- Error handling middleware
- Middleware factory pattern

### Code Examples:

#### Authentication Middleware:
```javascript
const isAuthenticated = (req, res, next) => {
  if (req.session && req.session.userId) {
    return next();  // User is authenticated
  }
  return res.status(401).json({ message: 'Authentication required' });
};
```

#### Request Logger Middleware:
```javascript
const requestLogger = (req, res, next) => {
  console.log(`${req.method} ${req.url} - ${new Date().toISOString()}`);
  next();
};
```

#### Error Handler Middleware:
```javascript
const errorHandler = (err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message
  });
};
```

### Key Points:
- Middleware functions have signature `(req, res, next)`
- Error handlers have signature `(err, req, res, next)`
- Call `next()` to pass control to the next middleware
- Call `next(error)` to pass errors to error handler

---

## 7. Password Hashing

**Location:** `backend/routes/auth.js` (Lines 50-70, 120-140)

### What You'll Learn:
- Using bcrypt for password hashing
- Hashing passwords before storage
- Comparing passwords during login
- Salt rounds and security

### Code Examples:

#### Hashing a Password:
```javascript
const bcrypt = require('bcrypt');
const saltRounds = 10;
const hashedPassword = await bcrypt.hash(password, saltRounds);
```

#### Comparing Passwords:
```javascript
const isValid = await bcrypt.compare(plainPassword, hashedPassword);
```

### Key Points:
- Never store plain text passwords
- bcrypt automatically handles salting
- Higher salt rounds = more secure but slower
- Use async versions for better performance

---

## 8. Error Handling

**Location:** 
- `backend/middleware/customMiddleware.js` (Lines 120-160)
- `backend/app.js` (Lines 110-130)

### What You'll Learn:
- Error handling middleware
- Centralized error responses
- 404 handling
- Error propagation with `next(error)`

### Code Examples:

#### Error Handler:
```javascript
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message
  });
});
```

#### 404 Handler:
```javascript
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});
```

#### Passing Errors:
```javascript
router.get('/route', (req, res, next) => {
  try {
    // ... code
  } catch (error) {
    next(error);  // Pass to error handler
  }
});
```

### Key Points:
- Error middleware must have 4 parameters
- Define error handlers after all other middleware
- Use `next(error)` to pass errors to error handler
- Return appropriate status codes

---

## 9. CORS Configuration

**Location:** `backend/app.js` (Lines 60-65)

### What You'll Learn:
- Enabling cross-origin requests
- Configuring allowed origins
- Handling credentials (cookies)
- CORS headers

### Code Example:
```javascript
app.use(cors({
  origin: 'http://localhost:5173',  // Frontend URL
  credentials: true  // Allow cookies
}));
```

### Key Points:
- CORS allows frontend on different domain to access API
- `credentials: true` allows cookies to be sent
- Specify exact origin in production
- Required for session-based auth with separate frontend

---

## 10. Static File Serving

**Location:** `backend/app.js` (Line 58)

### What You'll Learn:
- Serving static files (HTML, CSS, JS, images)
- Using `express.static()` middleware
- Setting up a public directory

### Code Example:
```javascript
app.use(express.static(path.join(__dirname, 'public')));
```

### Key Points:
- Files in the public directory are served directly
- Access files at root URL (e.g., `/image.jpg`)
- Useful for serving frontend builds
- Can set multiple static directories

---

## 🎯 Learning Path

### Beginner Level:
1. Express Application Setup
2. Basic Middleware
3. Express Router
4. RESTful API Design

### Intermediate Level:
5. Express-Session
6. Custom Middleware
7. Password Hashing

### Advanced Level:
8. Error Handling
9. CORS Configuration
10. Complete Application Architecture

---

## 📚 Additional Resources

- [Express.js Official Documentation](https://expressjs.com/)
- [MDN Web Docs - HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [REST API Tutorial](https://restfulapi.net/)
- [bcrypt Documentation](https://www.npmjs.com/package/bcrypt)

---

**Happy Learning! 🚀**

