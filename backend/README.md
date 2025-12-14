# Backend API - Scalable Auth Dashboard

A production-ready RESTful API built with Node.js, Express, and MongoDB featuring JWT authentication, Role-Based Access Control (RBAC), and comprehensive CRUD operations.

## 🎯 Features

### Core Functionality
- ✅ **JWT Authentication** with access and refresh tokens
- ✅ **Role-Based Access Control (RBAC)** - User and Admin roles
- ✅ **Password Security** - bcrypt hashing with salt rounds
- ✅ **Input Validation** - Server-side validation with express-validator
- ✅ **Error Handling** - Centralized error handling middleware
- ✅ **API Versioning** - `/api/v1/` prefix for all endpoints
- ✅ **Swagger Documentation** - Interactive API docs at `/api-docs`
- ✅ **Postman Collection** - Ready-to-import collection

### Security Features
- Password hashing with bcrypt (10 salt rounds)
- JWT token-based authentication
- Protected routes with authentication middleware
- Role-based authorization (user/admin)
- Input sanitization and validation
- CORS configuration
- Environment variable management

## 📁 Project Structure

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js       # MongoDB connection
│   │   └── swagger.js        # Swagger configuration
│   ├── controllers/
│   │   ├── authController.js # Authentication logic
│   │   ├── userController.js # User profile management
│   │   ├── adminController.js# Admin user management
│   │   └── taskController.js # Task CRUD operations
│   ├── middleware/
│   │   ├── auth.js          # JWT verification
│   │   ├── rbac.js          # Role-based access control
│   │   ├── validate.js      # Input validation
│   │   └── errorHandler.js  # Error handling
│   ├── models/
│   │   ├── User.js          # User schema
│   │   └── Task.js          # Task schema
│   ├── routes/
│   │   ├── authRoutes.js    # Auth endpoints
│   │   ├── userRoutes.js    # User endpoints
│   │   └── taskRoutes.js    # Task endpoints
│   └── server.js            # App entry point
├── .env.example             # Environment variables template
├── .gitignore
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** v18 or higher
- **MongoDB** (local or Atlas)
- **npm** or **yarn**

### Installation

1. **Navigate to backend directory**:
   ```bash
   cd backend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```

4. **Configure `.env` file**:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/auth-dashboard
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production-min-32-chars
   JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-this-in-production-min-32-chars
   JWT_EXPIRE=15m
   JWT_REFRESH_EXPIRE=7d
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   ```

5. **Start the server**:
   ```bash
   # Development mode with auto-reload
   npm run dev

   # Production mode
   npm start
   ```

6. **Access the API**:
   - API Base URL: `http://localhost:5000/api/v1`
   - Swagger Docs: `http://localhost:5000/api-docs`
   - Health Check: `http://localhost:5000/health`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Register User
```http
POST /api/v1/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123"
}
```

**Response (201)**:
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "name": "John Doe",
      "email": "john@example.com",
      "role": "user",
      "createdAt": "..."
    },
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login
```http
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Get Current User
```http
GET /api/v1/auth/me
Authorization: Bearer <token>
```

#### Logout
```http
POST /api/v1/auth/logout
Authorization: Bearer <token>
```

### User Profile Endpoints

#### Get Profile
```http
GET /api/v1/users/profile
Authorization: Bearer <token>
```

#### Update Profile
```http
PUT /api/v1/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "John Updated",
  "email": "john.updated@example.com"
}
```

#### Change Password
```http
PUT /api/v1/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "currentPassword": "Password123",
  "newPassword": "NewPassword123"
}
```

### Task Endpoints (CRUD)

#### Get All Tasks
```http
GET /api/v1/tasks?page=1&limit=10&search=keyword&status=pending&priority=high
Authorization: Bearer <token>
```

**Query Parameters**:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search in title/description
- `status` - Filter by status (pending, in-progress, completed, cancelled)
- `priority` - Filter by priority (low, medium, high, urgent)
- `sortBy` - Sort field (default: createdAt)
- `order` - Sort order (asc, desc)

#### Create Task
```http
POST /api/v1/tasks
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Complete assignment",
  "description": "Build the auth dashboard",
  "status": "pending",
  "priority": "high",
  "dueDate": "2024-12-20T00:00:00.000Z",
  "tags": ["work", "urgent"]
}
```

#### Update Task
```http
PUT /api/v1/tasks/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Updated title",
  "status": "completed"
}
```

#### Delete Task
```http
DELETE /api/v1/tasks/:id
Authorization: Bearer <token>
```

#### Get Task Statistics
```http
GET /api/v1/tasks/stats
Authorization: Bearer <token>
```

### Admin Endpoints (RBAC)

#### Get All Users (Admin Only)
```http
GET /api/v1/users?page=1&limit=10&search=john&role=user&isActive=true
Authorization: Bearer <admin_token>
```

#### Update User Role (Admin Only)
```http
PUT /api/v1/users/:id/role
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "role": "admin"
}
```

#### Update User Status (Admin Only)
```http
PUT /api/v1/users/:id/status
Authorization: Bearer <admin_token>
Content-Type: application/json

