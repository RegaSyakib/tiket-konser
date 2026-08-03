const pool = require('../lib/db');

async function getAllConcerts(filters = {}) {
  const {
    search,
    city_id,
    genre,
    status = 'PUBLISHED',
    sort = 'date_asc',
    page = 1,
    limit = 10,
  } = filters;

  let query = `
    SELECT 
      c.id, c.title, c.description, c.genre, c.banner_url, c.event_date, c.event_time, 
      c.status, c.is_sales_open, c.created_at,
      v.id AS venue_id, v.name AS venue_name, v.capacity AS venue_capacity,
      ci.id AS city_id, ci.name AS city_name, ci.province AS city_province,
      MIN(tc.price) AS min_price, MAX(tc.price) AS max_price,
      SUM(tc.available_quota) AS total_available_quota,
      SUM(tc.total_quota) AS total_quota
    FROM concerts c
    JOIN venues v ON c.venue_id = v.id
    JOIN cities ci ON v.city_id = ci.id
    LEFT JOIN ticket_categories tc ON c.id = tc.concert_id
    WHERE 1=1
  `;

  const params = [];

  if (status && status !== 'ALL') {
    query += ' AND c.status = ?';
    params.push(status);
  }

  if (city_id) {
    query += ' AND ci.id = ?';
    params.push(city_id);
  }

  if (genre) {
    query += ' AND LOWER(c.genre) = ?';
    params.push(genre.toLowerCase());
  }

  if (search) {
    query += ' AND (LOWER(c.title) LIKE ? OR LOWER(c.description) LIKE ?)';
    const searchPattern = `%${search.toLowerCase().trim()}%`;
    params.push(searchPattern, searchPattern);
  }

  query += ' GROUP BY c.id, v.id, ci.id';

  // Sorting
  if (sort === 'price_asc') {
    query += ' ORDER BY min_price ASC';
  } else if (sort === 'price_desc') {
    query += ' ORDER BY min_price DESC';
  } else if (sort === 'date_desc') {
    query += ' ORDER BY c.event_date DESC, c.event_time DESC';
  } else {
    query += ' ORDER BY c.event_date ASC, c.event_time ASC';
  }

  // Pagination calculation
  const offset = (Number(page) - 1) * Number(limit);
  
  // Count total query
  const countQuery = `
    SELECT COUNT(DISTINCT c.id) AS total 
    FROM concerts c
    JOIN venues v ON c.venue_id = v.id
    JOIN cities ci ON v.city_id = ci.id
    WHERE 1=1 ${status && status !== 'ALL' ? 'AND c.status = ?' : ''} 
    ${city_id ? 'AND ci.id = ?' : ''} 
    ${genre ? 'AND LOWER(c.genre) = ?' : ''} 
    ${search ? 'AND (LOWER(c.title) LIKE ? OR LOWER(c.description) LIKE ?)' : ''}
  `;
  
  const [countResult] = await pool.query(countQuery, params);
  const total = countResult[0]?.total || 0;

  query += ' LIMIT ? OFFSET ?';
  params.push(Number(limit), Number(offset));

  const [concerts] = await pool.query(query, params);

  return {
    concerts,
    total,
    page: Number(page),
    limit: Number(limit),
  };
}

async function getConcertById(id) {
  const [concerts] = await pool.query(
    `SELECT 
      c.id, c.title, c.description, c.genre, c.banner_url, c.event_date, c.event_time, 
      c.status, c.is_sales_open, c.created_at, c.updated_at,
      v.id AS venue_id, v.name AS venue_name, v.address AS venue_address, v.capacity AS venue_capacity, v.google_maps_embed,
      ci.id AS city_id, ci.name AS city_name, ci.province AS city_province
     FROM concerts c
     JOIN venues v ON c.venue_id = v.id
     JOIN cities ci ON v.city_id = ci.id
     WHERE c.id = ?`,
    [id]
  );

  if (concerts.length === 0) throw new Error('CONCERT_NOT_FOUND');
  const concert = concerts[0];

  // Fetch Line-up Artists
  const [artists] = await pool.query(
    `SELECT a.id, a.name, a.bio, a.photo_url, ca.performance_order 
     FROM concert_artists ca
     JOIN artists a ON ca.artist_id = a.id
     WHERE ca.concert_id = ?
     ORDER BY ca.performance_order ASC`,
    [id]
  );

  // Fetch Ticket Categories
  const [ticketCategories] = await pool.query(
    `SELECT id, name, description, price, total_quota, available_quota, type 
     FROM ticket_categories 
     WHERE concert_id = ? 
     ORDER BY price ASC`,
    [id]
  );

  concert.artists = artists;
  concert.ticket_categories = ticketCategories;

  return concert;
}

