const pool = require('../lib/db');

async function getTicketsByConcertId(concertId) {
  const [tickets] = await pool.query(
    'SELECT * FROM ticket_categories WHERE concert_id = ? ORDER BY price ASC',
    [concertId]
  );
  return tickets;
}

async function getTicketCategoryById(id) {
  const [tickets] = await pool.query('SELECT * FROM ticket_categories WHERE id = ?', [id]);
  if (tickets.length === 0) throw new Error('TICKET_CATEGORY_NOT_FOUND');
  return tickets[0];
}

async function createTicketCategory({ concert_id, name, description, price, total_quota, type = 'FESTIVAL' }) {
  const [result] = await pool.query(
    `INSERT INTO ticket_categories (concert_id, name, description, price, total_quota, available_quota, type) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [concert_id, name.trim(), description || null, price, total_quota, total_quota, type]
  );
  return getTicketCategoryById(result.insertId);
}

async function updateTicketCategory(id, { name, description, price, type }) {
  await getTicketCategoryById(id);
  await pool.query(
    `UPDATE ticket_categories SET name = ?, description = ?, price = ?, type = ? WHERE id = ?`,
    [name.trim(), description || null, price, type, id]
  );
  return getTicketCategoryById(id);
}

async function adjustTicketQuota(id, { total_quota_adjustment }) {
  const ticket = await getTicketCategoryById(id);
  const newTotalQuota = ticket.total_quota + total_quota_adjustment;
  const newAvailableQuota = ticket.available_quota + total_quota_adjustment;

  if (newTotalQuota < 0 || newAvailableQuota < 0) {
    throw new Error('INVALID_QUOTA_ADJUSTMENT');
  }

  await pool.query(
    'UPDATE ticket_categories SET total_quota = ?, available_quota = ? WHERE id = ?',
    [newTotalQuota, newAvailableQuota, id]
  );

  return getTicketCategoryById(id);
}

async function deleteTicketCategory(id) {
  await getTicketCategoryById(id);
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [orderItems] = await connection.query(
      'SELECT id, order_id FROM order_items WHERE ticket_category_id = ?',
      [id]
    );

    if (orderItems.length > 0) {
      const itemIds = orderItems.map((oi) => oi.id);
      const orderIds = [...new Set(orderItems.map((oi) => oi.order_id))];

      await connection.query('DELETE FROM ticket_holders WHERE order_item_id IN (?)', [itemIds]);
      await connection.query('DELETE FROM payment_proofs WHERE order_id IN (?)', [orderIds]);
      await connection.query('DELETE FROM order_items WHERE ticket_category_id = ?', [id]);
      await connection.query('DELETE FROM orders WHERE id IN (?)', [orderIds]);
    }

    await connection.query('DELETE FROM ticket_categories WHERE id = ?', [id]);

    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

module.exports = {
  getTicketsByConcertId,
  getTicketCategoryById,
  createTicketCategory,
  updateTicketCategory,
  adjustTicketQuota,
  deleteTicketCategory,
};
