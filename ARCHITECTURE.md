# 🏗️ Application Architecture

## System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                     http://localhost:5173                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP Requests
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    REACT FRONTEND (Vite)                         │
│                                                                   │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────┐         │
│  │   Pages     │  │  Components  │  │    Context     │         │
│  │             │  │              │  │                │         │
│  │ - Home      │  │ - Navigation │  │ - AuthContext  │         │
│  │ - Register  │  │              │  │                │         │
│  │ - Login     │  │              │  │                │         │
│  │ - Profile   │  │              │  │                │         │
│  │ - EditProf. │  │              │  │                │         │
│  └─────────────┘  └──────────────┘  └────────────────┘         │
│                                                                   │
│  ┌──────────────────────────────────────────────────┐           │
│  │           API Service (Axios)                     │           │
│  │  - register()  - login()  - logout()             │           │
│  │  - getProfile()  - updateProfile()               │           │
│  │  - deleteAccount()                               │           │
│  └──────────────────────────────────────────────────┘           │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP/JSON + Cookies
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                 EXPRESS.JS BACKEND SERVER                        │
│                   http://localhost:3000                          │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                  MIDDLEWARE STACK                         │   │
│  │  1. Morgan (Logging)                                     │   │
│  │  2. express.json() (Parse JSON)                          │   │
│  │  3. express.urlencoded() (Parse Forms)                   │   │
│  │  4. cookie-parser (Parse Cookies)                        │   │
│  │  5. express.static() (Static Files)                      │   │
│  │  6. CORS (Cross-Origin)                                  │   │
│  │  7. express-session (Session Management)                 │   │
│  │  8. Custom Request Logger                                │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                    ROUTES (Express Router)                │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │  /api/auth (Public Routes)                      │    │   │
│  │  │  - POST /register  → Create account             │    │   │
│  │  │  - POST /login     → Authenticate user          │    │   │
│  │  │  - POST /logout    → End session                │    │   │
│  │  │  - GET  /check     → Check auth status          │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │  /api/profile (Protected Routes)                │    │   │
│  │  │  [isAuthenticated Middleware]                   │    │   │
│  │  │  - GET    /  → Get user profile                 │    │   │
│  │  │  - PUT    /  → Update profile                   │    │   │
│  │  │  - DELETE /  → Delete account                   │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              CUSTOM MIDDLEWARE                            │   │
│  │  - isAuthenticated (Auth Check)                          │   │
│  │  - requestLogger (Logging)                               │   │
│  │  - errorHandler (Error Handling)                         │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                  DATA LAYER                               │   │
│  │  ┌────────────────────────────────────────────────┐      │   │
│  │  │  In-Memory Database                            │      │   │
│  │  │  - users[]    (id, email, password, created)   │      │   │
│  │  │  - profiles[] (id, userId, firstName, ...)     │      │   │
│  │  └────────────────────────────────────────────────┘      │   │
│  │                                                           │   │
│  │  ┌────────────────────────────────────────────────┐      │   │
│  │  │  CRUD Operations                               │      │   │
│  │  │  - createUser()    - findUserByEmail()         │      │   │
│  │  │  - createProfile() - updateProfile()           │      │   │
│  │  │  - deleteUser()    - findProfileByUserId()     │      │   │
│  │  └────────────────────────────────────────────────┘      │   │
│  └──────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

## Request Flow Diagrams

### 1. User Registration Flow

