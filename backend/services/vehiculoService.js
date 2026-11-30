import { vehiculoRepository } from '../repositories/VehiculoRepository.js';

function calcularImpuesto(valorComercial, fabricacion, marca) {
  let impuesto = valorComercial * 0.025;

  if (fabricacion < 2010) {
    impuesto += impuesto * 0.1;
  }

  const marcaLimpia = marca.trim();
  if (marcaLimpia.length > 0 && /^[aeiouáéíóú]/i.test(marcaLimpia[0])) {
    impuesto -= 30;
  }

  if (impuesto < 0) {
    impuesto = 0;
  }

  return Number(impuesto.toFixed(2));
}

function generarCodigoRevision(placa, propietario, fabricacion) {
  const prefijoPlaca = placa.slice(0, 3);
  const longitudPropietario = propietario.replace(/^\s+|\s+$/g, '').length;
  const ultimoDigitoAnio = String(fabricacion).slice(-1);
  return `${prefijoPlaca}${longitudPropietario}${ultimoDigitoAnio}`;
}

export const vehiculoService = {
  async registrarVehiculo(data) {
    const placa = typeof data.placa === 'string' ? data.placa.trim() : '';
    const propietario =
      typeof data.propietario === 'string' ? data.propietario : '';
    const marca = typeof data.marca === 'string' ? data.marca.trim() : '';
    const fabricacion = Number(data.fabricacion);
    const valorComercial = Number(data.valor_comercial);

    if (!placa || placa.length < 4 || placa[3] !== '-') {
      const error = new Error(
        'La placa debe contener un guion en la cuarta posición.'
      );
      error.status = 400;
      throw error;
    }

    if (!propietario.trim()) {
      const error = new Error('El nombre del propietario es obligatorio.');
      error.status = 400;
      throw error;
    }

    if (!marca) {
      const error = new Error('La marca es obligatoria.');
      error.status = 400;
      throw error;
    }

    if (!Number.isInteger(fabricacion) || fabricacion <= 0) {
      const error = new Error(
        'El año de fabricación debe ser un entero válido.'
      );
      error.status = 400;
      throw error;
    }

    if (Number.isNaN(valorComercial) || valorComercial < 0) {
      const error = new Error(
        'El valor comercial debe ser un número no negativo.'
      );
      error.status = 400;
      throw error;
    }

    const existente = await vehiculoRepository.findByPlaca(placa);
    if (existente) {
      const error = new Error('Ya existe un vehículo registrado con esa placa.');
      error.status = 409;
      throw error;
    }

    const impuesto = calcularImpuesto(valorComercial, fabricacion, marca);
    const codigo_revision = generarCodigoRevision(
      placa,
      propietario,
      fabricacion
    );

    return vehiculoRepository.create({
      placa,
      propietario,
      marca,
      fabricacion,
      valor_comercial: valorComercial,
      impuesto,
      codigo_revision,
    });
  },

  async listarVehiculos() {
    return vehiculoRepository.findAll();
  },
};