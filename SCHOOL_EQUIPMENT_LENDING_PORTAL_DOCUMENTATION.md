# SCHOOL EQUIPMENT LENDING PORTAL - COMPREHENSIVE TECHNICAL DOCUMENTATION

## 📋 TABLE OF CONTENTS
1. [Project Overview](#project-overview)
2. [System Architecture](#system-architecture)
3. [Technology Stack](#technology-stack)
4. [Backend API Documentation](#backend-api-documentation)
5. [Frontend Architecture](#frontend-architecture)
6. [Authentication & Security](#authentication--security)
7. [Database Schema](#database-schema)
8. [User Roles & Permissions](#user-roles--permissions)
9. [Features Implementation](#features-implementation)
10. [API Endpoints Reference](#api-endpoints-reference)
11. [Code Structure](#code-structure)
12. [Setup & Installation](#setup--installation)
13. [Demo Credentials](#demo-credentials)
14. [Testing Guidelines](#testing-guidelines)

---

## 🎯 PROJECT OVERVIEW

### **Title:** School Equipment Lending Portal
### **Purpose:** 
A full-stack web application designed to manage and track the borrowing and returning of school equipment like sports kits, lab equipment, cameras, musical instruments, and project materials.

### **Problem Solved:**
- Eliminates manual record-keeping for equipment loans
- Prevents scheduling conflicts and double bookings
- Provides centralized tracking system
- Automates approval workflows
- Generates usage analytics

### **Core Functionality:**
- **Equipment Management:** Add, edit, delete, and track equipment inventory
- **Request Management:** Students request equipment, staff approve/reject
- **User Management:** Role-based access control (Admin, Staff, Student)
- **Analytics Dashboard:** Usage statistics, overdue tracking, equipment availability
- **Authentication:** Secure JWT-based login system

---

## 🏗️ SYSTEM ARCHITECTURE

### **Architecture Pattern:** 
Full-Stack Web Application with RESTful API

### **Components:**
```
┌─────────────────┐    HTTP/API Calls    ┌─────────────────┐
│                 │ ────────────────────► │                 │
│  REACT FRONTEND │                       │  NODE.JS BACKEND│
│  (Port 3000)    │ ◄──────────────────── │  (Port 5000)    │
│                 │    JSON Responses     │                 │
└─────────────────┘                       └─────────────────┘
         │                                         │
         │                                         │
         ▼                                         ▼
┌─────────────────┐                       ┌─────────────────┐
│ LOCAL STORAGE   │                       │ IN-MEMORY DATA  │
│ (JWT Tokens)    │                       │ (JSON Files)    │
└─────────────────┘                       └─────────────────┘
```

---

## 💻 TECHNOLOGY STACK

### **Frontend Technologies:**
- **React 18.2.0** - UI Framework with Hooks
- **React Router v6** - Client-side routing
- **Bootstrap 5.3.0** - CSS Framework & Styling
- **Axios** - HTTP Client for API calls
- **Context API** - State management

### **Backend Technologies:**
- **Node.js 14+** - JavaScript runtime
- **Express.js 4.18.2** - Web framework
- **JWT (jsonwebtoken)** - Authentication tokens
- **bcryptjs** - Password hashing
- **cors** - Cross-origin resource sharing
- **dotenv** - Environment variables

### **Development Tools:**
- **npm** - Package manager
- **Webpack** - Module bundler (via Create React App)
- **ESLint** - Code linting
- **Prettier** - Code formatting

---

## 🔧 BACKEND API DOCUMENTATION

### **Server Configuration:**
- **Host:** localhost
- **Port:** 5000
- **Base URL:** http://localhost:5000
- **Content-Type:** application/json

### **Middleware Stack:**
1. **CORS** - Enables cross-origin requests
2. **Express.json()** - Parses JSON request bodies
3. **JWT Authentication** - Protects routes with token verification
4. **Error Handling** - Global error catching

### **Data Storage:**
Currently using **in-memory JSON data structures** for:
- Users array with predefined accounts
- Equipment inventory
- Loan requests
- Analytics data

### **JWT Implementation:**
```javascript
// Token Generation
const token = jwt.sign(
  { 
    id: user.id, 
    username: user.username, 
    role: user.role 
  },
  JWT_SECRET,
  { expiresIn: '24h' }
);

// Token Verification Middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) return res.sendStatus(401);
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};
```

---

## ⚛️ FRONTEND ARCHITECTURE

### **Component Hierarchy:**
```
App.js
├── AuthContext (Global State)
├── Navbar (Navigation)
├── Routes
    ├── Public Routes
    │   ├── Login
    │   └── Register
    └── Protected Routes
        ├── Dashboard
        ├── Equipment
        ├── Requests
        ├── Profile
        └── AdminPanel (Admin only)
```

### **State Management:**
Uses **React Context API** with AuthContext providing:
- User authentication state
- Token management
- Role-based access control
- Automatic logout on token expiry

### **Routing Implementation:**
```javascript
// Protected Route Component
const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { user, isAuthenticated, isAdmin } = useAuth();
  
  if (!isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  
  if (requireAdmin && !isAdmin()) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};
```

### **API Service Layer:**
- **Centralized API calls** in `services/api.js`
- **Axios interceptors** for automatic token attachment
- **Error handling** with automatic logout on 401
- **Request/Response transformation**

---

## 🔐 AUTHENTICATION & SECURITY

### **Authentication Flow:**
1. **User Login** → Credentials sent to `/api/auth/login`
2. **Server Validation** → Checks username/password against user database
3. **JWT Generation** → Creates signed token with user info
4. **Client Storage** → Token stored in localStorage
5. **Automatic Attachment** → Token sent with all API requests
6. **Route Protection** → Middleware validates token on protected endpoints

### **Security Features:**
- **Password Hashing:** bcryptjs with salt rounds
- **JWT Tokens:** Signed with secret key, 24-hour expiration
- **Role-based Access:** Admin, Staff, Student permissions
- **Protected Routes:** Client and server-side validation
- **CORS Configuration:** Allows specific origins only
- **Input Validation:** Server-side validation for all inputs

### **Token Workflow:**
```javascript
// Login Process
POST /api/auth/login
Body: { username: "admin", password: "password" }
Response: { token: "eyJhbGciOiJIUzI1NiIs...", user: {...} }

// Authenticated Request
GET /api/equipment
Headers: { Authorization: "Bearer eyJhbGciOiJIUzI1NiIs..." }
```

---

## 🗄️ DATABASE SCHEMA

### **User Schema:**
```javascript
User {
  id: Number (Primary Key),
  username: String (Unique),
  password: String (Hashed),
  name: String,
  email: String,
  role: Enum ['admin', 'staff', 'student'],
  createdAt: Date
}
```

### **Equipment Schema:**
```javascript
Equipment {
  id: Number (Primary Key),
  name: String,
  category: Enum ['Laptop', 'Projector', 'Camera', 'Audio', 'Science', 'Sports'],
  description: String,
  location: String,
  status: Enum ['available', 'borrowed', 'maintenance'],
  condition: String,
  createdAt: Date,
  updatedAt: Date
}
```

### **Request Schema:**
```javascript
Request {
  id: Number (Primary Key),
  userId: Number (Foreign Key),
  equipmentId: Number (Foreign Key),
  requestDate: Date,
  requiredDate: Date,
  returnDate: Date,
  dueDate: Date,
  status: Enum ['pending', 'approved', 'rejected', 'returned'],
  purpose: String,
  approvedBy: Number (Foreign Key),
  approvedDate: Date,
  notes: String
}
```

---

## 👥 USER ROLES & PERMISSIONS

### **Role Hierarchy:**
```
ADMIN (Highest Authority)
├── Equipment Management (Full CRUD)
├── User Management (View All)
├── Request Management (Approve/Reject/View All)
├── Analytics Dashboard (Full Access)
└── System Configuration

STAFF (Moderate Authority)
├── Equipment View (Read-Only)
├── Request Management (Approve/Reject for their category)
├── Student Request Monitoring
└── Basic Analytics

STUDENT (Limited Access)
├── Equipment Browsing (Available items only)
├── Request Submission
├── Personal Request History
└── Profile Management
```

### **Permission Matrix:**
| Feature | Admin | Staff | Student |
|---------|-------|-------|---------|
| View Equipment | ✅ | ✅ | ✅ |
| Add Equipment | ✅ | ❌ | ❌ |
| Edit Equipment | ✅ | ❌ | ❌ |
| Delete Equipment | ✅ | ❌ | ❌ |
| View All Requests | ✅ | ✅ | ❌ |
| Approve Requests | ✅ | ✅ | ❌ |
| Submit Requests | ✅ | ✅ | ✅ |
| View Analytics | ✅ | ✅ | ❌ |
| User Management | ✅ | ❌ | ❌ |

---

## ⭐ FEATURES IMPLEMENTATION

### **1. User Authentication & Registration**
```javascript
// Registration Process
- Password validation (minimum 6 characters)
- Username uniqueness check
- Email format validation
- Role assignment (default: student)
- Automatic password hashing

// Login Process  
- Credential validation
- JWT token generation
- User session management
- Remember me functionality
```

### **2. Equipment Management**
```javascript
// Equipment CRUD Operations
- Create: Admin adds new equipment with details
- Read: All users can view available equipment
- Update: Admin can modify equipment information
- Delete: Admin can remove equipment (with confirmation)

// Search & Filter
- Category-based filtering
- Status-based filtering (available, borrowed, maintenance)
- Text search in name/description
- Real-time availability checking
```

### **3. Request Management System**
```javascript
// Request Lifecycle
1. CREATION: Student submits equipment request
2. VALIDATION: System checks availability and conflicts
3. PENDING: Request awaits staff/admin approval
4. APPROVED: Equipment allocated to student
5. BORROWED: Equipment marked as borrowed
6. RETURNED: Equipment marked as returned and available

// Conflict Prevention
- Double booking prevention
- Availability checking before approval
- Due date validation
- Automatic status updates
```

### **4. Analytics & Reporting**
```javascript
// Dashboard Metrics
- Total equipment count
- Active loans count
- Overdue items count
- User statistics
- Equipment utilization rates
- Monthly/weekly trends

// Overdue Management
- Automatic overdue detection
- Days overdue calculation
- Notification system ready
- Overdue item highlighting
```

---

## 📡 API ENDPOINTS REFERENCE

### **Authentication Endpoints**
```
POST /api/auth/login
Body: { username: string, password: string }
Response: { token: string, user: object }

POST /api/auth/register
Body: { username: string, password: string, name: string, email: string, role: string }
Response: { message: string, user: object }
```

### **Equipment Endpoints**
```
GET /api/equipment
Query: ?category=string&status=string&search=string
Response: [{ id, name, category, status, location, ... }]

GET /api/equipment/:id
Response: { id, name, category, description, status, ... }

POST /api/equipment (Admin Only)
Body: { name: string, category: string, description: string, location: string }
Response: { message: string, equipment: object }

PUT /api/equipment/:id (Admin Only)
Body: { name: string, category: string, description: string, status: string }
Response: { message: string, equipment: object }

DELETE /api/equipment/:id (Admin Only)
Response: { message: string }
```

### **Request Endpoints**
```
GET /api/requests
Response: [{ id, userId, equipmentId, status, requestDate, ... }]

POST /api/requests
Body: { equipmentId: number, requiredDate: date, purpose: string }
Response: { message: string, request: object }

PUT /api/requests/:id/approve (Staff/Admin Only)
Response: { message: string, request: object }

PUT /api/requests/:id/reject (Staff/Admin Only)
Body: { reason: string }
Response: { message: string, request: object }

PUT /api/requests/:id/return (Staff/Admin Only)
Body: { condition: string, notes: string }
Response: { message: string, request: object }
```

### **Analytics Endpoints**
```
GET /api/analytics/dashboard
Response: { totalEquipment, activeLoans, overdueCount, userStats, ... }

GET /api/overdue
Response: [{ requestId, equipmentName, userName, daysOverdue, ... }]
```

### **User Management Endpoints**
```
GET /api/users (Admin Only)
Response: [{ id, username, name, email, role, createdAt }]

GET /api/users/:id (Admin Only)
Response: { id, username, name, email, role, createdAt }
```

### **Health Check**
```
GET /api/health
Response: { status: "OK", message: "School Equipment Lending Portal API is running" }
```

---

## 📂 CODE STRUCTURE

### **Backend Structure:**
```
backend/
├── package.json          # Dependencies and scripts
├── server.js            # Main server file with all routes
└── package-lock.json    # Dependency lock file

Key Components in server.js:
├── Middleware Setup
├── Data Structures (users, equipment, requests)
├── Authentication Routes (/api/auth/*)
├── Equipment Routes (/api/equipment/*)
├── Request Routes (/api/requests/*)
├── Analytics Routes (/api/analytics/*)
└── Server Startup
```

### **Frontend Structure:**
```
frontend/
├── public/
│   └── index.html       # Main HTML template
├── src/
│   ├── components/      # Reusable components
│   │   ├── LoadingSpinner.js
│   │   └── Navbar.js
│   ├── context/         # Global state management
│   │   └── AuthContext.js
│   ├── pages/           # Main application pages
│   │   ├── AdminPanel.js
│   │   ├── Dashboard.js
│   │   ├── Equipment.js
│   │   ├── Login.js
│   │   ├── Profile.js
│   │   ├── Register.js
│   │   └── Requests.js
│   ├── services/        # API service layer
│   │   └── api.js
│   ├── App.js          # Main app component with routing
│   ├── index.js        # React entry point
│   └── index.css       # Global styles
├── package.json        # Dependencies and scripts
└── package-lock.json   # Dependency lock file
```

---

## 🚀 SETUP & INSTALLATION

### **Prerequisites:**
- Node.js 18+ installed
- npm package manager
- Modern web browser
- PowerShell execution policy set (Windows)

### **Installation Steps:**

#### **1. Clone/Download Project:**
```bash
# Navigate to project directory
cd "School-Equipment-Portal"
```

#### **2. Backend Setup:**
```bash
# Install backend dependencies
cd backend
npm install

# Start backend server
npm start
# Server runs on http://localhost:5000
```

#### **3. Frontend Setup:**
```bash
# Open new terminal
cd frontend
npm install

# Start frontend development server
npm start
# Application opens on http://localhost:3000
```

#### **4. Access Application:**
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Health Check:** http://localhost:5000/api/health

### **Troubleshooting:**
- **PowerShell Issues:** Run `Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser`
- **Port Conflicts:** Kill processes using ports 3000/5000
- **Dependency Issues:** Delete node_modules and reinstall

---

## 🔑 DEMO CREDENTIALS

### **Admin Account:**
```
Username: admin
Password: password
Capabilities: Full system access, equipment management, user oversight
```

### **Staff Account:**
```
Username: teacher1
Password: password
Capabilities: Request approval, equipment viewing, limited admin functions
```

### **Student Accounts:**
```
Username: student1
Password: password

Username: student2  
Password: password
Capabilities: Equipment browsing, request submission, profile management
```

---

## 🧪 TESTING GUIDELINES

### **Manual Testing Checklist:**

#### **Authentication Testing:**
- [ ] Login with valid credentials
- [ ] Login with invalid credentials
- [ ] Register new user account
- [ ] Logout functionality
- [ ] Token expiration handling
- [ ] Protected route access

#### **Equipment Management Testing:**
- [ ] View equipment catalog
- [ ] Search equipment by name
- [ ] Filter by category
- [ ] Filter by status
- [ ] Add new equipment (Admin)
- [ ] Edit equipment details (Admin)
- [ ] Delete equipment (Admin)

#### **Request Management Testing:**
- [ ] Submit equipment request (Student)
- [ ] View request history
- [ ] Approve request (Staff/Admin)
- [ ] Reject request (Staff/Admin)
- [ ] Mark equipment as returned
- [ ] Check conflict prevention
- [ ] Validate due date calculations

#### **Dashboard & Analytics Testing:**
- [ ] View dashboard statistics
- [ ] Check overdue item detection
- [ ] Verify user role restrictions
- [ ] Test responsive design
- [ ] Check navigation functionality

#### **API Testing:**
```bash
# Test Health Endpoint
curl http://localhost:5000/api/health

# Test Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password"}'

# Test Protected Endpoint
curl -X GET http://localhost:5000/api/equipment \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔒 SECURITY CONSIDERATIONS

### **Current Security Measures:**
- JWT tokens with expiration
- Password hashing with bcrypt
- Role-based access control
- CORS protection
- Input validation
- Protected API endpoints

### **Recommended Enhancements:**
- Rate limiting for API calls
- Password strength requirements
- Account lockout after failed attempts
- HTTPS in production
