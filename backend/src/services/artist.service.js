const pool = require('../lib/db');

async function getAllArtists() {
  const [artists] = await pool.query('SELECT * FROM artists ORDER BY name ASC');
  return artists;
}

async function getArtistById(id) {
  const [artists] = await pool.query('SELECT * FROM artists WHERE id = ?', [id]);
  if (artists.length === 0) throw new Error('ARTIST_NOT_FOUND');
  
  const artist = artists[0];
  if (typeof artist.social_media_links === 'string') {
    try {
      artist.social_media_links = JSON.parse(artist.social_media_links);
    } catch (e) {}
  }
  return artist;
}

async function createArtist({ name, bio, photo_url, social_media_links }) {
  const socialJson = social_media_links ? JSON.stringify(social_media_links) : null;
  const [result] = await pool.query(
    'INSERT INTO artists (name, bio, photo_url, social_media_links) VALUES (?, ?, ?, ?)',
    [name.trim(), bio || null, photo_url || null, socialJson]
  );
  return getArtistById(result.insertId);
}

async function updateArtist(id, { name, bio, photo_url, social_media_links }) {
  await getArtistById(id);
  const socialJson = social_media_links ? JSON.stringify(social_media_links) : null;
  await pool.query(
    'UPDATE artists SET name = ?, bio = ?, photo_url = ?, social_media_links = ? WHERE id = ?',
    [name.trim(), bio || null, photo_url || null, socialJson, id]
  );
  return getArtistById(id);
}

async function deleteArtist(id) {
  await getArtistById(id);
  await pool.query('DELETE FROM artists WHERE id = ?', [id]);
  return true;
}

module.exports = {
  getAllArtists,
  getArtistById,
  createArtist,
  updateArtist,
  deleteArtist,
};
