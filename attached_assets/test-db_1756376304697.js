
const { Pool } = require('pg');

async function testConnection() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 1,
    connectionTimeoutMillis: 10000
  });

  try {
    console.log('Attempting to connect to database...');
    const client = await pool.connect();
    console.log('Database connection successful!');
    
    // Try a simple query
    const result = await client.query('SELECT NOW()');
    console.log('Query result:', result.rows[0]);
    
    client.release();
    await pool.end();
    console.log('Database test completed successfully');
  } catch (error) {
    console.error('Database connection failed:', error.message);
    await pool.end();
  }
}

testConnection();
