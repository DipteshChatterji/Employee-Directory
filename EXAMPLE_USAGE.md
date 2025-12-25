# Example Usage Guide

This guide shows you exactly how to use the Employee Management System with real examples.

## 🚀 Quick Start Example

### Step 1: Start the Application

```bash
# Install dependencies (first time only)
npm run install-all

# Start both servers
npm run dev
```

This starts:
- **Backend**: http://localhost:4000
- **Frontend**: http://localhost:3000
- **GraphQL Playground**: http://localhost:4000/graphql

---

## 📝 Example 1: Complete Login Flow

### 1.1 Login via GraphQL

Open GraphQL Playground at `http://localhost:4000/graphql` and run:

```graphql
mutation {
  login(username: "admin", password: "admin123") {
    token
    user {
      id
      username
      role
      email
    }
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "login": {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "user": {
        "id": "1",
        "username": "admin",
        "role": "ADMIN",
        "email": "admin@example.com"
      }
    }
  }
}
```

**Copy the token** - you'll need it for authenticated queries.

### 1.2 Use Token in Headers

In GraphQL Playground, go to the "HTTP HEADERS" tab at the bottom and add:

```json
{
  "authorization": "Bearer YOUR_TOKEN_HERE"
}
```

Replace `YOUR_TOKEN_HERE` with the token from step 1.1.

---

## 📊 Example 2: Query Employees

### 2.1 Get Single Employee (with Variables)

**Query:**
```graphql
query GetEmployee($employeeId: ID!) {
  employee(id: $employeeId) {
    id
    name
    age
    class
    department
    position
    email
    subjects
    attendance
    createdAt
  }
}
```

**Variables Tab** (click "Variables" at the bottom):
```json
{
  "employeeId": "1"
}
```

**Expected Response:**
```json
{
  "data": {
    "employee": {
      "id": "1",
      "name": "John Doe",
      "age": 28,
      "class": "Engineering",
      "department": "Engineering",
      "position": "Senior Developer",
      "email": "john.doe@example.com",
      "subjects": ["Mathematics", "Physics", "Computer Science"],
      "attendance": 95.5,
      "createdAt": "2024-01-15T10:30:00.000Z"
    }
  }
}
```

### 2.2 Get Paginated Employees with Filters

**Query:**
```graphql
query GetEmployees(
  $page: Int!
  $limit: Int!
  $filter: EmployeeFilter
  $sort: SortInput
) {
  employeesPaginated(
    page: $page
    limit: $limit
    filter: $filter
    sort: $sort
  ) {
    employees {
      id
      name
      age
      class
      department
      position
      attendance
    }
    totalCount
    totalPages
    currentPage
    hasNextPage
    hasPreviousPage
  }
}
```

**Variables:**
```json
{
  "page": 1,
  "limit": 10,
  "filter": {
    "department": "Engineering",
    "minAge": 25,
    "maxAge": 35
  },
  "sort": {
    "field": "NAME",
    "order": "ASC"
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "employeesPaginated": {
      "employees": [
        {
          "id": "1",
          "name": "John Doe",
          "age": 28,
          "class": "Engineering",
          "department": "Engineering",
          "position": "Senior Developer",
          "attendance": 95.5
        },
        {
          "id": "3",
          "name": "Michael Johnson",
          "age": 25,
          "class": "Engineering",
          "department": "Engineering",
          "position": "Junior Developer",
          "attendance": 92.0
        }
      ],
      "totalCount": 2,
      "totalPages": 1,
      "currentPage": 1,
      "hasNextPage": false,
      "hasPreviousPage": false
    }
  }
}
```

---

## ✏️ Example 3: Mutations (Admin Only)

### 3.1 Add New Employee

**Mutation:**
```graphql
mutation AddEmployee($input: EmployeeInput!) {
  addEmployee(input: $input) {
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
}
```

**Variables:**
```json
{
  "input": {
    "name": "Sarah Connor",
    "age": 29,
    "class": "Engineering",
    "subjects": ["Machine Learning", "AI", "Data Science"],
    "attendance": 96.5,
    "email": "sarah.connor@example.com",
    "department": "Engineering",
    "position": "AI Engineer"
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "addEmployee": {
      "id": "51",
      "name": "Sarah Connor",
      "age": 29,
      "class": "Engineering",
      "department": "Engineering",
      "position": "AI Engineer",
      "email": "sarah.connor@example.com",
      "subjects": ["Machine Learning", "AI", "Data Science"],
      "attendance": 96.5
    }
  }
}
```

### 3.2 Update Employee

**Mutation:**
```graphql
mutation UpdateEmployee($id: ID!, $input: EmployeeUpdateInput!) {
  updateEmployee(id: $id, input: $input) {
    id
    name
    attendance
    updatedAt
  }
}
```

**Variables:**
```json
{
  "id": "1",
  "input": {
    "attendance": 98.0,
    "position": "Lead Developer"
  }
}
```

**Expected Response:**
```json
{
  "data": {
    "updateEmployee": {
      "id": "1",
      "name": "John Doe",
      "attendance": 98.0,
      "updatedAt": "2024-01-20T15:45:00.000Z"
    }
  }
}
```

### 3.3 Delete Employee

**Mutation:**
```graphql
mutation DeleteEmployee($id: ID!) {
  deleteEmployee(id: $id)
}
```