{
  "isActive": false
}
```

#### Delete User (Admin Only)
```http
DELETE /api/v1/users/:id
Authorization: Bearer <admin_token>
```

#### Get User Statistics (Admin Only)
```http
GET /api/v1/users/stats
Authorization: Bearer <admin_token>
```

## 🔐 Security Practices

### 1. Password Security
- **Hashing**: bcrypt with 10 salt rounds
- **Validation**: Minimum 6 characters, must contain numbers
- **Storage**: Never stored in plain text
- **Comparison**: Secure bcrypt comparison

### 2. JWT Authentication
- **Access Tokens**: Short-lived (15 minutes)
- **Refresh Tokens**: Long-lived (7 days)
- **Signing**: Strong secret keys (min 32 characters)
- **Verification**: Middleware validates every protected request

### 3. Role-Based Access Control (RBAC)
- **Roles**: `user` and `admin`
- **User Permissions**: 
  - Own profile management
  - Own tasks CRUD
- **Admin Permissions**:
  - All user permissions
  - User management (view, update role, activate/deactivate, delete)
  - View all users and statistics

### 4. Input Validation
- **Server-side validation** using express-validator
- **Sanitization** of user inputs
- **Type checking** for all fields
- **Custom validators** for complex rules

### 5. Error Handling
- **Centralized error handler**
- **No sensitive data** in error messages
- **Proper HTTP status codes**
- **Development vs Production** error details

### 6. CORS Configuration
- **Whitelisted origins** (frontend URL)
- **Credentials support** for cookies
- **Configurable** via environment variables

## 📊 Database Design

### User Schema
```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, validated),
  password: String (required, hashed, min 6 chars),
  role: String (enum: ['user', 'admin'], default: 'user'),
  isActive: Boolean (default: true),
  avatar: String (optional),
  timestamps: true
}
```

### Task Schema
```javascript
{
  title: String (required, 3-100 chars),
  description: String (optional, max 500 chars),
  status: String (enum: ['pending', 'in-progress', 'completed', 'cancelled']),
  priority: String (enum: ['low', 'medium', 'high', 'urgent']),
  dueDate: Date (optional),
  user: ObjectId (ref: 'User', required),
  tags: [String],
  completedAt: Date (auto-set when status = 'completed'),
  timestamps: true
}
```

**Indexes**:
- `user + status` - Fast filtering by user and status
- `user + createdAt` - Fast sorting by creation date

## 🚀 How to Scale This in Production

### 1. **Infrastructure Scaling**

#### Horizontal Scaling
```javascript
// Use PM2 for clustering
pm2 start src/server.js -i max
```

#### Load Balancing
- Deploy behind NGINX or AWS ALB
- Distribute traffic across multiple instances
- Health check endpoint: `/health`

#### Database Scaling
- **MongoDB Atlas** with auto-scaling
- **Replica Sets** for high availability
- **Sharding** for large datasets
- **Read Replicas** for read-heavy workloads

### 2. **Caching Layer**

```javascript
// Add Redis for session management and caching
const redis = require('redis');
const client = redis.createClient();

