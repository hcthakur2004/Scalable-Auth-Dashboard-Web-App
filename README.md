# Scalable Auth Dashboard Web App

A production-ready full-stack web application with JWT authentication, Role-Based Access Control (RBAC), comprehensive task management, and **dark/light mode theming**. Built for the Frontend Developer Intern assignment.

## 🎯 Assignment Requirements - ALL MET ✅

### Frontend (Primary Focus)
- ✅ Built with **React.js** + Vite
- ✅ Responsive design using **TailwindCSS**
- ✅ Modern glassmorphism UI with smooth animations
- ✅ **Dark/Light mode toggle** with theme persistence
- ✅ Client-side and server-side form validation
- ✅ Protected routes (login required for dashboard)
- ✅ JWT token management with auto-refresh

### Backend (Supportive)
- ✅ **Node.js/Express** REST API
- ✅ **JWT-based authentication** (access + refresh tokens)
- ✅ **Role-Based Access Control (RBAC)** - User & Admin roles
- ✅ **MongoDB** database with Mongoose ODM
- ✅ Password hashing with **bcrypt** (10 salt rounds)
- ✅ Input validation and sanitization
- ✅ **API Versioning** (`/api/v1/`)
- ✅ **Swagger Documentation** at `/api-docs`

### Dashboard Features
- ✅ User profile display and management
- ✅ Full CRUD operations on Tasks
- ✅ Search and filter (real-time)
- ✅ Task statistics dashboard
- ✅ Profile management with password change
- ✅ **Theme toggle** (Dark/Light mode)

### Security & Scalability
- ✅ Password hashing (bcrypt with 10 salt rounds)
- ✅ JWT authentication middleware
- ✅ Protected API routes with RBAC
- ✅ Comprehensive error handling
- ✅ Modular code structure (MVC pattern)
- ✅ Environment-based configuration

## 🎨 UI Features

### Dark/Light Mode
- **Automatic theme detection** from system preferences
- **Manual toggle** with sun/moon icon in navbar
- **Theme persistence** in localStorage
- **Smooth transitions** between themes
- **Optimized contrast** for both modes
- **All components** theme-aware

### Design System
- Modern glassmorphism with backdrop blur
- Smooth animations and micro-interactions
- Responsive design (mobile, tablet, desktop)
- Custom color palette with CSS variables
- Professional typography (Inter font)
- Accessible color combinations

## 📁 Project Structure

```
.
├── backend/                 # Express.js backend
│   ├── src/
│   │   ├── config/         # Database and Swagger config
│   │   ├── controllers/    # Auth, User, Admin, Task controllers
│   │   ├── middleware/     # Auth, RBAC, Validation, Error handling
│   │   ├── models/         # User and Task schemas
│   │   ├── routes/         # API routes
│   │   └── server.js       # Entry point
│   ├── .env.example
│   ├── package.json
│   └── README.md
│
├── frontend/               # React + Vite frontend
│   ├── src/
│   │   ├── components/    # Navbar, TaskStats, TaskList, TaskForm, ProtectedRoute
│   │   ├── context/       # AuthContext, ThemeContext
│   │   ├── pages/         # Login, Register, Dashboard, Profile
│   │   ├── services/      # API client (Axios)
│   │   ├── utils/         # Auth utilities
│   │   └── index.css      # Theme-aware styles with CSS variables
│   ├── package.json
│   └── README.md
│
├── postman/               # Postman collection
│   └── Auth-Dashboard-API.postman_collection.json
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v18+)
- MongoDB (local or Atlas)
- npm or yarn

### 1. Backend Setup

```bash
cd backend
npm install

# Create .env file
cp .env.example .env

# Update .env with your MongoDB URI
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/auth-dashboard
# JWT_SECRET=your-secret-key-min-32-chars
# JWT_REFRESH_SECRET=your-refresh-secret-min-32-chars

# Start backend
npm run dev
```

Backend runs on: **http://localhost:5000**
- API: `http://localhost:5000/api/v1`
- Swagger Docs: `http://localhost:5000/api-docs`

### 2. Frontend Setup

```bash
cd frontend
npm install

# Create .env.local file
cp .env.example .env.local

# Update with backend URL
# VITE_API_URL=http://localhost:5000/api/v1

# Start frontend
npm run dev
```

Frontend runs on: **http://localhost:3000**

### 3. MongoDB Setup

**Option A: Local MongoDB**
```bash
mongod --dbpath ./data
```

**Option B: MongoDB Atlas (Recommended)**
1. Sign up at https://www.mongodb.com/cloud/atlas
2. Create free cluster (M0)
3. Get connection string
4. Update `MONGODB_URI` in `backend/.env`

## 📚 API Documentation

### Interactive Docs
- **Swagger UI**: http://localhost:5000/api-docs
- **Postman Collection**: Import from `postman/` folder

### Key Endpoints

**Authentication**
- `POST /api/v1/auth/register` - Register user
- `POST /api/v1/auth/login` - Login user
- `GET /api/v1/auth/me` - Get current user
- `POST /api/v1/auth/logout` - Logout
- `POST /api/v1/auth/refresh` - Refresh token

**User Profile**
- `GET /api/v1/users/profile` - Get profile
- `PUT /api/v1/users/profile` - Update profile
- `PUT /api/v1/users/profile/password` - Change password

**Tasks (CRUD)**
- `GET /api/v1/tasks` - Get all tasks (with filters)
- `POST /api/v1/tasks` - Create task
- `GET /api/v1/tasks/:id` - Get single task
- `PUT /api/v1/tasks/:id` - Update task
- `DELETE /api/v1/tasks/:id` - Delete task
- `GET /api/v1/tasks/stats` - Get statistics

