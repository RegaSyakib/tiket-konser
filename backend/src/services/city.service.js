const pool = require('../lib/db');

async function getAllCities() {
  const [cities] = await pool.query('SELECT * FROM cities ORDER BY name ASC');
  return cities;
}

async function getCityById(id) {
  const [cities] = await pool.query('SELECT * FROM cities WHERE id = ?', [id]);
  if (cities.length === 0) throw new Error('CITY_NOT_FOUND');
  return cities[0];
}

async function createCity({ name, province }) {
  const [existing] = await pool.query('SELECT id FROM cities WHERE name = ?', [name.trim()]);
  if (existing.length > 0) throw new Error('CITY_EXISTS');

  const [result] = await pool.query('INSERT INTO cities (name, province) VALUES (?, ?)', [name.trim(), province.trim()]);
  return getCityById(result.insertId);
}

async function updateCity(id, { name, province }) {
  await getCityById(id);
  await pool.query('UPDATE cities SET name = ?, province = ? WHERE id = ?', [name.trim(), province.trim(), id]);
  return getCityById(id);
}

async function deleteCity(id) {
  await getCityById(id);
  const [venues] = await pool.query('SELECT id FROM venues WHERE city_id = ?', [id]);
  if (venues.length > 0) throw new Error('CITY_HAS_VENUES');
  await pool.query('DELETE FROM cities WHERE id = ?', [id]);
  return true;
}

module.exports = {
  getAllCities,
  getCityById,
  createCity,
  updateCity,
  deleteCity,
};
