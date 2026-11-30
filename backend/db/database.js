import sqlite3 from 'sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, 'vehiculos.sqlite');

export const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error al conectar con SQLite:', err.message);
  }
});

export function initDatabase() {
  return new Promise((resolve, reject) => {
    const sql = `
      CREATE TABLE IF NOT EXISTS vehiculos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        placa TEXT NOT NULL UNIQUE,
        propietario TEXT NOT NULL,
        marca TEXT NOT NULL,
        fabricacion INTEGER NOT NULL,
        valor_comercial REAL NOT NULL,
        impuesto REAL NOT NULL,
        codigo_revision TEXT NOT NULL
      )
    `;
    db.run(sql, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}