async function createConcert({ venue_id, title, description, genre, banner_url, event_date, event_time, status = 'PUBLISHED', is_sales_open = true, artist_ids = [] }) {
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const [result] = await connection.query(
      `INSERT INTO concerts (venue_id, title, description, genre, banner_url, event_date, event_time, status, is_sales_open) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [venue_id, title.trim(), description.trim(), genre.trim(), banner_url, event_date, event_time, status, is_sales_open]
    );

    const concertId = result.insertId;

    if (Array.isArray(artist_ids) && artist_ids.length > 0) {
      for (let i = 0; i < artist_ids.length; i++) {
        await connection.query(
          'INSERT INTO concert_artists (concert_id, artist_id, performance_order) VALUES (?, ?, ?)',
          [concertId, artist_ids[i], i + 1]
        );
      }
    }

    // Auto-create initial ticket categories for new concert
    await connection.query(
      `INSERT INTO ticket_categories (concert_id, name, description, price, total_quota, available_quota, type) 
       VALUES (?, ?, ?, ?, ?, ?, ?), (?, ?, ?, ?, ?, ?, ?)`,
      [
        concertId, 'Presale Festival', 'Standing main stage hall area', 350000.00, 500, 500, 'FESTIVAL',
        concertId, 'VIP Seated', 'Numbered seats front stage area', 850000.00, 200, 200, 'SEATED'
      ]
    );

    await connection.commit();
    return getConcertById(concertId);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function updateConcert(id, { venue_id, title, description, genre, banner_url, event_date, event_time, status, is_sales_open, artist_ids }) {
  await getConcertById(id);
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    const formattedDate = typeof event_date === 'string' ? event_date.substring(0, 10) : event_date;
    const formattedTime = typeof event_time === 'string' ? (event_time.length === 5 ? event_time + ':00' : event_time.substring(0, 8)) : event_time;
    const salesOpenVal = is_sales_open ? 1 : 0;

    await connection.query(
      `UPDATE concerts 
       SET venue_id = ?, title = ?, description = ?, genre = ?, banner_url = ?, event_date = ?, event_time = ?, status = ?, is_sales_open = ? 
       WHERE id = ?`,
      [venue_id, title.trim(), description.trim(), genre.trim(), banner_url, formattedDate, formattedTime, status || 'PUBLISHED', salesOpenVal, id]
    );

    if (Array.isArray(artist_ids)) {
      await connection.query('DELETE FROM concert_artists WHERE concert_id = ?', [id]);
      for (let i = 0; i < artist_ids.length; i++) {
        await connection.query(
          'INSERT INTO concert_artists (concert_id, artist_id, performance_order) VALUES (?, ?, ?)',
          [id, artist_ids[i], i + 1]
        );
      }
    }

    await connection.commit();
    return getConcertById(id);
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function deleteConcert(id) {
  await getConcertById(id);
  const connection = await pool.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Delete favorites
    await connection.query('DELETE FROM favorites WHERE concert_id = ?', [id]);

    // 2. Delete concert artists line-up
    await connection.query('DELETE FROM concert_artists WHERE concert_id = ?', [id]);

    // 3. Get ticket category IDs for this concert
    const [categories] = await connection.query('SELECT id FROM ticket_categories WHERE concert_id = ?', [id]);

    if (categories.length > 0) {
      const catIds = categories.map((c) => c.id);

      // Find order item IDs
      const [orderItems] = await connection.query(
        'SELECT id, order_id FROM order_items WHERE ticket_category_id IN (?)',
        [catIds]
      );

      if (orderItems.length > 0) {
        const itemIds = orderItems.map((oi) => oi.id);
        const orderIds = [...new Set(orderItems.map((oi) => oi.order_id))];

        // Delete ticket holders
        await connection.query('DELETE FROM ticket_holders WHERE order_item_id IN (?)', [itemIds]);

        // Delete payment proofs
        await connection.query('DELETE FROM payment_proofs WHERE order_id IN (?)', [orderIds]);

        // Delete order items
        await connection.query('DELETE FROM order_items WHERE ticket_category_id IN (?)', [catIds]);

        // Delete orders that no longer have items
        await connection.query('DELETE FROM orders WHERE id IN (?)', [orderIds]);
      }

      // Delete ticket categories
      await connection.query('DELETE FROM ticket_categories WHERE concert_id = ?', [id]);
    }

    // 4. Delete concert
    await connection.query('DELETE FROM concerts WHERE id = ?', [id]);

    await connection.commit();
    return true;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
}

async function toggleConcertSales(id, is_sales_open) {
  await getConcertById(id);
  await pool.query('UPDATE concerts SET is_sales_open = ? WHERE id = ?', [is_sales_open, id]);
  return getConcertById(id);
}

module.exports = {
  getAllConcerts,
  getConcertById,
  createConcert,
  updateConcert,
  deleteConcert,
  toggleConcertSales,
};