**Admin (RBAC)**
- `GET /api/v1/users` - Get all users (Admin only)
- `PUT /api/v1/users/:id/role` - Update user role (Admin only)
- `PUT /api/v1/users/:id/status` - Activate/Deactivate user (Admin only)
- `DELETE /api/v1/users/:id` - Delete user (Admin only)

## 🔐 Security Features

1. **Password Security**: bcrypt hashing with 10 salt rounds
2. **JWT Authentication**: Access tokens (15min) + Refresh tokens (7 days)
3. **RBAC**: User and Admin roles with different permissions
4. **Input Validation**: Server-side validation with express-validator
5. **Error Handling**: Centralized error handling, no sensitive data exposed
6. **CORS**: Configured for frontend URL
7. **XSS Protection**: Input sanitization
8. **Rate Limiting**: Ready for implementation

## 🌓 Theme System

### How It Works
The application uses CSS variables for theming, allowing seamless switching between dark and light modes:

**Light Mode:**
- Background: Pure white to light gray
- Text: Dark gray to black
- Accents: Sky blue (#0EA5E9)

**Dark Mode:**
- Background: Deep slate tones
- Text: Light gray to white
- Accents: Bright blue (#38BDF8)

### Features
- ✅ System preference detection
- ✅ Manual toggle with icon
- ✅ localStorage persistence
- ✅ Smooth 300ms transitions
- ✅ All components theme-aware
- ✅ Optimized contrast ratios

## 📈 Scalability for Production

### Current Architecture
- Modular MVC pattern
- Separation of concerns
- Environment-based configuration
- Database indexing implemented
- Theme system with CSS variables

### Production Scaling Strategies

**Backend:**
- Deploy on cloud platforms (AWS, Railway, Heroku)
- Use PM2 for clustering
- Implement Redis for caching
- MongoDB Atlas with auto-scaling
- Add rate limiting
- Load balancing with NGINX

**Frontend:**
- Deploy on Vercel/Netlify
- CDN for static assets
- Code splitting and lazy loading
- Service workers for offline support
- Image optimization

**Infrastructure:**
- Docker containerization
- Kubernetes orchestration
- Monitoring (Sentry, DataDog)
- Log aggregation (ELK stack)
- CI/CD pipeline

## 🎨 UI/UX Features

- ✅ Modern glassmorphism design
- ✅ Dark/Light mode with smooth transitions
- ✅ Smooth animations and micro-interactions
- ✅ Responsive (mobile, tablet, desktop)
- ✅ Loading states and error handling
- ✅ Form validation with real-time feedback
- ✅ Custom scrollbars and gradients
- ✅ Accessible color combinations
- ✅ Professional typography

## 📦 Deliverables

✅ **GitHub Repository**: Complete source code
✅ **Functional Authentication**: Register/Login/Logout with JWT
✅ **Dashboard with CRUD**: Full task management
✅ **Dark/Light Mode**: Complete theme system
✅ **Postman Collection**: Ready-to-import API collection
✅ **Swagger Documentation**: Interactive API docs
✅ **Scalability Notes**: Production deployment strategies
✅ **Documentation**: Comprehensive READMEs

## 🛠️ Tech Stack

**Frontend:** React 18, Vite, TailwindCSS, React Router v6, Axios, Context API

**Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT, bcrypt, express-validator, Swagger UI

## 📝 Environment Variables

**Backend (.env)**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/auth-dashboard
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_REFRESH_SECRET=your-super-secret-refresh-key-min-32-chars
JWT_EXPIRE=15m
JWT_REFRESH_EXPIRE=7d
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend (.env.local)**
```env
VITE_API_URL=http://localhost:5000/api/v1
```

## 🐛 Troubleshooting

**MongoDB Connection Failed**
- Ensure MongoDB is running: `mongod --dbpath ./data`
- Or use MongoDB Atlas connection string

**CORS Errors**
- Check `FRONTEND_URL` in backend `.env`
- Verify it matches your frontend URL

**Port Already in Use**
```bash
npx kill-port 5000  # Backend
npx kill-port 3000  # Frontend
```

**Theme Not Switching**
- Clear browser cache and localStorage
- Refresh the page
- Check browser console for errors

## 🎯 Features Showcase

### Authentication Flow
1. **Register** → Create account with validation
2. **Login** → Get JWT tokens (access + refresh)
3. **Auto-refresh** → Tokens refresh automatically
4. **Logout** → Clear all auth data

### Task Management
1. **Create** → Add tasks with details
2. **Read** → View with filters and search
3. **Update** → Edit task information
4. **Delete** → Remove tasks with confirmation
5. **Statistics** → View task counts by status

### Theme System
1. **Auto-detect** → Uses system preference
2. **Toggle** → Click sun/moon icon
3. **Persist** → Saves to localStorage
4. **Smooth** → 300ms transitions

## 📄 License

MIT License - Free to use for learning and portfolio purposes.

## 👨‍💻 Author

Built for **Frontend Developer Intern** assignment demonstrating:
- Modern React development with hooks
- RESTful API design and integration
- Authentication & Authorization (JWT + RBAC)
- Database modeling with MongoDB
- Security best practices
- Theme system implementation
- Production-ready code quality
- Comprehensive documentation

---

**Note**: This project is designed to be cloned and run by evaluators. All code is production-ready and follows industry best practices.

For detailed documentation, see:
- `backend/README.md` - Backend API documentation
- `frontend/README.md` - Frontend architecture guide
- `postman/` - API collection for testing

## 🚀 Quick Commands

```bash
# Backend
cd backend && npm install && npm run dev

# Frontend (new terminal)
cd frontend && npm install && npm run dev

# MongoDB (if local)
mongod --dbpath ./data
```

**Access the application**: http://localhost:3000

**Toggle theme**: Click the sun/moon icon in the navbar! 🌙☀️
