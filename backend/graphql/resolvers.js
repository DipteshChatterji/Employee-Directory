const employees = require('../data/employees');
const { requireAuth } = require('../middleware/auth');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { users } = require('../middleware/auth');
const DataLoader = require('dataloader');

// DataLoader for batch loading employees (performance optimization)
const employeeLoader = new DataLoader(async (ids) => {
  return ids.map((id) => employees.find((emp) => emp.id === id) || null);
});

const resolvers = {
  Query: {
    employees: (parent, args, context) => {
      requireAuth(context.user, 'ADMIN');

      let filtered = [...employees];

      // Apply filters
      if (args.filter) {
        const { class: classFilter, department, minAge, maxAge, minAttendance, maxAttendance } = args.filter;

        if (classFilter) {
          filtered = filtered.filter((emp) => emp.class === classFilter);
        }
        if (department) {
          filtered = filtered.filter((emp) => emp.department === department);
        }
        if (minAge !== undefined) {
          filtered = filtered.filter((emp) => emp.age >= minAge);
        }
        if (maxAge !== undefined) {
          filtered = filtered.filter((emp) => emp.age <= maxAge);
        }
        if (minAttendance !== undefined) {
          filtered = filtered.filter((emp) => emp.attendance >= minAttendance);
        }
        if (maxAttendance !== undefined) {
          filtered = filtered.filter((emp) => emp.attendance <= maxAttendance);
        }
      }

      // Apply sorting
      if (args.sort) {
        const { field, order } = args.sort;
        filtered.sort((a, b) => {
          let aVal, bVal;

          switch (field) {
            case 'NAME':
              aVal = a.name.toLowerCase();
              bVal = b.name.toLowerCase();
              break;
            case 'AGE':
              aVal = a.age;
              bVal = b.age;
              break;
            case 'CLASS':
              aVal = a.class.toLowerCase();
              bVal = b.class.toLowerCase();
              break;
            case 'ATTENDANCE':
              aVal = a.attendance;
              bVal = b.attendance;
              break;
            case 'CREATED_AT':
              aVal = new Date(a.createdAt).getTime();
              bVal = new Date(b.createdAt).getTime();
              break;
            default:
              return 0;
          }

          if (aVal < bVal) return order === 'ASC' ? -1 : 1;
          if (aVal > bVal) return order === 'ASC' ? 1 : -1;
          return 0;
        });
      }

      // Apply pagination
      if (args.pagination) {
        const { page, limit } = args.pagination;
        const startIndex = (page - 1) * limit;
        const endIndex = startIndex + limit;
        const paginated = filtered.slice(startIndex, endIndex);

        return {
          employees: paginated,
          totalCount: filtered.length,
          totalPages: Math.ceil(filtered.length / limit),
          currentPage: page,
          hasNextPage: endIndex < filtered.length,
          hasPreviousPage: page > 1,
        };
      }

      return {
        employees: filtered,
        totalCount: filtered.length,
        totalPages: 1,
        currentPage: 1,
        hasNextPage: false,
        hasPreviousPage: false,
      };
    },

    employee: (parent, args, context) => {
      requireAuth(context.user); // Any authenticated user can view
      return employeeLoader.load(args.id);
    },

    employeesPaginated: (parent, args, context) => {
      requireAuth(context.user); // Any authenticated user can view

      let filtered = [...employees];

      // Apply filters
      if (args.filter) {
        const { class: classFilter, department, minAge, maxAge, minAttendance, maxAttendance } = args.filter;

        if (classFilter) {
          filtered = filtered.filter((emp) => emp.class === classFilter);
        }
        if (department) {
          filtered = filtered.filter((emp) => emp.department === department);
        }
        if (minAge !== undefined) {
          filtered = filtered.filter((emp) => emp.age >= minAge);
        }
        if (maxAge !== undefined) {
          filtered = filtered.filter((emp) => emp.age <= maxAge);
        }
        if (minAttendance !== undefined) {
          filtered = filtered.filter((emp) => emp.attendance >= minAttendance);
        }
        if (maxAttendance !== undefined) {
          filtered = filtered.filter((emp) => emp.attendance <= maxAttendance);
        }
      }

      // Apply sorting
      if (args.sort) {
        const { field, order } = args.sort;
        filtered.sort((a, b) => {
          let aVal, bVal;

          switch (field) {
            case 'NAME':
              aVal = a.name.toLowerCase();
              bVal = b.name.toLowerCase();
              break;
            case 'AGE':
              aVal = a.age;
              bVal = b.age;
              break;
            case 'CLASS':
              aVal = a.class.toLowerCase();
              bVal = b.class.toLowerCase();
              break;
            case 'ATTENDANCE':
              aVal = a.attendance;
              bVal = b.attendance;
              break;
            case 'CREATED_AT':
              aVal = new Date(a.createdAt).getTime();
              bVal = new Date(b.createdAt).getTime();
              break;
            default:
              return 0;
          }

          if (aVal < bVal) return order === 'ASC' ? -1 : 1;
          if (aVal > bVal) return order === 'ASC' ? 1 : -1;
          return 0;
        });
      }

      // Apply pagination
      const { page, limit } = args;
      const startIndex = (page - 1) * limit;
      const endIndex = startIndex + limit;
      const paginated = filtered.slice(startIndex, endIndex);

      return {
        employees: paginated,
        totalCount: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
        currentPage: page,
        hasNextPage: endIndex < filtered.length,
        hasPreviousPage: page > 1,
      };
    },
  },

  Mutation: {
    addEmployee: (parent, args, context) => {
      requireAuth(context.user, 'ADMIN');

      const newEmployee = {
        id: String(employees.length + 1),
        ...args.input,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      employees.push(newEmployee);
      return newEmployee;
    },

    updateEmployee: (parent, args, context) => {
      requireAuth(context.user, 'ADMIN');

      const index = employees.findIndex((emp) => emp.id === args.id);
      if (index === -1) {
        throw new Error('Employee not found');
      }

      employees[index] = {
        ...employees[index],
        ...args.input,
        updatedAt: new Date().toISOString(),
      };

      return employees[index];
    },

    deleteEmployee: (parent, args, context) => {
      requireAuth(context.user, 'ADMIN');

      const index = employees.findIndex((emp) => emp.id === args.id);
      if (index === -1) {
        throw new Error('Employee not found');
      }

      employees.splice(index, 1);
      return true;
    },

    login: async (parent, args) => {
      const { username, password } = args;
      const user = users.find((u) => u.username === username);

      if (!user) {
        throw new Error('Invalid credentials');
      }

      // In production, use bcrypt.compare
      const isValid = await bcrypt.compare(password, user.password);
      if (!isValid) {
        throw new Error('Invalid credentials');
      }

      const token = jwt.sign(
        { userId: user.id, username: user.username, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      return {
        token,
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
          email: user.email,
        },
      };
    },
  },
};

module.exports = resolvers;