```
User Browser                React Frontend              Express Backend              Database
     │                           │                           │                          │
     │  Fill Registration Form   │                           │                          │
     │──────────────────────────>│                           │                          │
     │                           │                           │                          │
     │                           │  POST /api/auth/register  │                          │
     │                           │──────────────────────────>│                          │
     │                           │  { email, password }      │                          │
     │                           │                           │                          │
     │                           │                           │  Validate Input          │
     │                           │                           │─────────┐                │
     │                           │                           │         │                │
     │                           │                           │<────────┘                │
     │                           │                           │                          │
     │                           │                           │  Hash Password (bcrypt)  │
     │                           │                           │─────────┐                │
     │                           │                           │         │                │
     │                           │                           │<────────┘                │
     │                           │                           │                          │
     │                           │                           │  createUser()            │
     │                           │                           │─────────────────────────>│
     │                           │                           │                          │
     │                           │                           │  createProfile()         │
     │                           │                           │─────────────────────────>│
     │                           │                           │                          │
     │                           │                           │  Create Session          │
     │                           │                           │─────────┐                │
     │                           │                           │         │                │
     │                           │                           │<────────┘                │
     │                           │                           │                          │
     │                           │  201 Created + Cookie     │                          │
     │                           │<──────────────────────────│                          │
     │                           │  { user, profile }        │                          │
     │                           │                           │                          │
     │  Redirect to Profile      │                           │                          │
     │<──────────────────────────│                           │                          │
     │                           │                           │                          │
```

### 2. User Login Flow

```
User Browser                React Frontend              Express Backend              Database
     │                           │                           │                          │
     │  Enter Credentials        │                           │                          │
     │──────────────────────────>│                           │                          │
     │                           │                           │                          │
     │                           │  POST /api/auth/login     │                          │
     │                           │──────────────────────────>│                          │
     │                           │  { email, password }      │                          │
     │                           │                           │                          │
     │                           │                           │  findUserByEmail()       │
     │                           │                           │─────────────────────────>│
     │                           │                           │<─────────────────────────│
     │                           │                           │  user data               │
     │                           │                           │                          │
     │                           │                           │  bcrypt.compare()        │
     │                           │                           │─────────┐                │
     │                           │                           │         │                │
     │                           │                           │<────────┘                │
     │                           │                           │                          │
     │                           │                           │  Create Session          │
     │                           │                           │─────────┐                │
     │                           │                           │         │                │
     │                           │                           │<────────┘                │
     │                           │                           │                          │
     │                           │  200 OK + Session Cookie  │                          │
     │                           │<──────────────────────────│                          │
     │                           │  { user }                 │                          │
     │                           │                           │                          │
     │  Redirect to Profile      │                           │                          │
     │<──────────────────────────│                           │                          │
     │                           │                           │                          │
```

### 3. Get Profile Flow (Protected Route)

```
User Browser                React Frontend              Express Backend              Database
     │                           │                           │                          │
     │  Click "Profile"          │                           │                          │
     │──────────────────────────>│                           │                          │
     │                           │                           │                          │
     │                           │  GET /api/profile         │                          │
     │                           │──────────────────────────>│                          │
     │                           │  + Session Cookie         │                          │
     │                           │                           │                          │
     │                           │                           │  isAuthenticated()       │
     │                           │                           │  Check Session           │
     │                           │                           │─────────┐                │
     │                           │                           │         │                │
     │                           │                           │<────────┘                │
     │                           │                           │  ✓ Authenticated         │
     │                           │                           │                          │
     │                           │                           │  findProfileByUserId()   │
     │                           │                           │─────────────────────────>│
     │                           │                           │<─────────────────────────│
     │                           │                           │  profile data            │
     │                           │                           │                          │
     │                           │  200 OK                   │                          │
     │                           │<──────────────────────────│                          │
     │                           │  { profile }              │                          │
     │                           │                           │                          │
     │  Display Profile          │                           │                          │
     │<──────────────────────────│                           │                          │
     │                           │                           │                          │
```

## Middleware Execution Order

