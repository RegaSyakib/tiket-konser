const pool = require('../lib/db');

async function getAdminDashboardSummary() {
  // 1. Total Revenue from PAID orders
  const [revenueResult] = await pool.query(
    "SELECT COALESCE(SUM(total_amount), 0) AS total_revenue FROM orders WHERE status = 'PAID'"
  );

  // 2. Total Tickets Sold from PAID orders
  const [ticketsSoldResult] = await pool.query(
    `SELECT COALESCE(SUM(oi.quantity), 0) AS total_tickets_sold 
     FROM order_items oi 
     JOIN orders o ON oi.order_id = o.id 
     WHERE o.status = 'PAID'`
  );

  // 3. Pending Payment Verifications
  const [pendingResult] = await pool.query(
    "SELECT COUNT(*) AS pending_verifications FROM orders WHERE status = 'PENDING_VERIFICATION'"
  );

  // 4. Total Active Concerts
  const [concertsResult] = await pool.query(
    "SELECT COUNT(*) AS active_concerts FROM concerts WHERE status = 'PUBLISHED'"
  );

  // 5. Total Registered Users
  const [usersCountResult] = await pool.query(
    "SELECT COUNT(*) AS total_users FROM users WHERE role = 'CUSTOMER'"
  );

  // 6. Recent 5 Orders
  const [recentOrders] = await pool.query(
    `SELECT o.id, o.order_number, o.total_amount, o.status, o.created_at, u.name AS customer_name 
     FROM orders o 
     JOIN users u ON o.user_id = u.id 
     ORDER BY o.created_at DESC 
     LIMIT 5`
  );

  return {
    total_revenue: Number(revenueResult[0].total_revenue),
    total_tickets_sold: Number(ticketsSoldResult[0].total_tickets_sold),
    pending_verifications: Number(pendingResult[0].pending_verifications),
    active_concerts: Number(concertsResult[0].active_concerts),
    total_users: Number(usersCountResult[0].total_users),
    recent_orders: recentOrders,
  };
}

async function getSalesAnalytics() {
  // Sales trend by date
  const [dailySales] = await pool.query(
    `SELECT DATE(o.created_at) AS date, COUNT(o.id) AS total_orders, SUM(o.total_amount) AS revenue 
     FROM orders o 
     WHERE o.status = 'PAID' 
     GROUP BY DATE(o.created_at) 
     ORDER BY DATE(o.created_at) ASC`
  );

  // Ticket sales distribution by category type (SEATED vs FESTIVAL)
  const [categorySales] = await pool.query(
    `SELECT tc.type, SUM(oi.quantity) AS total_sold 
     FROM order_items oi 
     JOIN ticket_categories tc ON oi.ticket_category_id = tc.id 
     JOIN orders o ON oi.order_id = o.id 
     WHERE o.status = 'PAID' 
     GROUP BY tc.type`
  );

  return {
    daily_sales: dailySales,
    category_sales: categorySales,
  };
}

/**
 * Fetch all registered users with their order count & total spent amount
 */
async function getAdminUsersList() {
  const [users] = await pool.query(
    `SELECT 
      u.id, u.name, u.email, u.phone, u.role, u.created_at,
      COUNT(DISTINCT o.id) AS total_orders,
      COALESCE(SUM(CASE WHEN o.status = 'PAID' THEN o.total_amount ELSE 0 END), 0) AS total_spent
     FROM users u
     LEFT JOIN orders o ON u.id = o.user_id
     GROUP BY u.id
     ORDER BY u.created_at DESC`
  );
  return users;
}

async function updateUserRole(userId, role) {
  await pool.query('UPDATE users SET role = ? WHERE id = ?', [role, userId]);
  return true;
}

async function getUserNotifications(userId) {
  const [notifications] = await pool.query(
    'SELECT * FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 20',
    [userId]
  );
  return notifications;
}

async function markNotificationAsRead(id, userId) {
  await pool.query(
    'UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?',
    [id, userId]
  );
  return true;
}

module.exports = {
  getAdminDashboardSummary,
  getSalesAnalytics,
  getAdminUsersList,
  updateUserRole,
  getUserNotifications,
  markNotificationAsRead,
};
