# 👤 User Profile Manager

A full-stack educational web application demonstrating all key **Express.js concepts** with a React frontend. This project is designed to teach Express.js fundamentals through a practical, real-world example.

## 🎯 Project Overview

This application allows users to:
- ✅ Register new accounts with secure password hashing
- ✅ Login to existing accounts with session-based authentication
- ✅ View and edit their profile information
- ✅ Delete their account
- ✅ Logout securely

## 📚 Express.js Concepts Demonstrated

This project comprehensively demonstrates the following Express.js concepts:

### 1. **Express Application Setup** (`backend/app.js`)
- Creating an Express application instance
- Configuring the application
- Starting the server and listening on a port

### 2. **Middleware Stack** (`backend/app.js`)
- **Built-in Middleware**: `express.json()`, `express.urlencoded()`, `express.static()`
- **Third-party Middleware**: `morgan`, `cors`, `cookie-parser`
- **Application-level Middleware**: Applied to all routes
- **Route-level Middleware**: Applied to specific routes
- **Middleware Execution Order**: Understanding the middleware chain

### 3. **Express Router** (`backend/routes/`)
- Creating router modules for code organization
- Separating routes by functionality (auth, profile)
- Mounting routers at specific paths
- Route modularity and maintainability

### 4. **RESTful API Design** (`backend/routes/`)
- **GET**: Retrieve resources (profile data)
- **POST**: Create resources (register, login)
- **PUT/PATCH**: Update resources (profile updates)
- **DELETE**: Remove resources (account deletion)
- Proper HTTP status codes
- JSON request/response handling

### 5. **Express-Session** (`backend/app.js`)
- Session configuration and setup
- Session storage and retrieval
- Cookie configuration
- Session-based authentication
- Session destruction (logout)

### 6. **Custom Middleware** (`backend/middleware/`)
- **Authentication Middleware**: Protecting routes
- **Request Logger**: Logging request details
- **Error Handler**: Centralized error handling
- **Validation Middleware**: Request validation
- Creating reusable middleware functions

### 7. **Password Hashing** (`backend/routes/auth.js`)
- Using bcrypt for password hashing
- Comparing hashed passwords
- Secure password storage

### 8. **Error Handling** (`backend/middleware/customMiddleware.js`)
- Error handling middleware with 4 parameters
- Centralized error responses
- Custom error types
- 404 handling

### 9. **CORS Configuration** (`backend/app.js`)
- Enabling cross-origin requests
- Configuring allowed origins
- Handling credentials

### 10. **Static File Serving** (`backend/app.js`)
- Serving static files from a directory
- Using `express.static()` middleware

## 📁 Project Structure

```
user-profile-manager/
│
├── backend/                          # Express.js Backend
│   ├── app.js                       # ⭐ Main Express application
│   ├── package.json                 # Backend dependencies
│   │
│   ├── routes/                      # 🛣️ Express Router modules
│   │   ├── index.js                # Root routes
│   │   ├── auth.js                 # Authentication routes (register, login, logout)
│   │   └── profile.js              # Profile routes (GET, PUT, DELETE)
│   │
│   ├── middleware/                  # 🔧 Custom middleware
│   │   ├── authMiddleware.js       # Authentication checks
│   │   └── customMiddleware.js     # Logging, validation, error handling
│   │
│   ├── models/                      # 💾 Data models
│   │   └── database.js             # In-memory database and CRUD operations
│   │
│   └── public/                      # 📁 Static files directory
│
├── frontend/                         # React Frontend
│   ├── package.json                 # Frontend dependencies
│   ├── vite.config.js              # Vite configuration
│   ├── index.html                  # HTML entry point
│   │
│   └── src/
│       ├── main.jsx                # React entry point
│       ├── App.jsx                 # Main App component with routing
│       ├── App.css                 # Application styles
│       ├── index.css               # Global styles
│       │
│       ├── context/                # React Context
│       │   └── AuthContext.jsx    # Authentication state management
│       │
│       ├── services/               # API services
│       │   └── api.js             # Axios API client
│       │
│       ├── components/             # Reusable components
│       │   └── Navigation.jsx     # Navigation bar
│       │
│       └── pages/                  # Page components
│           ├── Home.jsx           # Home page
│           ├── Register.jsx       # Registration form
│           ├── Login.jsx          # Login form
│           ├── Profile.jsx        # Profile view
│           └── EditProfile.jsx    # Profile edit form
│
└── README.md                        # This file
```

## 🗺️ Express.js Concept Map

