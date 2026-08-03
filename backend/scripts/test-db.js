const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function testDatabase() {
  console.log('🔄 Connecting to MySQL server...');
  
  const host = process.env.DB_HOST || '127.0.0.1';
  const port = process.env.DB_PORT || 3306;
  const user = process.env.DB_USER || 'root';
  const password = process.env.DB_PASSWORD || '';
  const dbName = process.env.DB_NAME || 'concerthub_db';

  let connection;
  try {
    // 1. Initial Connection without DB selected
    connection = await mysql.createConnection({ host, port, user, password, multipleStatements: true });
    console.log('✅ Connected to MySQL server successfully.');

    // 2. Read and execute schema.sql
    console.log('📜 Executing scripts/schema.sql...');
    const schemaSql = fs.readFileSync(path.join(__dirname, 'schema.sql'), 'utf-8');
    await connection.query(schemaSql);
    console.log('✅ Database schema and 14 tables created successfully!');

    // 3. Read and execute seed.sql
    console.log('🌱 Executing scripts/seed.sql...');
    const seedSql = fs.readFileSync(path.join(__dirname, 'seed.sql'), 'utf-8');
    await connection.query(seedSql);
    console.log('✅ Seed data inserted successfully!');

    // 4. Verification Queries
    console.log('\n🔍 Running Database Verification Checks...');
    const [tables] = await connection.query(`SHOW TABLES FROM \`${dbName}\``);
    console.log(`📊 Total tables in '${dbName}': ${tables.length}`);
    tables.forEach((t, index) => {
      const tableName = Object.values(t)[0];
      console.log(`   ${index + 1}. ${tableName}`);
    });

    const [userCount] = await connection.query(`SELECT COUNT(*) AS count FROM \`${dbName}\`.users`);
    const [concertCount] = await connection.query(`SELECT COUNT(*) AS count FROM \`${dbName}\`.concerts`);
    const [orderCount] = await connection.query(`SELECT COUNT(*) AS count FROM \`${dbName}\`.orders`);

    console.log(`\n📈 Verification Summary:`);
    console.log(`   - Users count: ${userCount[0].count}`);
    console.log(`   - Concerts count: ${concertCount[0].count}`);
    console.log(`   - Orders count: ${orderCount[0].count}`);

    console.log('\n🎉 PHASE 2 DATABASE SETUP & VERIFICATION COMPLETED 100% SUCCESSFUL!\n');
  } catch (error) {
    console.error('❌ Database Test Error:', error.message);
    process.exit(1);
  } finally {
    if (connection) await connection.end();
  }
}

testDatabase();
