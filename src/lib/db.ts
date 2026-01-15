import mysql from "mysql2/promise";
import { drizzle } from "drizzle-orm/mysql2";

// Debug helper to log clean errors
function logDbError(err: any) {
  console.error("🔴 MySQL Connection Error:");
  console.error("Message:", err.message);
  console.error("Code:", err.code);
  console.error("Errno:", err.errno);
  console.error("SQL State:", err.sqlState);
  console.error("Fatal:", err.fatal);
}

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  waitForConnections: true,
  port: Number(process.env.DB_PORT),
  connectionLimit: 5,
  idleTimeout: 10000,
  connectTimeout: 10000, // 10 sec timeout, logs ETIMEDOUT
});

// Immediately test the connection when the server starts
(async () => {
  console.log("⏳ Testing MySQL connection…");

  try {
    const conn = await pool.getConnection();
    console.log("🟢 MySQL Connected Successfully!");
    conn.release();
  } catch (err: any) {
    logDbError(err);
    console.error("❌ Failed to connect to MySQL. Exiting process.",err);
  }
})();

export const db = drizzle(pool);
