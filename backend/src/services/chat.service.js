const pool = require('../lib/db');

/**
 * Get distinct chat threads for Admin Dashboard (grouped by user_id)
 */
async function getChatThreads() {
  const query = `
    SELECT 
      u.id AS user_id,
      u.name AS user_name,
      u.email AS user_email,
      u.role AS user_role,
      cm.message AS last_message,
      cm.created_at AS last_message_at,
      cm.is_admin_reply AS last_is_admin_reply,
      (
        SELECT COUNT(*) 
        FROM chat_messages 
        WHERE user_id = u.id AND is_admin_reply = FALSE AND is_read = FALSE
      ) AS unread_count
    FROM users u
    JOIN chat_messages cm ON cm.id = (
      SELECT id FROM chat_messages 
      WHERE user_id = u.id 
      ORDER BY created_at DESC LIMIT 1
    )
    WHERE u.role = 'CUSTOMER'
    ORDER BY cm.created_at DESC
  `;

  const [threads] = await pool.query(query);
  return threads;
}

/**
 * Get message history for a specific customer conversation thread
 */
async function getConversation(userId) {
  const [messages] = await pool.query(
    `SELECT cm.*, u.name AS sender_name 
     FROM chat_messages cm
     JOIN users u ON cm.sender_id = u.id
     WHERE cm.user_id = ?
     ORDER BY cm.created_at ASC`,
    [userId]
  );

  return messages;
}

/**
 * Send a chat message (from Customer or Admin)
 */
async function sendMessage({ senderId, userId, message, isAdminReply = false }) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [result] = await connection.query(
      `INSERT INTO chat_messages (user_id, sender_id, message, is_admin_reply, is_read) 
       VALUES (?, ?, ?, ?, ?)`,
      [userId, senderId, message.trim(), isAdminReply, false]
    );

    const messageId = result.insertId;

    // Create notification if admin replies to customer
    if (isAdminReply) {
      await connection.query(
        `INSERT INTO notifications (user_id, title, message, type) 
         VALUES (?, 'Pesan Baru dari Customer Support', ?, 'CHAT_REPLY')`,
        [userId, message.trim().substring(0, 100)]
      );
    }

    await connection.commit();

    const [newMsg] = await pool.query(
      `SELECT cm.*, u.name AS sender_name 
       FROM chat_messages cm
       JOIN users u ON cm.sender_id = u.id
       WHERE cm.id = ?`,
      [messageId]
    );

    return newMsg[0];
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

/**
 * Mark messages in thread as read
 */
async function markAsRead(userId, isAdmin = false) {
  if (isAdmin) {
    // Admin reads customer messages
    await pool.query(
      'UPDATE chat_messages SET is_read = TRUE WHERE user_id = ? AND is_admin_reply = FALSE',
      [userId]
    );
  } else {
    // Customer reads admin replies
    await pool.query(
      'UPDATE chat_messages SET is_read = TRUE WHERE user_id = ? AND is_admin_reply = TRUE',
      [userId]
    );
  }
  return true;
}

module.exports = {
  getChatThreads,
  getConversation,
  sendMessage,
  markAsRead,
};
