const crypto = require('crypto');
const pool = require('../lib/db');
const { validatePromoCode } = require('./promo.service');
const { createDokuCheckoutPayment } = require('./doku.service');

/**
 * Automatically releases quota for holding orders that expired beyond 15 minutes.
 */
async function releaseExpiredHoldings() {
  const [expiredOrders] = await pool.query(
    `SELECT id FROM orders 
     WHERE status = 'PENDING_PAYMENT' AND holding_expires_at < NOW()`
  );

  for (const order of expiredOrders) {
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();

      // 1. Get order items
      const [items] = await connection.query(
        'SELECT ticket_category_id, quantity FROM order_items WHERE order_id = ?',
        [order.id]
      );

      // 2. Return quota
      for (const item of items) {
        await connection.query(
          'UPDATE ticket_categories SET available_quota = available_quota + ? WHERE id = ?',
          [item.quantity, item.ticket_category_id]
        );
      }

      // 3. Mark order as EXPIRED
      await connection.query("UPDATE orders SET status = 'EXPIRED' WHERE id = ?", [order.id]);

      await connection.commit();
    } catch (e) {
      await connection.rollback();
    } finally {
      connection.release();
    }
  }
}

/**
 * Create a new ticket booking order with 15-minute holding seat reservation
 */
async function createOrder(userId, { promo_code, items }) {
  // First clean up any expired holdings
  await releaseExpiredHoldings();

  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('ORDER_ITEMS_EMPTY');
  }

  let totalTicketCount = 0;
  for (const item of items) {
    totalTicketCount += item.quantity;
  }

  if (totalTicketCount > 5) {
    throw new Error('MAX_TICKETS_PER_ORDER_EXCEEDED'); // Max 5 tickets per order
  }

  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    let subtotal = 0;
    const validatedItems = [];

    // 1. Lock and validate ticket categories quota
    for (const item of items) {
      const [categories] = await connection.query(
        'SELECT * FROM ticket_categories WHERE id = ? FOR UPDATE',
        [item.ticket_category_id]
      );

      if (categories.length === 0) {
        throw new Error(`TICKET_CATEGORY_NOT_FOUND:${item.ticket_category_id}`);
      }

      const cat = categories[0];

      if (cat.available_quota < item.quantity) {
        throw new Error(`INSUFFICIENT_QUOTA:${cat.name}`);
      }

      const itemSubtotal = Number(cat.price) * item.quantity;
      subtotal += itemSubtotal;

      validatedItems.push({
        ticket_category_id: cat.id,
        name: cat.name,
        quantity: item.quantity,
        unit_price: Number(cat.price),
        subtotal: itemSubtotal,
        holders: item.holders || [],
      });
    }

    // 2. Validate promo code if provided
    let promoId = null;
    let discountAmount = 0;

    if (promo_code) {
      const promoResult = await validatePromoCode({ code: promo_code, total_amount: subtotal });
      promoId = promoResult.promo_id;
      discountAmount = promoResult.calculated_discount;

      // Increment promo used count
      await connection.query('UPDATE promos SET used_count = used_count + 1 WHERE id = ?', [promoId]);
    }

    const totalAmount = subtotal - discountAmount;

    // 3. Generate Order Number & Expiry Time (15 minutes from now)
    const dateStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
    const randomSuffix = Math.floor(10000 + Math.random() * 90000);
    const orderNumber = `CH-${dateStr}-${randomSuffix}`;

    const holdingExpiresAt = new Date(Date.now() + 15 * 60 * 1000)
      .toISOString()
      .slice(0, 19)
      .replace('T', ' ');

    // 4. Create Order record
    const [orderResult] = await connection.query(
      `INSERT INTO orders 
       (order_number, user_id, promo_id, total_ticket_count, subtotal, discount_amount, total_amount, status, holding_expires_at) 
       VALUES (?, ?, ?, ?, ?, ?, ?, 'PENDING_PAYMENT', ?)`,
      [orderNumber, userId, promoId, totalTicketCount, subtotal, discountAmount, totalAmount, holdingExpiresAt]
    );

    const orderId = orderResult.insertId;

    // 5. Create Order Items and Ticket Holders & Decrement Quota
    let firstHolderName = '';
    let firstHolderEmail = '';
    let firstHolderPhone = '';

    for (const vItem of validatedItems) {
      const [itemResult] = await connection.query(
        `INSERT INTO order_items (order_id, ticket_category_id, quantity, unit_price, subtotal) 
         VALUES (?, ?, ?, ?, ?)`,
        [orderId, vItem.ticket_category_id, vItem.quantity, vItem.unit_price, vItem.subtotal]
      );

      const orderItemId = itemResult.insertId;

      // Decrement Available Quota
      await connection.query(
        'UPDATE ticket_categories SET available_quota = available_quota - ? WHERE id = ?',
        [vItem.quantity, vItem.ticket_category_id]
      );

      // Insert Ticket Holders
      for (const holder of vItem.holders) {
        if (!firstHolderName) {
          firstHolderName = holder.name.trim();
          firstHolderEmail = holder.email.toLowerCase().trim();
          firstHolderPhone = holder.phone.trim();
        }

        const ticketCode = `TK-PENDING-${orderId}-${Math.floor(1000 + Math.random() * 9000)}`;
        const qrHash = crypto.createHash('sha256').update(`${orderNumber}-${ticketCode}`).digest('hex');

        await connection.query(
          `INSERT INTO ticket_holders (order_item_id, holder_name, holder_identity_number, holder_email, holder_phone, ticket_code, qr_code_hash) 
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [
            orderItemId,
            holder.name.trim(),
            holder.identity_number.trim(),
            holder.email.toLowerCase().trim(),
            holder.phone.trim(),
            ticketCode,
            qrHash,
          ]
        );
      }
    }

    // Fetch user info for DOKU payload if holder info missing
    const [userRows] = await connection.query('SELECT name, email, phone FROM users WHERE id = ?', [userId]);
    const userObj = userRows[0] || {};
    const customerName = firstHolderName || userObj.name || 'Customer ConcertHub';
    const customerEmail = firstHolderEmail || userObj.email || 'customer@concerthub.id';
    const customerPhone = firstHolderPhone || userObj.phone || '081234567890';

    // 6. Generate DOKU Checkout Payment URL
    const dokuResult = await createDokuCheckoutPayment({
      orderNumber,
      amount: totalAmount,
      customerName,
      customerEmail,
      customerPhone,
      items: validatedItems.map(i => ({ name: `Tiket ${i.name}`, price: i.unit_price, quantity: i.quantity })),
    });

    // 7. Create Customer Notification
    await connection.query(
      `INSERT INTO notifications (user_id, title, message, type) 
       VALUES (?, ?, ?, 'PAYMENT_UPDATE')`,
      [
        userId,
        `Order Created #${orderNumber}`,
        `Please complete your payment before ${holdingExpiresAt} to secure your tickets.`,
      ]
    );

    await connection.commit();

    const orderDetails = await getOrderDetail(orderId, { id: userId, role: 'CUSTOMER' });
    orderDetails.doku_payment_url = dokuResult.payment_url;
    orderDetails.doku_invoice_number = dokuResult.invoice_number;

    return orderDetails;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}


