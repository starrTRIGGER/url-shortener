import pool from "../config/db.js";

const createTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS urls (
      id SERIAL PRIMARY KEY,
      original_url TEXT NOT NULL,
      short_code VARCHAR(10) UNIQUE NOT NULL,
      clicks INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `;

  try {
    await pool.query(query);
    console.log("✅ URLs table ready!");
  } catch (err) {
    console.error("❌ Error creating table:", err.message);
  }
};

export default createTable;