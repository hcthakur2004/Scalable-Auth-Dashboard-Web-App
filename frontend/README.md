# Frontend - Scalable Auth Dashboard

A modern, responsive React application built with Vite, TailwindCSS, and React Router featuring authentication flows, protected routes, and a beautiful task management dashboard.

## 🎯 Features

### Core Functionality
- ✅ **User Authentication** - Login and registration with JWT
- ✅ **Protected Routes** - Automatic redirection for unauthenticated users
- ✅ **Task Management** - Full CRUD operations on tasks
- ✅ **Search & Filter** - Real-time task filtering by status, priority, and keywords
- ✅ **Profile Management** - Update user information and password
- ✅ **Responsive Design** - Works seamlessly on mobile, tablet, and desktop

### UI/UX Features
- **Dark/Light Mode** - Toggle between themes with persistence
- Modern glassmorphism design
- Smooth animations and transitions
- Loading states and error handling
- Form validation (client-side)
- Toast notifications
- Beautiful gradient effects
- Custom scrollbars
- Theme-aware color system

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with theme toggle
│   │   ├── ProtectedRoute.jsx  # Route protection
│   │   ├── TaskList.jsx        # Task table display
│   │   ├── TaskForm.jsx        # Create/Edit task modal
│   │   └── TaskStats.jsx       # Statistics cards
│   ├── context/
│   │   ├── AuthContext.jsx     # Authentication state
│   │   └── ThemeContext.jsx    # Theme state management
│   ├── pages/
│   │   ├── Login.jsx           # Login page
│   │   ├── Register.jsx        # Registration page
│   │   ├── Dashboard.jsx       # Main dashboard
│   │   └── Profile.jsx         # User profile
│   ├── services/
│   │   └── api.js              # API client (axios)
│   ├── utils/
│   │   └── auth.js             # Auth utilities
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **npm** or **yarn**
- Backend API running on `http://localhost:5000`

### Installation

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```

4. **Configure `.env.local`**:
   ```env
   VITE_API_URL=http://localhost:5000/api/v1
   ```

5. **Start the development server**:
   ```bash
   npm run dev
   ```

6. **Access the application**:
   Open [http://localhost:3000](http://localhost:3000) in your browser

## 🎨 Design System

### Colors
- **Primary**: Blue gradient (#0ea5e9 to #0284c7)
- **Dark**: Slate shades for backgrounds
- **Status Colors**:
  - Success: Green (#10b981)
  - Warning: Yellow (#f59e0b)
  - Danger: Red (#ef4444)
  - Info: Blue (#3b82f6)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, gradient text effects
- **Body**: Regular weight, optimized for readability

### Components
- **Buttons**: Gradient backgrounds with hover effects
- **Inputs**: Theme-aware backgrounds with focus states
- **Cards**: Glassmorphism with backdrop blur
- **Badges**: Color-coded for status and priority
- **Tables**: Hover effects and clean borders

## 🌓 Theme System

### Overview
The application features a complete dark/light mode system with:
- **Automatic detection** of system preferences
- **Manual toggle** with sun/moon icon in navbar
- **Persistent storage** in localStorage
- **Smooth transitions** (300ms) between themes
- **CSS variables** for dynamic theming

### Color Schemes

#### Light Mode
- **Background**: Pure white to light gray (#FFFFFF, #F9FAFB, #F3F4F6)
- **Text**: Dark gray to black (#111827, #374151, #6B7280)
- **Accents**: Sky blue (#0EA5E9)
- **Cards**: Semi-transparent light with blur

#### Dark Mode
- **Background**: Deep slate tones (#0F172A, #1E293B, #334155)
- **Text**: Light gray to white (#F8FAFC, #E2E8F0, #94A3B8)
- **Accents**: Bright blue (#38BDF8)
- **Cards**: Semi-transparent dark with blur

### Implementation

#### ThemeContext
```jsx
// src/context/ThemeContext.jsx
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Check localStorage or system preference
    return localStorage.getItem('theme') || 
           (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  });

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === 'dark' }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

#### CSS Variables
```css
/* Light mode */
:root {
  --bg-primary: 255 255 255;
  --text-primary: 17 24 39;
  --accent-color: 14 165 233;
}

/* Dark mode */
.dark {
  --bg-primary: 15 23 42;
  --text-primary: 248 250 252;
  --accent-color: 56 189 248;
}
```

#### Usage in Components
```jsx
// Using theme-aware colors
<div style={{ color: 'rgb(var(--text-primary))' }}>
  Theme-aware text
</div>
```

### Theme Toggle Button
Located in the Navbar component:
- **Sun icon** (☀️) for light mode
- **Moon icon** (🌙) for dark mode
- Smooth icon transitions
- Accessible with keyboard navigation