| Concept | File Location | Description |
|---------|--------------|-------------|
| **Express App Setup** | `backend/app.js` | Creating and configuring Express application |
| **Middleware Stack** | `backend/app.js` | morgan, cors, json, urlencoded, cookie-parser |
| **Express Router** | `backend/routes/*.js` | Modular route organization |
| **RESTful API** | `backend/routes/auth.js`<br>`backend/routes/profile.js` | GET, POST, PUT, DELETE endpoints |
| **Express-Session** | `backend/app.js`<br>`backend/routes/auth.js` | Session configuration and usage |
| **Custom Middleware** | `backend/middleware/*.js` | Auth checks, logging, error handling |
| **Password Hashing** | `backend/routes/auth.js` | bcrypt implementation |
| **Error Handling** | `backend/middleware/customMiddleware.js` | Centralized error handler |
| **CORS** | `backend/app.js` | Cross-origin configuration |
| **Static Files** | `backend/app.js` | Serving static assets |

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v14 or higher)
- **npm** or **yarn**

### Installation

1. **Clone or download this repository**

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

You need to run both the backend and frontend servers:

#### 1. Start the Backend Server

```bash
cd backend
npm start
# Or for development with auto-reload:
npm run dev
```

The backend server will start on **http://localhost:3000**

You should see:
```
🚀 User Profile Manager - Express.js Educational Server
📡 Server running on: http://localhost:3000
```

#### 2. Start the Frontend Development Server

In a new terminal:

```bash
cd frontend
npm run dev
```

The frontend will start on **http://localhost:5173**

#### 3. Open Your Browser

Navigate to **http://localhost:5173** to use the application.

## 📡 API Documentation

### Authentication Endpoints

#### Register a New User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "firstName": "John",
  "lastName": "Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "email": "user@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z"
  },
  "profile": { ... }
}
```

#### Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

#### Logout
```http
POST /api/auth/logout
```

**Response:**
```json
{
  "success": true,
  "message": "Logout successful"
}
```

#### Check Authentication Status
```http
GET /api/auth/check
```

**Response:**
```json
{
  "success": true,
  "authenticated": true,
  "user": {
    "id": 1,
    "email": "user@example.com"
  }
}
```

### Profile Endpoints (Protected - Requires Authentication)

#### Get Profile
```http
GET /api/profile
```

**Response:**
```json
{
  "success": true,
  "profile": {
    "id": 1,
    "userId": 1,
    "firstName": "John",
    "lastName": "Doe",
    "bio": "Software developer",
    "age": 30,
    "location": "New York, USA",
    "avatar": "",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

#### Update Profile
```http
PUT /api/profile
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "bio": "Full-stack developer",
  "age": 28,
  "location": "San Francisco, USA"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Profile updated successfully",
  "profile": { ... }
}
```

#### Delete Account
```http
DELETE /api/profile
```

**Response:**
```json
{
  "success": true,
  "message": "Account and profile deleted successfully"
}
```

## 🎓 Learning Guide

### For Beginners

If you're new to Express.js, follow this learning path:

1. **Start with `backend/app.js`**
   - Read the comments explaining each middleware
   - Understand the order of middleware execution
   - See how routes are mounted

2. **Explore `backend/routes/auth.js`**
   - Learn about Express Router
   - See RESTful API design in action
   - Understand password hashing with bcrypt
   - Learn session management

3. **Study `backend/routes/profile.js`**
   - See CRUD operations (GET, PUT, DELETE)
   - Understand protected routes
   - Learn about route parameters

4. **Review `backend/middleware/`**
   - Learn how to create custom middleware
   - Understand authentication middleware
   - See error handling patterns

5. **Examine `backend/models/database.js`**
   - Understand data operations
   - See how to structure database functions

### Key Concepts to Understand

#### Middleware
Middleware functions have access to `req`, `res`, and `next`:
```javascript
const myMiddleware = (req, res, next) => {
  // Do something
  next(); // Pass control to next middleware
};
```

#### Express Router
Organize routes into modules:
```javascript
const router = express.Router();
router.get('/path', handler);
module.exports = router;
```

#### Sessions
Store user data across requests:
```javascript
req.session.userId = user.id;  // Set
const userId = req.session.userId;  // Get
req.session.destroy();  // Clear
```

## 🔒 Security Notes

This is an **educational project**. For production use, consider:

- ✅ Use environment variables for secrets
- ✅ Use a real database (PostgreSQL, MongoDB, etc.)
- ✅ Implement rate limiting
- ✅ Add input sanitization
- ✅ Use HTTPS in production
- ✅ Implement CSRF protection
- ✅ Add proper logging and monitoring
- ✅ Use secure session storage (Redis, etc.)

## 🛠️ Technologies Used

### Backend
- **Express.js** - Web framework
- **express-session** - Session management
- **bcrypt** - Password hashing
- **cors** - Cross-origin resource sharing
- **morgan** - HTTP request logger
- **cookie-parser** - Cookie parsing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Vite** - Build tool and dev server

## 📝 License

This project is open source and available for educational purposes.

## 🤝 Contributing

This is an educational project. Feel free to fork and modify for your learning!

## 📧 Questions?

This project is designed to be self-explanatory with extensive comments. Read through the code comments to understand each concept!

---

**Happy Learning! 🚀**

