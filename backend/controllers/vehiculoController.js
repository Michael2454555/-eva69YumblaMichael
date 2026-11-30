import { vehiculoService } from '../services/vehiculoService.js';

export const vehiculoController = {
  async crear(req, res) {
    try {
      const creado = await vehiculoService.registrarVehiculo(req.body);
      return res.status(201).json(creado);
    } catch (err) {
      const status = err.status || 500;
      return res
        .status(status)
        .json({ error: err.message || 'Error interno del servidor' });
    }
  },

  async obtenerTodos(req, res) {
    try {
      const lista = await vehiculoService.listarVehiculos();
      return res.status(200).json(lista);
    } catch (err) {
      return res
        .status(500)
        .json({ error: 'Error al consultar los vehículos' });
    }
  },
};