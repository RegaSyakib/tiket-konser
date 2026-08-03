const pool = require('../lib/db');

async function getAllVenues(cityId = null) {
  let query = `
    SELECT v.*, c.name AS city_name, c.province AS city_province 
    FROM venues v 
    JOIN cities c ON v.city_id = c.id
  `;
  const params = [];

  if (cityId) {
    query += ' WHERE v.city_id = ?';
    params.push(cityId);
  }

  query += ' ORDER BY v.name ASC';
  const [venues] = await pool.query(query, params);
  return venues;
}

async function getVenueById(id) {
  const [venues] = await pool.query(
    `SELECT v.*, c.name AS city_name, c.province AS city_province 
     FROM venues v 
     JOIN cities c ON v.city_id = c.id 
     WHERE v.id = ?`,
    [id]
  );
  if (venues.length === 0) throw new Error('VENUE_NOT_FOUND');
  return venues[0];
}

async function createVenue({ city_id, name, address, capacity, google_maps_embed }) {
  const [result] = await pool.query(
    'INSERT INTO venues (city_id, name, address, capacity, google_maps_embed) VALUES (?, ?, ?, ?, ?)',
    [city_id, name.trim(), address.trim(), capacity, google_maps_embed || null]
  );
  return getVenueById(result.insertId);
}

async function updateVenue(id, { city_id, name, address, capacity, google_maps_embed }) {
  await getVenueById(id);
  await pool.query(
    'UPDATE venues SET city_id = ?, name = ?, address = ?, capacity = ?, google_maps_embed = ? WHERE id = ?',
    [city_id, name.trim(), address.trim(), capacity, google_maps_embed || null, id]
  );
  return getVenueById(id);
}

async function deleteVenue(id) {
  await getVenueById(id);
  const [concerts] = await pool.query('SELECT id FROM concerts WHERE venue_id = ?', [id]);
  if (concerts.length > 0) throw new Error('VENUE_HAS_CONCERTS');
  await pool.query('DELETE FROM venues WHERE id = ?', [id]);
  return true;
}

module.exports = {
  getAllVenues,
  getVenueById,
  createVenue,
  updateVenue,
  deleteVenue,
};