## 🔐 Authentication Flow

### Login Process
1. User enters email and password
2. Client-side validation
3. API request to `/api/v1/auth/login`
4. Store JWT token and user data in localStorage
5. Redirect to dashboard

### Registration Process
1. User fills registration form
2. Client-side validation (password strength, email format)
3. API request to `/api/v1/auth/register`
4. Automatic login after successful registration
5. Redirect to dashboard

### Token Management
- **Access Token**: Stored in localStorage
- **Refresh Token**: Stored in localStorage
- **Auto-refresh**: Axios interceptor handles token refresh
- **Logout**: Clears all auth data and redirects to login

### Protected Routes
```jsx
<ProtectedRoute>
  <Dashboard />
</ProtectedRoute>
```

Routes automatically:
- Check authentication status
- Redirect to login if not authenticated
- Show loading state during auth check

## 📱 Pages Overview

### Login Page (`/login`)
- Email and password fields
- Client-side validation
- Error message display
- Link to registration
- Demo credentials display

### Register Page (`/register`)
- Name, email, password fields
- Password confirmation
- Password strength requirements
- Client-side validation
- Link to login

### Dashboard (`/dashboard`)
- Welcome message with user name
- Task statistics cards
- Search and filter controls
- Task list table
- Create/Edit task modal
- Delete confirmation

### Profile Page (`/profile`)
- Update name and email
- Change password
- View user role
- Success/Error notifications

## 🔧 API Integration

### API Client Setup
```javascript
// src/services/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Auto-attach JWT token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

### Available API Functions
```javascript
// Authentication
authAPI.register(data)
authAPI.login(data)
authAPI.logout()
authAPI.getMe()

// User Profile
userAPI.getProfile()
userAPI.updateProfile(data)

// Tasks
taskAPI.getTasks(params)
taskAPI.createTask(data)
taskAPI.updateTask(id, data)
taskAPI.deleteTask(id)
taskAPI.getTaskStats()
```

## 🎯 Form Validation

### Client-Side Validation Rules

#### Registration
- **Name**: Min 2 characters
- **Email**: Valid email format
- **Password**: Min 6 characters, must contain number
- **Confirm Password**: Must match password

#### Login
- **Email**: Required, valid format
- **Password**: Required

#### Task Creation
- **Title**: Min 3 characters, max 100
- **Description**: Max 500 characters (optional)
- **Status**: One of: pending, in-progress, completed, cancelled
- **Priority**: One of: low, medium, high, urgent

## 🚀 Build & Deployment

### Development Build
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deployment Options

#### Vercel (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

#### Netlify
```bash
# Build command
npm run build

# Publish directory
dist
```

#### Environment Variables
Set `VITE_API_URL` to your production API URL

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#your-color',
        600: '#your-darker-color',
      },
    },
  },
}
```

### Adding New Pages
1. Create page component in `src/pages/`
2. Add route in `src/App.jsx`
3. Add navigation link in `src/components/Navbar.jsx`

### Styling Components
Use Tailwind utility classes or custom CSS in `src/index.css`

## 🔍 Key Features Explained

### Automatic Token Refresh
```javascript
// Axios interceptor handles 401 errors
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Try to refresh token
      // If successful, retry original request
      // If failed, logout user
    }
  }
);
```

### Search & Filter
- **Real-time search**: Filters as you type
- **Status filter**: Dropdown selection
- **Priority filter**: Dropdown selection
- **Pagination**: Page and limit controls

### Task Statistics
- Total tasks count
- Count by status (pending, in-progress, completed)
- Count by priority (low, medium, high, urgent)
- Visual cards with icons

## 🐛 Common Issues

### API Connection Errors
- Ensure backend is running on correct port
- Check `VITE_API_URL` in `.env.local`
- Verify CORS settings in backend

### Authentication Issues
- Clear localStorage and try again
- Check token expiry settings
- Verify JWT secret matches backend

### Build Errors
- Delete `node_modules` and reinstall
- Clear Vite cache: `rm -rf node_modules/.vite`
- Check for missing dependencies

## 📚 Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router v6** - Client-side routing
- **Axios** - HTTP client
- **TailwindCSS** - Utility-first CSS framework
- **Context API** - State management

## 🎓 Learning Resources

- [React Documentation](https://react.dev/)
- [Vite Guide](https://vitejs.dev/guide/)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [React Router](https://reactrouter.com/)

## 📝 License

MIT License - Free to use for learning and portfolio purposes.

## 👨‍💻 Author

Built as part of Frontend Developer Intern assignment demonstrating modern React development practices.
