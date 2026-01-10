# Product Assignment Full-Stack Application

A comprehensive full-stack application built with TypeScript, Express, Prisma, PostgreSQL (backend), and Next.js with Tailwind CSS (frontend). It features authentication, role-based access control (RBAC), product management, and a responsive user interface.

## 📖 Tutorial

For a detailed walkthrough, refer to the [tutorial video](https://drive.google.com/file/d/1oMVrwYOq30nK8LaWp2AILWIdybHRPorL/view?usp=sharing).

---

## 🚀 Features

### Backend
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
  - Create, update, delete products (Admin only)
  - Get products with pagination
  - Get product by ID

- **Clean Architecture**
  - MVC pattern
  - Service layer for business logic
  - Centralized error handling

### Frontend
- **User Interface**
  - Built with Next.js for server-side rendering (SSR) and static site generation (SSG)
  - Styled with Tailwind CSS for modern, responsive design
  - User-friendly product listing and details pages
  - Admin dashboard for product management

- **Authentication**
  - Login and registration forms
  - Token-based session management

- **Product Management**
  - View products (all users)
  - Admin-only product creation

---

## 🛠️ Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

---

### Backend Setup

1. **Navigate to the backend directory**
   ```bash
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
   Update `.env` file

4. **Generate Prisma Client**
   ```bash
   npm run prisma:generate
   ```

5. **Run database migrations**
   ```bash
   npm run prisma:migrate
   ```

6. **Seed the database with an admin user**
   ```bash
   npm run seed:admin
   ```

7. **Start the development server**
   ```bash
   npm run dev
   ```

---

### Frontend Setup

1. **Navigate to the frontend directory**
   ```bash
   cd assessment-fe
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with the backend API URL:
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:3002
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Start the production server**
   ```bash
   npm start
   ```

---

## 📁 Project Structure

### Backend
```
assessment-be/
├── prisma/                     # Prisma schema and migrations
├── src/
│   ├── config/                 # Configuration files (env, database, constants)
│   ├── controllers/            # Controllers for handling requests
│   ├── middleware/             # Middleware for validation, authentication, etc.
│   ├── routes/                 # API route definitions
│   ├── services/               # Business logic services
│   ├── types/                  # TypeScript types
│   ├── utils/                  # Utility functions
│   ├── validators/             # Input validation rules
│   ├── app.ts                  # Express app configuration
│   └── server.ts               # Server entry point
├── .env.example                # Environment variables example
├── package.json                # Backend dependencies and scripts
└── README.md                   # Backend-specific documentation
```

### Frontend
```
assessment-fe/
├── pages/                      # Next.js pages
├── components/                 # Reusable React components
├── styles/                     # Tailwind CSS configuration
├── public/                     # Static assets
├── .env.example                # Environment variables example
├── package.json                # Frontend dependencies and scripts
└── README.md                   # Frontend-specific documentation
```

---

## 📄 Scripts

### Backend
- `npm run dev`: Start development server with hot reload
- `npm run build`: Build TypeScript to JavaScript
- `npm start`: Start production server
- `npm run prisma:generate`: Generate Prisma Client
- `npm run prisma:migrate`: Run database migrations
- `npm run prisma:studio`: Open Prisma Studio (database GUI)
- `npm run seed:admin`: Seed the database with an admin user

### Frontend
- `npm run dev`: Start the development server
- `npm run build`: Build the Next.js app for production
- `npm start`: Start the production server

---

## 📦 Dependencies

### Backend
- `express`, `@prisma/client`, `bcryptjs`, `jsonwebtoken`, `dotenv`, `cors`, `helmet`, `express-validator`

### Frontend
- `next`, `react`, `react-dom`, `axios`, `tailwindcss`, `postcss`, `autoprefixer`

---

## 📖 License

ISC