```
Incoming Request
      │
      ▼
┌─────────────────────┐
│  1. Morgan Logger   │  → Logs: "GET /api/profile"
└──────────┬──────────┘
           ▼
┌─────────────────────┐
│  2. express.json()  │  → Parses JSON body
└──────────┬──────────┘
           ▼
┌─────────────────────┐
│  3. CORS            │  → Adds CORS headers
└──────────┬──────────┘
           ▼
┌─────────────────────┐
│  4. Session         │  → Loads session data
└──────────┬──────────┘
           ▼
┌─────────────────────┐
│  5. Custom Logger   │  → Custom logging
└──────────┬──────────┘
           ▼
┌─────────────────────┐
│  6. Route Handler   │  → Matches route
└──────────┬──────────┘
           ▼
┌─────────────────────┐
│  7. Auth Middleware │  → Checks authentication (if protected)
└──────────┬──────────┘
           ▼
┌─────────────────────┐
│  8. Route Logic     │  → Executes route handler
└──────────┬──────────┘
           ▼
┌─────────────────────┐
│  9. Send Response   │  → res.json({ ... })
└──────────┬──────────┘
           ▼
      Response
```

## Session Management

```
┌──────────────────────────────────────────────────────────┐
│                    SESSION LIFECYCLE                      │
└──────────────────────────────────────────────────────────┘

1. User Logs In
   ┌─────────────────────────────────────────┐
   │  POST /api/auth/login                   │
   │  → Validate credentials                 │
   │  → req.session.userId = user.id         │
   │  → Session created in memory            │
   │  → Cookie sent to browser               │
   │     Set-Cookie: connect.sid=xxxxx       │
   └─────────────────────────────────────────┘

2. Subsequent Requests
   ┌─────────────────────────────────────────┐
   │  GET /api/profile                       │
   │  Cookie: connect.sid=xxxxx              │
   │  → Session loaded from memory           │
   │  → req.session.userId available         │
   │  → User identified                      │
   └─────────────────────────────────────────┘

3. User Logs Out
   ┌─────────────────────────────────────────┐
   │  POST /api/auth/logout                  │
   │  → req.session.destroy()                │
   │  → Session removed from memory          │
   │  → Cookie cleared                       │
   │     Set-Cookie: connect.sid=; expires=  │
   └─────────────────────────────────────────┘
```

## Data Model

```
┌─────────────────────────────────────────────────────────┐
│                      USER MODEL                          │
├─────────────────────────────────────────────────────────┤
│  id          : number (auto-increment)                   │
│  email       : string (unique)                           │
│  password    : string (bcrypt hashed)                    │
│  createdAt   : ISO date string                           │
└─────────────────────────────────────────────────────────┘
                          │
                          │ 1:1 relationship
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│                    PROFILE MODEL                         │
├─────────────────────────────────────────────────────────┤
│  id          : number (auto-increment)                   │
│  userId      : number (foreign key)                      │
│  firstName   : string                                    │
│  lastName    : string                                    │
│  bio         : string                                    │
│  age         : number                                    │
│  location    : string                                    │
│  avatar      : string (URL)                              │
│  createdAt   : ISO date string                           │
│  updatedAt   : ISO date string                           │
└─────────────────────────────────────────────────────────┘
```

## Technology Stack

```
┌─────────────────────────────────────────────────────────┐
│                    FRONTEND STACK                        │
├─────────────────────────────────────────────────────────┤
│  React 18.2         → UI Library                         │
│  React Router 6     → Client-side Routing                │
│  Axios 1.6          → HTTP Client                        │
│  Vite 5.0           → Build Tool & Dev Server            │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    BACKEND STACK                         │
├─────────────────────────────────────────────────────────┤
│  Express.js 4.18    → Web Framework                      │
│  express-session    → Session Management                 │
│  bcrypt 5.1         → Password Hashing                   │
│  cors 2.8           → Cross-Origin Support               │
│  morgan 1.10        → HTTP Logger                        │
│  cookie-parser 1.4  → Cookie Parsing                     │
└─────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    DATA STORAGE                          │
├─────────────────────────────────────────────────────────┤
│  In-Memory Arrays   → Educational (resets on restart)    │
│  Session Store      → Memory (use Redis in production)   │
└─────────────────────────────────────────────────────────┘
```

---

**This architecture demonstrates production-ready patterns in an educational context!**