**Variables:**
```json
{
  "id": "51"
}
```

**Expected Response:**
```json
{
  "data": {
    "deleteEmployee": true
  }
}
```

---

## 🎨 Example 4: Using the Frontend

### 4.1 Login Flow

1. Open `http://localhost:3000` in your browser
2. You'll see the login page
3. Enter:
   - Username: `admin`
   - Password: `admin123`
4. Click "Sign In"
5. You'll be redirected to the dashboard

### 4.2 View Employees in Grid

1. After login, you'll see the grid view by default
2. The table shows 10 columns:
   - ID, Name, Age, Class, Department, Position, Email, Subjects, Attendance, Actions
3. Click any row to see employee details

### 4.3 Switch to Tile View

1. Click the "Tile" button in the horizontal menu (top right)
2. Employees now display as cards
3. Each card shows:
   - Avatar with initial
   - Name and position
   - Key information (age, department, class, attendance)
   - Subjects preview
4. Click the "⋮" menu on any card (admin only) to see:
   - Edit
   - Flag
   - Delete

### 4.4 View Employee Details

1. Click any employee (grid row or tile)
2. See the detailed view with:
   - Large avatar
   - Full information
   - Circular attendance chart
   - All subjects as cards
   - Timeline of creation/updates
3. Click "← Back to View" to return

### 4.5 Use Filters

1. Click "Filters" button in horizontal menu
2. Filter panel opens
3. Select:
   - Department: "Engineering"
   - Min Age: 25
   - Max Age: 35
4. Click "Apply Filters"
5. Grid/Tile view updates to show filtered results

### 4.6 Sort Employees

1. Hover over "Sort" button in horizontal menu
2. Dropdown appears
3. Click "Name" to sort by name
4. Click again to reverse order
5. Try sorting by Age, Attendance, or Class

---

## 🔍 Example 5: Common GraphQL Queries

### Get All Employees (Simple)

```graphql
query {
  employeesPaginated(page: 1, limit: 10) {
    employees {
      id
      name
      department
    }
    totalCount
  }
}
```

### Filter by Department Only

```graphql
query {
  employeesPaginated(
    page: 1
    limit: 10
    filter: { department: "Marketing" }
  ) {
    employees {
      id
      name
      department
      position
    }
  }
}
```

### Sort by Attendance (Highest First)

```graphql
query {
  employeesPaginated(
    page: 1
    limit: 10
    sort: { field: ATTENDANCE, order: DESC }
  ) {
    employees {
      id
      name
      attendance
    }
  }
}
```

### Get Employees with High Attendance

```graphql
query {
  employeesPaginated(
    page: 1
    limit: 10
    filter: { minAttendance: 90.0 }
    sort: { field: ATTENDANCE, order: DESC }
  ) {
    employees {
      id
      name
      attendance
      department
    }
  }
}
```

---

## 🛠️ Troubleshooting Examples

### Error: "Authentication required"

**Problem:** You're trying to query without a token.

**Solution:**
1. First, login to get a token
2. Add the token to HTTP Headers:
   ```json
   {
     "authorization": "Bearer YOUR_TOKEN"
   }
   ```

### Error: "Access denied. ADMIN role required"

**Problem:** You're logged in as "employee" but trying to use admin features.

**Solution:**
1. Logout
2. Login as "admin" (password: "admin123")
3. Try the mutation again

### Error: "Variable was not provided"

**Problem:** Your query uses variables but you didn't provide them.

**Solution:**
1. Click the "Variables" tab at the bottom of GraphQL Playground
2. Add your variables in JSON format:
   ```json
   {
     "employeeId": "1"
   }
   ```

---

## 📱 Complete Frontend Example Flow

1. **Start Application**
   ```bash
   npm run dev
   ```

2. **Open Browser**
   - Go to http://localhost:3000

3. **Login**
   - Username: `admin`
   - Password: `admin123`

4. **Explore Grid View**
   - See 10 columns of data
   - Click any row

5. **Switch to Tile View**
   - Click "Tile" button in top menu
   - See card-based layout
   - Click "⋮" menu on a card (admin actions)

6. **View Details**
   - Click any employee card
   - See full details
   - Click "Back" to return

7. **Use Filters**
   - Click "Filters" button
   - Select department: "Engineering"
   - Click "Apply Filters"

8. **Sort Data**
   - Hover over "Sort"
   - Click "Attendance"
   - See sorted results

9. **Navigate Pages**
   - Use "Previous" and "Next" buttons
   - See page numbers

---

## 🎯 Quick Reference

### Login Credentials
- **Admin**: `admin` / `admin123` (full access)
- **Employee**: `employee` / `employee123` (view only)

### GraphQL Endpoints
- **Local**: http://localhost:4000/graphql
- **Playground**: http://localhost:4000/graphql (interactive)

### Frontend URL
- **Local**: http://localhost:3000

### Key Features
- ✅ Grid view (10 columns)
- ✅ Tile view (cards)
- ✅ Detail view (expanded)
- ✅ Filters (department, class, age)
- ✅ Sorting (name, age, attendance, class)
- ✅ Pagination
- ✅ Admin actions (add, update, delete)

---

This should give you a complete understanding of how the system works! 🚀

