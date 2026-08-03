const pool = require('../lib/db');

async function getAllPromos() {
  const [promos] = await pool.query('SELECT * FROM promos ORDER BY created_at DESC');
  return promos;
}

async function getPromoById(id) {
  const [promos] = await pool.query('SELECT * FROM promos WHERE id = ?', [id]);
  if (promos.length === 0) throw new Error('PROMO_NOT_FOUND');
  return promos[0];
}

async function validatePromoCode({ code, total_amount }) {
  const [promos] = await pool.query(
    'SELECT * FROM promos WHERE code = ? AND is_active = 1 AND valid_until >= NOW()',
    [code.trim().toUpperCase()]
  );

  if (promos.length === 0) {
    throw new Error('PROMO_INVALID_OR_EXPIRED');
  }

  const promo = promos[0];

  if (promo.used_count >= promo.quota) {
    throw new Error('PROMO_QUOTA_EXCEEDED');
  }

  if (total_amount < Number(promo.min_purchase)) {
    throw new Error('PROMO_MIN_PURCHASE_NOT_MET');
  }

  let discountAmount = 0;
  if (promo.discount_type === 'PERCENTAGE') {
    discountAmount = (total_amount * Number(promo.discount_value)) / 100;
    if (promo.max_discount && discountAmount > Number(promo.max_discount)) {
      discountAmount = Number(promo.max_discount);
    }
  } else {
    discountAmount = Number(promo.discount_value);
  }

  // Ensure discount does not exceed total amount
  if (discountAmount > total_amount) {
    discountAmount = total_amount;
  }

  return {
    promo_id: promo.id,
    code: promo.code,
    discount_type: promo.discount_type,
    discount_value: Number(promo.discount_value),
    calculated_discount: discountAmount,
    final_amount: total_amount - discountAmount,
  };
}

async function createPromo({ code, discount_type, discount_value, min_purchase = 0, max_discount = null, quota, valid_until }) {
  const [existing] = await pool.query('SELECT id FROM promos WHERE code = ?', [code.trim().toUpperCase()]);
  if (existing.length > 0) throw new Error('PROMO_CODE_EXISTS');

  const [result] = await pool.query(
    `INSERT INTO promos (code, discount_type, discount_value, min_purchase, max_discount, quota, valid_until) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [code.trim().toUpperCase(), discount_type, discount_value, min_purchase, max_discount || null, quota, valid_until]
  );

  return getPromoById(result.insertId);
}

async function updatePromo(id, { code, discount_type, discount_value, min_purchase, max_discount, quota, valid_until, is_active }) {
  await getPromoById(id);
  await pool.query(
    `UPDATE promos 
     SET code = ?, discount_type = ?, discount_value = ?, min_purchase = ?, max_discount = ?, quota = ?, valid_until = ?, is_active = ? 
     WHERE id = ?`,
    [code.trim().toUpperCase(), discount_type, discount_value, min_purchase, max_discount || null, quota, valid_until, is_active ? 1 : 0, id]
  );

  return getPromoById(id);
}

async function deletePromo(id) {
  await getPromoById(id);
  await pool.query('DELETE FROM promos WHERE id = ?', [id]);
  return true;
}

module.exports = {
  getAllPromos,
  getPromoById,
  validatePromoCode,
  createPromo,
  updatePromo,
  deletePromo,
};
