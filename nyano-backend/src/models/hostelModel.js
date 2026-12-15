import pool from "../config/db.js";

const COLUMNS = "id, name, area, price";

export async function createHostelsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS hostels (
      id SERIAL PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      area VARCHAR(100) NOT NULL,
      price NUMERIC(10, 2) NOT NULL CHECK (price > 0),
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function seedHostels() {
  await pool.query(
    `INSERT INTO hostels (name, area, price)
     SELECT seed.name, seed.area, seed.price
     FROM (VALUES
       ('Green Valley Hostel', 'Baneshwor', 6000),
       ('Sunrise Hostel', 'Koteshwor', 4500),
       ('Himalayan Boys Hostel', 'Kalanki', 5000),
       ('City Girls Hostel', 'Baneshwor', 7000)
     ) AS seed(name, area, price)
     WHERE NOT EXISTS (SELECT 1 FROM hostels)`
  );
}

export async function findAll(area) {
  const result = area
    ? await pool.query(
        `SELECT ${COLUMNS} FROM hostels WHERE LOWER(area) = LOWER($1) ORDER BY id`,
        [area],
      )
    : await pool.query(`SELECT ${COLUMNS} FROM hostels ORDER BY id`);
  return result.rows;
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${COLUMNS} FROM hostels WHERE id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function create(name, area, price) {
  const result = await pool.query(
    `INSERT INTO hostels (name, area, price) VALUES ($1, $2, $3) RETURNING ${COLUMNS}`,
    [name, area, price],
  );
  return result.rows[0];
}

export async function update(id, name, area, price) {
  const result = await pool.query(
    `UPDATE hostels SET name = $2, area = $3, price = $4 WHERE id = $1 RETURNING ${COLUMNS}`,
    [id, name, area, price],
  );
  return result.rows[0];
}

export async function remove(id) {
  const result = await pool.query(
    `DELETE FROM hostels WHERE id = $1 RETURNING ${COLUMNS}`,
    [id],
  );
  return result.rows[0];
}
