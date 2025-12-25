# GraphQL Query Examples - Step by Step

## 🔧 Fixing the "Variable not provided" Error

If you're seeing this error in Apollo Studio:
```
Variable "$employeeId" of required type "ID!" was not provided.
```

Here's exactly how to fix it:

### Step 1: Write Your Query

In the GraphQL editor, write:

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
  }
}
```

### Step 2: Add Variables (THIS IS THE KEY STEP!)

1. **Click the "Variables" tab** at the bottom of the GraphQL Playground
2. **Add your variable** in JSON format:

```json
{
  "employeeId": "1"
}
```

### Step 3: Add Authorization Header

1. **Click the "HTTP HEADERS" tab** (next to Variables)
2. **Add your authorization token** (get it from login first):

```json
{
  "authorization": "Bearer YOUR_TOKEN_HERE"
}
```

### Step 4: Run the Query

Click the "Play" button (▶️) and you'll get:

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
      "attendance": 95.5
    }
  }
}
```

---

## 📋 Complete Working Examples

### Example 1: Login First (Required!)

**Query:**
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

**No variables needed** - just click Play!

**Response:**
```json
{
  "data": {
    "login": {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxIiwidXNlcm5hbWUiOiJhZG1pbiIsInJvbGUiOiJBRE1JTiIsImlhdCI6MTcwNTg0NzIwMCwiZXhwIjoxNzA1OTMzNjAwfQ.xyz123...",
      "user": {
        "id": "1",
        "username": "admin",
        "role": "ADMIN"
      }
    }
  }
}
```

**Copy that token!** You'll need it for all other queries.

---

### Example 2: Get Single Employee (With Variables)

**Query Tab:**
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

**Variables Tab:**
```json
{
  "employeeId": "1"
}
```

**HTTP HEADERS Tab:**
```json
{
  "authorization": "Bearer YOUR_TOKEN_FROM_LOGIN"
}
```

**Response:**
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

---

### Example 3: Get Paginated Employees (With Filters & Sort)

**Query Tab:**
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

**Variables Tab:**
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

**HTTP HEADERS Tab:**
```json
{
  "authorization": "Bearer YOUR_TOKEN_FROM_LOGIN"
}
```

**Response:**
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

### Example 4: Add Employee (Admin Only)

**Query Tab:**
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

**Variables Tab:**
```json
{
  "input": {
    "name": "Alice Smith",
    "age": 27,
    "class": "Engineering",
    "subjects": ["React", "Node.js", "GraphQL"],
    "attendance": 94.5,
    "email": "alice.smith@example.com",
    "department": "Engineering",
    "position": "Full Stack Developer"
  }
}
```

**HTTP HEADERS Tab:**
```json
{
  "authorization": "Bearer YOUR_ADMIN_TOKEN"
}
```

**Response:**
```json
{
  "data": {
    "addEmployee": {
      "id": "51",
      "name": "Alice Smith",
      "age": 27,
      "class": "Engineering",
      "department": "Engineering",
      "position": "Full Stack Developer",
      "email": "alice.smith@example.com",
      "subjects": ["React", "Node.js", "GraphQL"],
      "attendance": 94.5
    }
  }
}
```

---

### Example 5: Update Employee (Admin Only)

**Query Tab:**
```graphql
mutation UpdateEmployee($id: ID!, $input: EmployeeUpdateInput!) {
  updateEmployee(id: $id, input: $input) {
    id
    name
    attendance
    position
    updatedAt
  }
}
```

**Variables Tab:**
```json
{
  "id": "1",
  "input": {
    "attendance": 98.0,
    "position": "Lead Developer"
  }
}
```

**HTTP HEADERS Tab:**
```json
{
  "authorization": "Bearer YOUR_ADMIN_TOKEN"
}
```

---

## 🎯 Quick Reference: Variable Types

### ID Type
- Accepts: String or Integer
- Example: `"1"` or `1` both work
- Required: Use `ID!` (with `!`)

### String Type
- Example: `"Engineering"`

### Int Type
- Example: `25`

### Float Type
- Example: `95.5`

### Enum Types
- `SortField`: `NAME`, `AGE`, `CLASS`, `ATTENDANCE`, `CREATED_AT`
- `SortOrder`: `ASC`, `DESC`
- `Role`: `ADMIN`, `EMPLOYEE`

---

## 🖼️ Visual Guide: Apollo Studio Layout

```
┌─────────────────────────────────────────────────────────┐
│  [Query Editor]        │  [Response Panel]              │
│                        │                                │
│  query GetEmployee(    │  {                            │
│    $employeeId: ID!    │    "data": {                  │
│  ) {                   │      "employee": {            │
│    employee(id: ...    │        "id": "1",             │
│  }                     │        "name": "John"         │
│                        │      }                        │
│                        │    }                          │
│                        │  }                            │
│                        │                                │
├────────────────────────┴────────────────────────────────┤
│  [Variables Tab]  [Headers Tab]  [Other Tabs]          │
│  {                {                                    │
│    "employeeId":   "authorization":                    │
│      "1"            "Bearer TOKEN"                      │
│  }                }                                    │
└─────────────────────────────────────────────────────────┘
```

---

## ✅ Checklist for Every Query

- [ ] Query written in Query Editor
- [ ] Variables added in Variables Tab (if query uses variables)
- [ ] Authorization header added (for authenticated queries)
- [ ] Token copied from login mutation
- [ ] Click Play button
- [ ] Check Response panel for results

---

## 🚨 Common Mistakes

### ❌ Mistake 1: Forgetting Variables Tab
```graphql
query GetEmployee($employeeId: ID!) {
  employee(id: $employeeId) { ... }
}
```
**Problem:** Query defines `$employeeId` but Variables tab is empty
**Fix:** Add `{ "employeeId": "1" }` in Variables tab

### ❌ Mistake 2: Wrong Variable Type
```json
{
  "employeeId": 1  // This works (ID accepts int)
}
```
But if you use:
```json
{
  "employeeId": true  // ❌ Wrong type!
}
```

### ❌ Mistake 3: Missing Authorization
**Problem:** Query works but returns "Authentication required"
**Fix:** Add authorization header with token from login

### ❌ Mistake 4: Using Employee Role for Admin Mutations
**Problem:** "Access denied. ADMIN role required"
**Fix:** Login as `admin` instead of `employee`

---

## 🎓 Practice Exercise

Try these in order:

1. **Login** and get token
2. **Get employee with ID "1"** using variables
3. **Get all employees** (page 1, limit 5)
4. **Filter employees** by department "Engineering"
5. **Sort employees** by attendance (highest first)
6. **Add a new employee** (as admin)
7. **Update that employee's** attendance to 99.0
8. **Delete the employee** you just created

Each step builds on the previous one! 🚀

