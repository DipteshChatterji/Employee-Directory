const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Mock users database (in production, use a real database)
// Passwords will be hashed on first server start if not already hashed
let users = [
  {
    id: '1',
    username: 'admin',
    password: null, // Will be hashed on initialization
    plainPassword: 'admin123', // For initialization only
    role: 'ADMIN',
    email: 'admin@example.com',
  },
  {
    id: '2',
    username: 'employee',
    password: null, // Will be hashed on initialization
    plainPassword: 'employee123', // For initialization only
    role: 'EMPLOYEE',
    email: 'employee@example.com',
  },
];

// Initialize password hashes on module load
(async () => {
  for (const user of users) {
    if (!user.password && user.plainPassword) {
      user.password = await bcrypt.hash(user.plainPassword, 10);
      delete user.plainPassword; // Remove plain password after hashing
    }
  }
})();

function authenticateUser(token) {
  if (!token) return null;

  try {
    const decoded = jwt.verify(token.replace('Bearer ', ''), process.env.JWT_SECRET);
    const user = users.find((u) => u.id === decoded.userId);
    return user ? { id: user.id, username: user.username, role: user.role, email: user.email } : null;
  } catch (error) {
    return null;
  }
}

function requireAuth(user, requiredRole = null) {
  if (!user) {
    throw new Error('Authentication required');
  }

  if (requiredRole && user.role !== requiredRole) {
    throw new Error(`Access denied. ${requiredRole} role required.`);
  }

  return true;
}

module.exports = {
  authenticateUser,
  requireAuth,
  users,
};