// Cache frequently accessed data
app.get('/api/v1/users/:id', async (req, res) => {
  const cached = await client.get(`user:${req.params.id}`);
  if (cached) return res.json(JSON.parse(cached));
  
  const user = await User.findById(req.params.id);
  await client.setex(`user:${req.params.id}`, 3600, JSON.stringify(user));
  res.json(user);
});
```

### 3. **Security Enhancements**

- **Rate Limiting**: Prevent abuse
  ```javascript
  const rateLimit = require('express-rate-limit');
  app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));
  ```

- **Helmet.js**: Security headers
- **JWT Blacklisting**: Store revoked tokens in Redis
- **API Keys**: For service-to-service communication
- **WAF**: Web Application Firewall (AWS WAF, Cloudflare)

### 4. **Monitoring & Logging**

```javascript
// Winston for structured logging
const winston = require('winston');
const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

// Application monitoring
// - New Relic / DataDog for APM
// - Sentry for error tracking
// - ELK Stack for log aggregation
```

### 5. **Microservices Architecture**

```
Current Monolith → Future Microservices

┌─────────────────┐     ┌──────────────┐
│  Auth Service   │────▶│   Gateway    │
└─────────────────┘     │   (API GW)   │
┌─────────────────┐     │              │
│  User Service   │────▶│              │
└─────────────────┘     └──────────────┘
┌─────────────────┐            │
│  Task Service   │────────────┘
└─────────────────┘
```

### 6. **Containerization**

```dockerfile
# Dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["node", "src/server.js"]
```

```yaml
# docker-compose.yml
version: '3.8'
services:
  api:
    build: .
    ports:
      - "5000:5000"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/auth-dashboard
    depends_on:
      - mongo
      - redis
  mongo:
    image: mongo:6
    volumes:
      - mongo-data:/data/db
  redis:
    image: redis:7-alpine
```

### 7. **CI/CD Pipeline**

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Run tests
        run: npm test
      - name: Build Docker image
        run: docker build -t api:latest .
      - name: Deploy to AWS ECS
        run: aws ecs update-service --cluster prod --service api
```

### 8. **Performance Optimizations**

- **Database Indexing**: Already implemented on User and Task models
- **Query Optimization**: Use `.lean()` for read-only queries
- **Pagination**: Implemented with cursor-based pagination option
- **Compression**: Add gzip compression middleware
- **CDN**: Serve static assets via CloudFront/Cloudflare

### 9. **Async Processing**

```javascript
// Use message queues for heavy operations
const Queue = require('bull');
const emailQueue = new Queue('email', 'redis://localhost:6379');

// Producer
emailQueue.add({ to: user.email, template: 'welcome' });

// Consumer
emailQueue.process(async (job) => {
  await sendEmail(job.data);
});
```

### 10. **API Gateway Pattern**

- **Kong** or **AWS API Gateway**
- Centralized authentication
- Rate limiting
- Request/Response transformation
- Analytics and monitoring

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run with coverage
npm run test:coverage
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/auth-dashboard |
| `JWT_SECRET` | JWT signing secret | - |
| `JWT_REFRESH_SECRET` | Refresh token secret | - |
| `JWT_EXPIRE` | Access token expiry | 15m |
| `JWT_REFRESH_EXPIRE` | Refresh token expiry | 7d |
| `NODE_ENV` | Environment | development |
| `FRONTEND_URL` | Frontend URL for CORS | http://localhost:3000 |

## 🐛 Common Issues

### MongoDB Connection Failed
```bash
# Make sure MongoDB is running
mongod --dbpath /path/to/data

# Or use MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/dbname
```

### JWT Token Errors
- Ensure `JWT_SECRET` is at least 32 characters
- Check token expiry settings
- Verify Authorization header format: `Bearer <token>`

### CORS Errors
- Update `FRONTEND_URL` in `.env`
- Check CORS configuration in `server.js`

## 📄 License

MIT License - Free to use for learning and portfolio purposes.

## 👨‍💻 Author

Built as part of Frontend Developer Intern assignment demonstrating full-stack capabilities.
