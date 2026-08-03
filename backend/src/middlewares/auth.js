const jwt = require('jsonwebtoken');
const pool = require('../lib/db');
const { errorResponse } = require('../lib/response');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_key_concerthub_2026_change_in_production';

/**
 * Extracts and verifies JWT bearer token from request headers.
 * Returns authenticated user database record.
 */
async function authenticateRequest(request) {
  try {
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return { user: null, error: errorResponse('Authorization header missing or invalid format', 401) };
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    // Fetch user from DB to verify active status & role
    const [users] = await pool.query(
      'SELECT id, name, email, phone, role, created_at FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      return { user: null, error: errorResponse('User account not found', 401) };
    }

    return { user: users[0], error: null };
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return { user: null, error: errorResponse('Token has expired. Please login again.', 401) };
    }
    return { user: null, error: errorResponse('Invalid token provided', 401) };
  }
}

/**
 * Higher-order role guard checker
 */
function authorizeRoles(user, allowedRoles = []) {
  if (!allowedRoles.includes(user.role)) {
    return errorResponse(`Access denied. Role '${user.role}' is not authorized to access this resource.`, 403);
  }
  return null;
}

module.exports = {
  authenticateRequest,
  authorizeRoles,
  JWT_SECRET,
};
