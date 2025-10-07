# 🚀 Quick Start Guide

Get the User Profile Manager up and running in 5 minutes!

## Prerequisites

Make sure you have installed:
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)

Check your installation:
```bash
node --version
npm --version
```

## Installation Steps

### Step 1: Navigate to Backend Directory

```bash
cd backend
```

### Step 2: Install Backend Dependencies

```bash
npm install
```

This will install:
- express
- express-session
- bcrypt
- cors
- cookie-parser
- morgan

### Step 3: Navigate to Frontend Directory

```bash
cd ../frontend
```

### Step 4: Install Frontend Dependencies

```bash
npm install
```

This will install:
- react
- react-dom
- react-router-dom
- axios
- vite

## Running the Application

### Terminal 1: Start Backend Server

```bash
cd backend
npm start
```

You should see:
```
============================================================
🚀 User Profile Manager - Express.js Educational Server
============================================================
📡 Server running on: http://localhost:3000
🎯 Environment: development
📅 Started at: [current date/time]
============================================================

📚 Express.js Concepts Demonstrated:
  ✓ Express Application Setup
  ✓ Middleware Stack (morgan, cors, json, urlencoded)
  ✓ Express-Session for Authentication
  ✓ Express Router for Route Organization
  ✓ Custom Middleware (logging, auth, error handling)
  ✓ RESTful API Design
  ✓ Static File Serving
============================================================
```

### Terminal 2: Start Frontend Server

Open a **new terminal** and run:

```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.0.8  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Step 5: Open Your Browser

Navigate to: **http://localhost:5173**

## Testing the Application

### 1. Register a New Account

1. Click "Get Started" or "Register"
2. Fill in the form:
   - Email: `test@example.com`
   - Password: `password123`
   - First Name: `John`
   - Last Name: `Doe`
3. Click "Create Account"

You'll be automatically logged in and redirected to your profile!

### 2. View Your Profile

You should see:
- Your name and email
- Profile information (initially empty)
- "Edit Profile" and "Delete Account" buttons

### 3. Edit Your Profile

1. Click "Edit Profile"
2. Fill in your information:
   - Bio
   - Age
   - Location
3. Click "Save Changes"

### 4. Logout and Login

1. Click "Logout" in the navigation
2. Click "Login"
3. Enter your credentials
4. You're back in!

## Troubleshooting

### Backend won't start

**Error:** `Cannot find module 'express'`
- **Solution:** Run `npm install` in the backend directory

**Error:** `Port 3000 is already in use`
- **Solution:** Kill the process using port 3000 or change the port in `backend/app.js`

### Frontend won't start

**Error:** `Cannot find module 'react'`
- **Solution:** Run `npm install` in the frontend directory

**Error:** `Port 5173 is already in use`
- **Solution:** Vite will automatically try the next available port

### Can't login or register

**Error:** Network error or CORS error
- **Solution:** Make sure the backend server is running on port 3000
- Check that CORS is configured correctly in `backend/app.js`

### Session not persisting

**Problem:** Logged out after refresh
- **Solution:** Make sure `credentials: true` is set in both:
  - Backend CORS config (`backend/app.js`)
  - Frontend API client (`frontend/src/services/api.js`)

## Development Mode

For development with auto-reload:

### Backend (with nodemon)
```bash
cd backend
npm run dev
```

### Frontend (already has hot reload)
```bash
cd frontend
npm run dev
```

## Next Steps

Now that you have the app running:

1. **Explore the Code**
   - Read `README.md` for project overview
   - Read `CONCEPTS.md` for detailed concept explanations
   - Look at the code comments in each file

2. **Understand the Flow**
   - Start with `backend/app.js` to see the Express setup
   - Check `backend/routes/auth.js` for authentication
   - Review `backend/middleware/` for custom middleware

3. **Experiment**
   - Try adding new profile fields
   - Add new routes
   - Create new middleware
   - Modify the frontend UI

4. **Learn by Doing**
   - Break something and fix it
   - Add console.logs to understand the flow
   - Use browser DevTools to inspect network requests

## API Testing (Optional)

You can test the API directly using tools like:
- **Postman** - [Download here](https://www.postman.com/)
- **Thunder Client** - VS Code extension
- **curl** - Command line tool

Example curl commands:

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -c cookies.txt \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Profile (requires login)
```bash
curl -X GET http://localhost:3000/api/profile \
  -b cookies.txt
```

## Building for Production

### Frontend
```bash
cd frontend
npm run build
```

This creates an optimized build in `frontend/dist/`

### Backend
The backend is ready for production. Just:
1. Set environment variables
2. Use a real database
3. Enable HTTPS
4. Use a production session store

## Need Help?

- Read the code comments - they explain everything!
- Check `CONCEPTS.md` for detailed explanations
- Review `README.md` for API documentation

---

**You're all set! Happy coding! 🎉**

