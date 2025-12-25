const { gql } = require('apollo-server-express');

const typeDefs = gql`
  type Employee {
    id: ID!
    name: String!
    age: Int!
    class: String!
    subjects: [String!]!
    attendance: Float!
    email: String!
    department: String!
    position: String!
    createdAt: String!
    updatedAt: String!
  }

  type User {
    id: ID!
    username: String!
    role: Role!
    email: String!
  }

  enum Role {
    ADMIN
    EMPLOYEE
  }

  enum SortOrder {
    ASC
    DESC
  }

  enum SortField {
    NAME
    AGE
    CLASS
    ATTENDANCE
    CREATED_AT
  }

  input EmployeeInput {
    name: String!
    age: Int!
    class: String!
    subjects: [String!]!
    attendance: Float!
    email: String!
    department: String!
    position: String!
  }

  input EmployeeUpdateInput {
    name: String
    age: Int
    class: String
    subjects: [String!]
    attendance: Float
    email: String
    department: String
    position: String
  }

  input EmployeeFilter {
    class: String
    department: String
    minAge: Int
    maxAge: Int
    minAttendance: Float
    maxAttendance: Float
  }

  input PaginationInput {
    page: Int!
    limit: Int!
  }

  input SortInput {
    field: SortField!
    order: SortOrder!
  }

  type PaginatedEmployees {
    employees: [Employee!]!
    totalCount: Int!
    totalPages: Int!
    currentPage: Int!
    hasNextPage: Boolean!
    hasPreviousPage: Boolean!
  }

  type Query {
    # List all employees with optional filters (ADMIN only)
    employees(
      filter: EmployeeFilter
      pagination: PaginationInput
      sort: SortInput
    ): PaginatedEmployees!

    # Get single employee by ID
    employee(id: ID!): Employee

    # List employees with pagination (accessible to all authenticated users)
    employeesPaginated(
      page: Int!
      limit: Int!
      filter: EmployeeFilter
      sort: SortInput
    ): PaginatedEmployees!
  }

  type Mutation {
    # Add new employee (ADMIN only)
    addEmployee(input: EmployeeInput!): Employee!

    # Update employee (ADMIN only)
    updateEmployee(id: ID!, input: EmployeeUpdateInput!): Employee!

    # Delete employee (ADMIN only)
    deleteEmployee(id: ID!): Boolean!

    # Login mutation
    login(username: String!, password: String!): AuthPayload!
  }

  type AuthPayload {
    token: String!
    user: User!
  }
`;

module.exports = typeDefs;

