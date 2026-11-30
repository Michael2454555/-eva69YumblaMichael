import express from 'express';
import cors from 'cors';
import { initDatabase } from './db/database.js';
import { vehiculoController } from './controllers/vehiculoController.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/vehiculos', vehiculoController.crear);
app.get('/vehiculos', vehiculoController.obtenerTodos);

initDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor escuchando en http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('No se pudo inicializar la base de datos:', err);
  });