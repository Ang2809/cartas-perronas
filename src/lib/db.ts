import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL || "postgresql://neondb_owner:npg_AQm65EULWCdy@ep-misty-brook-a41yvgl9.us-east-1.aws.neon.tech/neondb?sslmode=require",
});

export async function query(text: string, params?: any[]) {
  const start = Date.now();
  const res = await pool.query(text, params);
  const duration = Date.now() - start;
  console.log('executed query', { text, duration, rows: res.rowCount });
  return res;
}

export async function initDb() {
  await query(`
    CREATE TABLE IF NOT EXISTS cards (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      attack INTEGER NOT NULL,
      defense INTEGER NOT NULL,
      photo_url TEXT NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
  
  // Try to alter the table to add the new effect column if it doesn't exist
  try {
    await query(`ALTER TABLE cards ADD COLUMN IF NOT EXISTS effect VARCHAR(50) DEFAULT 'none';`);
  } catch (e) {
    console.error('Column effect already exists or could not be added', e);
  }
}

export interface Card {
  id: number;
  name: string;
  attack: number;
  defense: number;
  photo_url: string;
  effect?: string;
}
