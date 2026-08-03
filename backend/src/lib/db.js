const mysql = require('mysql2/promise');

// Singleton pattern for MySQL connection pool (prevents Next.js HMR connection leaks)
let pool;

const poolConfig = {
  host: process.env.DB_HOST || '127.0.0.1',
  port: parseInt(process.env.DB_PORT || '3306', 10),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'concerthub_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
};

if (process.env.NODE_ENV === 'production') {
  pool = mysql.createPool(poolConfig);
} else {
  if (!global.mysqlPool) {
    global.mysqlPool = mysql.createPool(poolConfig);
  }
  pool = global.mysqlPool;
}

// Auto-migration for schema setup (runs once)
if (!global.hasRunDbMigration) {
  global.hasRunDbMigration = true;

  (async () => {
    try {
      // 1. Ensure users table exists
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id INT AUTO_INCREMENT PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          email VARCHAR(100) NOT NULL UNIQUE,
          password VARCHAR(255) NOT NULL,
          phone VARCHAR(20) DEFAULT NULL,
          role ENUM('CUSTOMER', 'ADMIN') DEFAULT 'CUSTOMER',
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
          INDEX idx_users_email (email),
          INDEX idx_users_role (role)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);

      // 2. Seed default admin & customer if users table is empty
      const [userRows] = await pool.query('SELECT COUNT(*) as count FROM users');
      if (userRows[0].count === 0) {
        const defaultHash = '$2b$10$nThyShdFKUKY9QcadCIHTe3AHYa3daftTdyfE2rqZsMBdkEL2IYh.'; // password123
        await pool.query(`
          INSERT INTO users (id, name, email, password, phone, role) VALUES
          (1, 'Administrator ConcertHub', 'admin@concerthub.com', '${defaultHash}', '081234567890', 'ADMIN'),
          (2, 'Budi Santoso', 'budi@gmail.com', '${defaultHash}', '081298765432', 'CUSTOMER'),
          (3, 'Siti Rahma', 'siti@gmail.com', '${defaultHash}', '081311223344', 'CUSTOMER');
        `);
      }

      // 3. Modify text columns to allow long URLs and base64 images
      try {
        await pool.query('ALTER TABLE concerts MODIFY banner_url TEXT NOT NULL');
        await pool.query('ALTER TABLE artists MODIFY photo_url TEXT DEFAULT NULL');
        await pool.query('ALTER TABLE payment_proofs MODIFY image_url TEXT NOT NULL');
      } catch (e) {}

      // 4. Ensure chat_messages table exists
      await pool.query(`
        CREATE TABLE IF NOT EXISTS chat_messages (
          id INT AUTO_INCREMENT PRIMARY KEY,
          user_id INT NOT NULL,
          sender_id INT NOT NULL,
          message TEXT NOT NULL,
          is_admin_reply BOOLEAN DEFAULT FALSE,
          is_read BOOLEAN DEFAULT FALSE,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
          FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
          FOREIGN KEY (sender_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
          INDEX idx_cm_user (user_id),
          INDEX idx_cm_read (is_read)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
      `);
    } catch (err) {
      console.error('DB Migration Auto-Setup Note:', err.message);
    }
  })();
}

module.exports = pool;
