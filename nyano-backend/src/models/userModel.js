import pool from "../config/db.js";
export async function createUsersTable() {
  await pool.query(`
CREATE TABLE IF NOT EXISTS users (
id SERIAL PRIMARY KEY,
name VARCHAR(100) NOT NULL,
email VARCHAR(255) UNIQUE NOT NULL,
username VARCHAR(30) UNIQUE NOT NULL,
phone VARCHAR(20) NOT NULL,
password_hash TEXT NOT NULL,
role VARCHAR(20) NOT NULL DEFAULT 'user'
CHECK (role IN ('admin', 'owner', 'user')),
created_at TIMESTAMP NOT NULL DEFAULT NOW()
)
`);
}

const PUBLIC_COLUMNS = "id, name, email, username, phone, role, created_at";
export async function findByEmail(email) {
  const result = await pool.query("SELECT * FROM users WHERE email = $1", [
    email,
  ]);
  return result.rows[0];
}
export async function findByUsername(username) {
  const result = await pool.query(
    "SELECT * FROM users WHERE LOWER(username) = LOWER($1)",
    [username],
  );
  return result.rows[0];
}
// login screen takes "Username or Email"
export async function findByIdentifier(identifier) {
  const result = await pool.query(
    "SELECT * FROM users WHERE email = LOWER($1) OR LOWER(username) = LOWER($1)",
    [identifier],
  );
  return result.rows[0];
}
export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}
export async function createUser(name, email, username, phone, passwordHash, role) {
  const result = await pool.query(
    `INSERT INTO users (name, email, username, phone, password_hash, role)
VALUES ($1, $2, $3, $4, $5, $6)
RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, username, phone, passwordHash, role],
  );
  return result.rows[0];
}