/**
 * Upload Payment Proof for an Order
 */
async function uploadPaymentProof(orderId, userId, { image_url, sender_account_name, notes }) {
  const [orders] = await pool.query('SELECT * FROM orders WHERE id = ?', [orderId]);
  if (orders.length === 0) throw new Error('ORDER_NOT_FOUND');

  const order = orders[0];
  if (order.user_id !== userId) throw new Error('FORBIDDEN');

  if (order.status !== 'PENDING_PAYMENT') {
    throw new Error('INVALID_ORDER_STATUS_FOR_PAYMENT');
  }

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Insert Payment Proof
    await connection.query(
      `INSERT INTO payment_proofs (order_id, image_url, sender_account_name, notes, verification_status) 
       VALUES (?, ?, ?, ?, 'PENDING')`,
      [orderId, image_url, sender_account_name.trim(), notes || null]
    );

    // 2. Update Order Status
    await connection.query(
      "UPDATE orders SET status = 'PENDING_VERIFICATION' WHERE id = ?",
      [orderId]
    );

    await connection.commit();

    return getOrderDetail(orderId, { id: userId, role: 'CUSTOMER' });
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

/**
 * Admin Verification of Payment Proof (Approve or Reject)
 */
async function verifyPayment(orderId, adminId, { status, rejection_reason }) {
  const [orders] = await pool.query('SELECT * FROM orders WHERE id = ?', [orderId]);
  if (orders.length === 0) throw new Error('ORDER_NOT_FOUND');

  const order = orders[0];
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    if (status === 'APPROVED') {
      // 1. Update Order & Proof status to APPROVED / PAID
      await connection.query("UPDATE orders SET status = 'PAID' WHERE id = ?", [orderId]);
      await connection.query(
        "UPDATE payment_proofs SET verification_status = 'APPROVED', verified_at = NOW(), verified_by = ? WHERE order_id = ?",
        [adminId, orderId]
      );

      // 2. Issue Official Ticket Codes for all holders in this order
      const [holders] = await connection.query(
        `SELECT th.id, th.holder_name 
         FROM ticket_holders th 
         JOIN order_items oi ON th.order_item_id = oi.id 
         WHERE oi.order_id = ?`,
        [orderId]
      );

      for (const holder of holders) {
        const officialTicketCode = `TK-OFFICIAL-${order.id}-${holder.id}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
        const newQrHash = crypto.createHash('sha256').update(`${order.order_number}-${officialTicketCode}`).digest('hex');

        await connection.query(
          'UPDATE ticket_holders SET ticket_code = ?, qr_code_hash = ? WHERE id = ?',
          [officialTicketCode, newQrHash, holder.id]
        );
      }

      // 3. Create Notification
      await connection.query(
        `INSERT INTO notifications (user_id, title, message, type) 
         VALUES (?, ?, ?, 'PAYMENT_UPDATE')`,
        [
          order.user_id,
          'Payment Approved! 🎉',
          `Your payment for order #${order.order_number} has been verified. E-Tickets are ready to download!`,
        ]
      );
    } else {
      // REJECTED Flow
      await connection.query("UPDATE orders SET status = 'REJECTED' WHERE id = ?", [orderId]);
      await connection.query(
        "UPDATE payment_proofs SET verification_status = 'REJECTED', verified_at = NOW(), verified_by = ?, rejection_reason = ? WHERE order_id = ?",
        [adminId, rejection_reason || 'Proof of payment invalid', orderId]
      );

      // Return Quota back to ticket categories
      const [items] = await connection.query(
        'SELECT ticket_category_id, quantity FROM order_items WHERE order_id = ?',
        [orderId]
      );

      for (const item of items) {
        await connection.query(
          'UPDATE ticket_categories SET available_quota = available_quota + ? WHERE id = ?',
          [item.quantity, item.ticket_category_id]
        );
      }

      // Notification
      await connection.query(
        `INSERT INTO notifications (user_id, title, message, type) 
         VALUES (?, ?, ?, 'PAYMENT_UPDATE')`,
        [
          order.user_id,
          'Payment Rejected',
          `Your payment proof for order #${order.order_number} was rejected. Reason: ${rejection_reason || 'Invalid proof'}.`,
        ]
      );
    }

    await connection.commit();
    return getOrderDetail(orderId, { id: adminId, role: 'ADMIN' });
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

/**
 * Get Customer Order List
 */
async function getCustomerOrders(userId, statusFilter = null) {
  await releaseExpiredHoldings();

  let query = `
    SELECT o.*, p.code AS promo_code 
    FROM orders o 
    LEFT JOIN promos p ON o.promo_id = p.id 
    WHERE o.user_id = ?
  `;
  const params = [userId];

  if (statusFilter && statusFilter !== 'ALL') {
    query += ' AND o.status = ?';
    params.push(statusFilter);
  }

  query += ' ORDER BY o.created_at DESC';

  const [orders] = await pool.query(query, params);
  return orders;
}

/**
 * Get Admin Order List
 */
async function getAdminOrders(statusFilter = null) {
  await releaseExpiredHoldings();

  let query = `
    SELECT o.*, u.name AS user_name, u.email AS user_email, p.code AS promo_code 
    FROM orders o 
    JOIN users u ON o.user_id = u.id 
    LEFT JOIN promos p ON o.promo_id = p.id 
    WHERE 1=1
  `;
  const params = [];

  if (statusFilter && statusFilter !== 'ALL') {
    query += ' AND o.status = ?';
    params.push(statusFilter);
  }

  query += ' ORDER BY o.created_at DESC';

  const [orders] = await pool.query(query, params);
  if (orders.length === 0) return [];

  const orderIds = orders.map((o) => o.id);

  // Batch query payment proofs
  const [proofs] = await pool.query(
    'SELECT * FROM payment_proofs WHERE order_id IN (?) ORDER BY created_at DESC',
    [orderIds]
  );

  // Batch query order items
  const [items] = await pool.query(
    `SELECT oi.*, tc.name AS category_name, c.title AS concert_title 
     FROM order_items oi 
     JOIN ticket_categories tc ON oi.ticket_category_id = tc.id 
     JOIN concerts c ON tc.concert_id = c.id 
     WHERE oi.order_id IN (?)`,
    [orderIds]
  );

  const proofMap = {};
  for (const p of proofs) {
    if (!proofMap[p.order_id]) proofMap[p.order_id] = p;
  }

  const itemMap = {};
  for (const item of items) {
    if (!itemMap[item.order_id]) itemMap[item.order_id] = [];
    itemMap[item.order_id].push(item);
  }

  for (const order of orders) {
    order.payment_proof = proofMap[order.id] || null;
    order.items = itemMap[order.id] || [];
  }

  return orders;
}

/**
 * Get Full Order Detail with items, ticket holders, and payment proof
 */
async function getOrderDetail(orderId, currentUser) {
  const [orders] = await pool.query(
    `SELECT o.*, u.name AS user_name, u.email AS user_email, p.code AS promo_code 
     FROM orders o 
     JOIN users u ON o.user_id = u.id 
     LEFT JOIN promos p ON o.promo_id = p.id 
     WHERE o.id = ?`,
    [orderId]
  );

  if (orders.length === 0) throw new Error('ORDER_NOT_FOUND');
  const order = orders[0];

  if (currentUser.role !== 'ADMIN' && order.user_id !== currentUser.id) {
    throw new Error('FORBIDDEN');
  }

  // Get Items & Holders
  const [items] = await pool.query(
    `SELECT oi.*, tc.name AS category_name, tc.type AS category_type, c.title AS concert_title, c.banner_url AS concert_banner, c.event_date, c.event_time 
     FROM order_items oi 
     JOIN ticket_categories tc ON oi.ticket_category_id = tc.id 
     JOIN concerts c ON tc.concert_id = c.id 
     WHERE oi.order_id = ?`,
    [orderId]
  );

  for (const item of items) {
    const [holders] = await pool.query(
      'SELECT * FROM ticket_holders WHERE order_item_id = ?',
      [item.id]
    );
    item.holders = holders;
  }

  // Get Payment Proof
  const [proofs] = await pool.query(
    'SELECT * FROM payment_proofs WHERE order_id = ? ORDER BY created_at DESC LIMIT 1',
    [orderId]
  );

  order.items = items;
  order.payment_proof = proofs.length > 0 ? proofs[0] : null;

  return order;
}

/**
 * Approve order automatically when DOKU webhook notification arrives
 */
async function approveDokuPaymentByInvoice(invoiceNumber) {
  const [orders] = await pool.query('SELECT * FROM orders WHERE order_number = ?', [invoiceNumber]);
  if (orders.length === 0) return false;

  const order = orders[0];
  if (order.status === 'PAID') return true;

  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Mark Order as PAID
    await connection.query("UPDATE orders SET status = 'PAID' WHERE id = ?", [order.id]);

    // 2. Issue Official Ticket Codes
    const [holders] = await connection.query(
      `SELECT th.id, th.holder_name 
       FROM ticket_holders th 
       JOIN order_items oi ON th.order_item_id = oi.id 
       WHERE oi.order_id = ?`,
      [order.id]
    );

    for (const holder of holders) {
      const officialTicketCode = `TK-OFFICIAL-${order.id}-${holder.id}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
      const newQrHash = crypto.createHash('sha256').update(`${order.order_number}-${officialTicketCode}`).digest('hex');

      await connection.query(
        'UPDATE ticket_holders SET ticket_code = ?, qr_code_hash = ? WHERE id = ?',
        [officialTicketCode, newQrHash, holder.id]
      );
    }

    // 3. Notification
    await connection.query(
      `INSERT INTO notifications (user_id, title, message, type) 
       VALUES (?, ?, ?, 'PAYMENT_UPDATE')`,
      [
        order.user_id,
        'DOKU Payment Success! 🎉',
        `Pembayaran DOKU untuk order #${order.order_number} berhasil diverifikasi. E-Ticket Anda siap digunakan!`,
      ]
    );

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
  createOrder,
  uploadPaymentProof,
  verifyPayment,
  getCustomerOrders,
  getAdminOrders,
  getOrderDetail,
  releaseExpiredHoldings,
  approveDokuPaymentByInvoice,
};

