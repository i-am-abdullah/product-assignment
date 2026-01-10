# Assessment Backend API

A robust backend API built with TypeScript, Express, Prisma, and PostgreSQL featuring authentication, role-based access control (RBAC), and product management.

## 🚀 Features

- **Authentication System**
  - User registration and login
  - JWT-based authentication (access + refresh tokens)
  - Secure password hashing with bcrypt
  - Token refresh mechanism
  - User profile management

- **Role-Based Access Control (RBAC)**
  - Admin and User roles
  - Middleware-based permission control
  - Protected routes based on user roles

- **Product Management**
  - Create products (Admin only)
  - Get products with pagination
  - Get product by ID
  - Update products (Admin only)
  - Delete products (Admin only)

- **Clean Architecture**
  - MVC pattern
  - Service layer for business logic
  - Reusable utility functions
  - Type-safe with TypeScript
  - Input validation with express-validator

- **Global Error Handling**
  - Centralized error management
  - Custom error classes with HTTP status codes
  - Async handler wrapper (no try-catch needed in controllers)
  - Consistent error responses
  - Automatic error propagation

## 📁 Project Structure

```
assessment-be/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── config/
│   │   └── database.ts        # Database configuration
│   ├── controllers/
│   │   ├── auth.controller.ts # Auth controller
│   │   └── product.controller.ts # Product controller
│   ├── middleware/
│   │   ├── auth.middleware.ts # Authentication middleware
│   │   ├── rbac.middleware.ts # Role-based access control
│   │   ├── validator.middleware.ts # Validation middleware
│   │   └── errorHandler.middleware.ts # Error handling
│   ├── routes/
│   │   ├── auth.routes.ts     # Auth routes
│   │   ├── product.routes.ts  # Product routes
│   │   └── index.ts           # Main router
│   ├── services/
│   │   ├── auth.service.ts    # Auth business logic
│   │   └── product.service.ts # Product business logic
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   ├── utils/
│   │   ├── asyncHandler.ts    # Async error handler wrapper
│   │   ├── dateFormatter.ts   # Date utilities
│   │   ├── errors.ts          # Custom error classes
│   │   ├── jwt.ts             # JWT utilities
│   │   ├── password.ts        # Password utilities
│   │   ├── pagination.ts      # Pagination utilities
│   │   └── response.ts        # Response utilities
│   ├── validators/
│   │   ├── auth.validator.ts  # Auth validation rules
│   │   └── product.validator.ts # Product validation rules
│   ├── app.ts                 # Express app configuration
│   └── server.ts              # Server entry point
├── .env.example               # Environment variables example
├── .eslintrc.json             # ESLint configuration
├── .gitignore
├── .prettierrc                # Prettier configuration
├── API_COLLECTION.md          # API endpoint examples
├── ERROR_HANDLING_GUIDE.md    # Error handling documentation
├── nodemon.json               # Nodemon configuration
├── package.json
├── PROJECT_SUMMARY.md         # Project overview
├── SETUP_GUIDE.md             # Quick setup guide
├── tsconfig.json
└── README.md
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database (remote or local)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd assessment-be
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your configuration:
   ```env
   PORT=3000
   NODE_ENV=development
   DATABASE_URL="postgresql://username:password@hostname:5432/database_name?schema=public"
   JWT_ACCESS_SECRET=your-secret-access-key
   JWT_REFRESH_SECRET=your-secret-refresh-key
   JWT_ACCESS_EXPIRY=15m
   JWT_REFRESH_EXPIRY=7d
   CORS_ORIGIN=http://localhost:3001
   ```

4. **Generate Prisma Client**
   ```bash
   npm run prisma:generate
   ```

5. **Run database migrations**
   ```bash
   npm run prisma:migrate
   ```

6. **Start the development server**
   ```bash
   npm run dev
   ```

## 📚 API Endpoints

### Authentication

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "USER" // Optional: "USER" or "ADMIN"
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

#### Refresh Token
```http
POST /api/auth/refresh
Content-Type: application/json

{
  "refreshToken": "your-refresh-token"
}
```

#### Logout
```http
POST /api/auth/logout
Authorization: Bearer your-access-token
```

#### Get Profile
```http
GET /api/auth/profile
Authorization: Bearer your-access-token
```

### Products

#### Create Product (Admin Only)
```http
POST /api/products
Authorization: Bearer your-admin-access-token
Content-Type: application/json

{
  "title": "Product Title",
  "description": "Product description",
  "availability": true,
  "price": 99.99,
  "isAdminProduct": false,
  "productImageUrl": "https://example.com/image.jpg"
}
```

#### Get All Products (with pagination)
```http
GET /api/products?page=1&limit=10
```

#### Get Product by ID
```http
GET /api/products/:id
```

#### Update Product (Admin Only)
```http
PUT /api/products/:id
Authorization: Bearer your-admin-access-token
Content-Type: application/json

{
  "title": "Updated Title",
  "price": 149.99
}
```

#### Delete Product (Admin Only)
```http
DELETE /api/products/:id
Authorization: Bearer your-admin-access-token
```

## 🗄️ Database Schema

### User Model
- `id` (UUID, Primary Key)
- `email` (String, Unique)
- `password` (String, Hashed)
- `name` (String)
- `role` (Enum: USER, ADMIN)
- `refreshToken` (String, Nullable)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

### Product Model
- `id` (UUID, Primary Key)
- `title` (String)
- `description` (Text)
- `availability` (Boolean)
- `price` (Float)
- `isAdminProduct` (Boolean)
- `productImageUrl` (String, Nullable)
- `createdBy` (String, Foreign Key to User)
- `createdAt` (DateTime)
- `updatedAt` (DateTime)

## 🔐 Authentication Flow

1. **Registration**: User registers with email, password, and name
2. **Login**: User logs in and receives access token and refresh token
3. **Access**: User includes access token in Authorization header for protected routes
4. **Refresh**: When access token expires, use refresh token to get new access token
5. **Logout**: Invalidate refresh token in database

## 🛡️ RBAC Implementation

The RBAC system uses middleware to control access:

- `authenticate`: Verifies JWT token and attaches user to request
- `requireAdmin`: Ensures user has ADMIN role
- `requireUser`: Ensures user is authenticated (any role)
- `requireRole(...roles)`: Custom role check for specific roles

## 🧰 Utility Functions

- **Date Formatter**: ISO and readable date formatting
- **JWT**: Token generation and verification
- **Password**: Hashing and comparison
- **Pagination**: Parse query params and create paginated responses
- **Response**: Standardized API responses

## 📝 Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Build TypeScript to JavaScript
npm start            # Start production server
npm run prisma:generate  # Generate Prisma Client
npm run prisma:migrate   # Run database migrations
npm run prisma:studio    # Open Prisma Studio (database GUI)
```

## 🔒 Security Features

- Helmet for security headers
- CORS configuration
- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Role-based access control
- Refresh token rotation

## 🚦 Error Handling

All errors are handled consistently with:
- Proper HTTP status codes
- Clear error messages
- Error logging
- Graceful shutdown

## 📦 Dependencies

### Production
- `express`: Web framework
- `@prisma/client`: Database ORM
- `bcryptjs`: Password hashing
- `jsonwebtoken`: JWT authentication
- `dotenv`: Environment variables
- `cors`: CORS middleware
- `helmet`: Security headers
- `express-validator`: Input validation
- `morgan`: HTTP request logger

### Development
- `typescript`: TypeScript compiler
- `ts-node`: TypeScript execution
- `nodemon`: Development server
- `prisma`: Prisma CLI
- Type definitions for all packages

## 📄 License

ISC

## 👨‍💻 Author

Your Name

