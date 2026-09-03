import pg from "pg";

// pg exports a namespace, not the Pool class directly, hence the destructure
const { Pool } = pg;

// shared connection pool — imported once and reused by every controller,
// rather than opening a new DB connection per request
export const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
