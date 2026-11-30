import { db } from '../db/database.js';

export const vehiculoRepository = {
  findByPlaca(placa) {
    return new Promise((resolve, reject) => {
      db.get(
        'SELECT * FROM vehiculos WHERE placa = ?',
        [placa],
        (err, row) => {
          if (err) reject(err);
          else resolve(row || null);
        }
      );
    });
  },

  create(vehiculo) {
    return new Promise((resolve, reject) => {
      const sql = `
        INSERT INTO vehiculos
          (placa, propietario, marca, fabricacion, valor_comercial, impuesto, codigo_revision)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `;
      const params = [
        vehiculo.placa,
        vehiculo.propietario,
        vehiculo.marca,
        vehiculo.fabricacion,
        vehiculo.valor_comercial,
        vehiculo.impuesto,
        vehiculo.codigo_revision,
      ];

      db.run(sql, params, function (err) {
        if (err) {
          reject(err);
        } else {
          resolve({
            id: this.lastID,
            ...vehiculo,
          });
        }
      });
    });
  },

  findAll() {
    return new Promise((resolve, reject) => {
      db.all('SELECT * FROM vehiculos ORDER BY id DESC', [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  },
};