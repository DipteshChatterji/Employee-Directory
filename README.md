# Employee Management System

A beautiful, full-stack employee management application built with React, GraphQL, and Node.js. This project demonstrates modern web development practices with a focus on scalability, performance, and exceptional user experience.

## 🚀 Features

### Frontend
- **Hamburger Menu**: Responsive sidebar navigation with one-level sub-menus
- **Horizontal Menu**: Top navigation bar with view toggles, filters, and sorting
- **Grid View**: Beautiful 10-column data table showing employee information
- **Tile View**: Card-based layout with essential employee details
- **Detail View**: Expanded view with complete employee information
- **Modern UI/UX**: Beautiful gradient designs, smooth animations, and responsive layout
- **Role-based Access**: Different features for Admin and Employee roles

### Backend
- **GraphQL API**: Type-safe API with Apollo Server
- **Authentication & Authorization**: JWT-based auth with role-based access control
- **Pagination**: Efficient data pagination for large datasets
- **Filtering & Sorting**: Advanced filtering and sorting capabilities
- **Performance Optimizations**: DataLoader for batch loading, caching strategies
- **Scalable Architecture**: Ready for production deployment

## 🛠️ Tech Stack

### Frontend
- React 18
- Apollo Client (GraphQL)
- React Router
- CSS3 (Custom properties, animations)
- Modern ES6+ JavaScript

### Backend
- Node.js
- Express
- Apollo Server (GraphQL)
- JWT Authentication
- bcryptjs (Password hashing)
- DataLoader (Performance optimization)

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Assignment
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

   Or install separately:
   ```bash
   # Install root dependencies
   npm install
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=4000
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=development
   ```

4. **Start the development servers**
   
   From the root directory:
   ```bash
   npm run dev
   ```
   
   This will start both backend (port 4000) and frontend (port 3000) servers.
   
   Or start them separately:
   ```bash
   # Terminal 1 - Backend
   npm run server
   
   # Terminal 2 - Frontend
   npm run client
   ```

## 🔐 Authentication

### Demo Credentials

**Admin Account:**
- Username: `admin`
- Password: `admin123`
- Role: ADMIN (Full access to all features including add, update, delete)

**Employee Account:**
- Username: `employee`
- Password: `employee123`
- Role: EMPLOYEE (View-only access)

## 📖 API Documentation

### GraphQL Endpoint
- **URL**: `http://localhost:4000/graphql`
- **Playground**: Available at the same URL when running in development mode

### Key Queries

#### Get Paginated Employees
```graphql
query {
  employeesPaginated(
    page: 1
    limit: 10
    filter: {
      department: "Engineering"
      minAge: 25
    }
    sort: {
      field: NAME
      order: ASC
    }
  ) {
    employees {
      id
      name
      age
      class
      department
      position
      email
      subjects
      attendance
    }
    totalCount
    totalPages
    currentPage
  }
}
```

#### Get Single Employee
```graphql
query {
  employee(id: "1") {
    id
    name
    age
    class
    subjects
    attendance
    email
    department
    position
  }
}
```

### Key Mutations

#### Add Employee (Admin only)
```graphql
mutation {
  addEmployee(input: {
    name: "John Doe"
    age: 28
    class: "Engineering"
    subjects: ["Math", "Physics"]
    attendance: 95.5
    email: "john@example.com"
    department: "Engineering"
    position: "Developer"
  }) {
    id
    name
  }
}
```

#### Update Employee (Admin only)
```graphql
mutation {
  updateEmployee(
    id: "1"
    input: {
      name: "John Updated"
      attendance: 98.0
    }
  ) {
    id
    name
    attendance
  }
}
```

#### Login
```graphql
mutation {
  login(username: "admin", password: "admin123") {
    token
    user {
      id
      username
      role
    }
  }
}
```

## 🎨 Features Overview

### Grid View
- Displays employees in a comprehensive 10-column table
- Shows: ID, Name, Age, Class, Department, Position, Email, Subjects, Attendance, Actions
- Interactive rows with hover effects
- Visual attendance indicators
- Click any row to view details

### Tile View
- Card-based layout showing essential information
- Compact design for quick scanning
- Action menu (Edit, Flag, Delete) for admin users
- Beautiful gradient avatars
- Subject tags and attendance bars

### Detail View
- Complete employee information
- Beautiful circular attendance visualization
- Timeline of creation and updates
- Subject cards
- Easy navigation back to list view

### Menu System
- **Hamburger Menu**: Sidebar with collapsible sub-menus
- **Horizontal Menu**: Top bar with view toggles, filters, and sorting
- Responsive design for mobile and desktop

## 🚀 Deployment

### Backend Deployment (Heroku/Railway/Render)

1. Create a new app on your platform
2. Set environment variables:
   - `PORT` (usually auto-set)
   - `JWT_SECRET` (generate a strong secret)
   - `NODE_ENV=production`
3. Deploy from the `backend` directory

### Frontend Deployment (Vercel/Netlify)

1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Set environment variable:
   - `REACT_APP_GRAPHQL_URL` = Your backend GraphQL endpoint
3. Deploy the `build` folder

### Docker Deployment (Optional)

Create a `docker-compose.yml` for easy deployment:
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "4000:4000"
    environment:
      - JWT_SECRET=your-secret
      - NODE_ENV=production
  
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    environment:
      - REACT_APP_GRAPHQL_URL=http://localhost:4000/graphql
```

## 🧪 Testing

The application includes:
- Error handling for network requests
- Loading states for better UX
- Form validation
- Authentication error handling

## 📝 Project Structure

```
Assignment/
├── backend/
│   ├── graphql/
│   │   ├── schema.js          # GraphQL schema definitions
│   │   └── resolvers.js        # GraphQL resolvers
│   ├── middleware/
│   │   └── auth.js             # Authentication middleware
│   ├── data/
│   │   └── employees.js        # Employee data (mock database)
│   ├── server.js               # Express + Apollo Server setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Login.js
│   │   │   ├── Dashboard.js
│   │   │   ├── HamburgerMenu.js
│   │   │   ├── HorizontalMenu.js
│   │   │   ├── EmployeeGridView.js
│   │   │   ├── EmployeeTileView.js
│   │   │   └── EmployeeDetailView.js
│   │   ├── apollo/
│   │   │   └── client.js       # Apollo Client configuration
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## 🎯 Performance Optimizations

1. **DataLoader**: Batch loading to prevent N+1 queries
2. **Apollo Client Caching**: Intelligent caching of GraphQL queries
3. **Lazy Loading**: Components loaded on demand
4. **Optimized Queries**: Efficient pagination and filtering
5. **CSS Optimizations**: Hardware-accelerated animations

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Secure token storage in localStorage
- Protected GraphQL endpoints

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1920px+)
- Laptop (1024px - 1920px)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🤝 Contributing

This is a demonstration project. For production use:
- Replace in-memory data with a real database (PostgreSQL, MongoDB, etc.)
- Implement proper password hashing initialization
- Add comprehensive error logging
- Implement rate limiting
- Add comprehensive testing suite
- Set up CI/CD pipeline

## 📄 License

MIT License - feel free to use this project for learning and demonstration purposes.

## 👨‍💻 Developer Notes

- The application uses mock data stored in memory
- In production, replace with a real database
- Authentication tokens expire after 24 hours
- All mutations require ADMIN role except login
- Employee role has read-only access

---

**Built using React, GraphQL, and Node.js**

