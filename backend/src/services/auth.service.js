const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../lib/db');
const { JWT_SECRET } = require('../middlewares/auth');

/**
 * Register a new user account (Customer or Admin)
 */
async function registerUser({ name, email, password, phone, role = 'CUSTOMER' }) {
  // 1. Check if email is already registered
  const [existingUsers] = await pool.query('SELECT id FROM users WHERE email = ?', [email.toLowerCase().trim()]);
  if (existingUsers.length > 0) {
    throw new Error('EMAIL_EXISTS');
  }

  // 2. Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // 3. Insert into MySQL users table
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, phone, role) VALUES (?, ?, ?, ?, ?)',
    [name.trim(), email.toLowerCase().trim(), hashedPassword, phone ? phone.trim() : null, role]
  );

  const newUserId = result.insertId;

  // 4. Generate JWT Token
  const token = jwt.sign(
    { userId: newUserId, role: role },
    JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );

  // 5. Fetch created user data (without password)
  const [newUsers] = await pool.query(
    'SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?',
    [newUserId]
  );

  return {
    user: newUsers[0],
    token,
  };
}

/**
 * Authenticate user with Email & Password
 */
async function loginUser({ email, password }) {
  // 1. Find user by email
  const [users] = await pool.query('SELECT * FROM users WHERE email = ?', [email.toLowerCase().trim()]);
  if (users.length === 0) {
    throw new Error('INVALID_CREDENTIALS');
  }

  const user = users[0];

  // 2. Verify password match
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('INVALID_CREDENTIALS');
  }

  // 3. Generate JWT Token
  const token = jwt.sign(
    { userId: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1d' }
  );

  // 4. Return sanitized user
  const sanitizedUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
    created_at: user.created_at,
  };

  return {
    user: sanitizedUser,
    token,
  };
}

/**
 * Fetch Current User Profile by User ID
 */
async function getUserProfile(userId) {
  const [users] = await pool.query(
    'SELECT id, name, email, phone, role, created_at, updated_at FROM users WHERE id = ?',
    [userId]
  );

  if (users.length === 0) {
    throw new Error('USER_NOT_FOUND');
  }

  return users[0];
}

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
};
