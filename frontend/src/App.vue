<script setup>
import { ref, onMounted } from 'vue'

const API_URL = 'http://localhost:3000/vehiculos'

const vehiculos = ref([])
const errorMsg = ref('')
const cargando = ref(false)

const form = ref({
  placa: '',
  propietario: '',
  marca: '',
  fabricacion: '',
  valor_comercial: ''
})

async function obtenerVehiculos() {
  try {
    const res = await fetch(API_URL)
    const data = await res.json()
    if (!res.ok) {
      errorMsg.value = data.error || 'No se pudo cargar el listado.'
      return
    }
    vehiculos.value = data
  } catch {
    errorMsg.value = 'Error de conexión con el servidor.'
  }
}

async function registrarVehiculo() {
  errorMsg.value = ''
  cargando.value = true

  try {
    const payload = {
      placa: form.value.placa,
      propietario: form.value.propietario,
      marca: form.value.marca,
      fabricacion: Number(form.value.fabricacion),
      valor_comercial: Number(form.value.valor_comercial)
    }

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })

    const data = await res.json()

    if (!res.ok) {
      errorMsg.value = data.error || 'Error al registrar el vehículo.'
      return
    }

    form.value = {
      placa: '',
      propietario: '',
      marca: '',
      fabricacion: '',
      valor_comercial: ''
    }

    await obtenerVehiculos()
  } catch {
    errorMsg.value = 'No se pudo comunicar con la API.'
  } finally {
    cargando.value = false
  }
}

onMounted(obtenerVehiculos)
</script>

<template>
  <main class="contenedor">
    <h1>Sistema de Matrícula Vehicular</h1>

    <form @submit.prevent="registrarVehiculo" class="formulario">
      <input v-model="form.placa" type="text" placeholder="Placa (ej. ABC-123)" required />
      <input v-model="form.propietario" type="text" placeholder="Propietario" required />
      <input v-model="form.marca" type="text" placeholder="Marca" required />
      <input v-model="form.fabricacion" type="number" placeholder="Año fabricación" required />
      <input v-model="form.valor_comercial" type="number" step="0.01" placeholder="Valor comercial" required />
      <button type="submit" :disabled="cargando">
        {{ cargando ? 'Registrando...' : 'Registrar vehículo' }}
      </button>
    </form>

    <p v-if="errorMsg" class="error">{{ errorMsg }}</p>

    <h2>Vehículos registrados</h2>
    <table class="tabla">
      <thead>
        <tr>
          <th>Placa</th>
          <th>Propietario</th>
          <th>Marca</th>
          <th>Fabricación</th>
          <th>Valor comercial</th>
          <th>Impuesto</th>
          <th>Código revisión</th>
          <th>Alerta</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="v in vehiculos"
          :key="v.id ?? v.placa"
          :class="{ 'alerta-impuesto': Number(v.impuesto) > 500 }"
        >
          <td>{{ v.placa }}</td>
          <td>{{ v.propietario }}</td>
          <td>{{ v.marca }}</td>
          <td>{{ v.fabricacion }}</td>
          <td>${{ Number(v.valor_comercial).toFixed(2) }}</td>
          <td>${{ Number(v.impuesto).toFixed(2) }}</td>
          <td>{{ v.codigo_revision }}</td>
          <td>
            <span v-if="Number(v.impuesto) > 500" class="texto-alerta">
              ⚠️ Impuesto mayor a USD 500
            </span>
            <span v-else>—</span>
          </td>
        </tr>
      </tbody>
    </table>
  </main>
</template>

<style scoped>
.contenedor {
  max-width: 960px;
  margin: 2rem auto;
  font-family: Arial, sans-serif;
}
.formulario {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
.formulario input,
.formulario button {
  padding: 0.5rem;
}
.error {
  color: #b91c1c;
  font-weight: bold;
  margin-bottom: 1rem;
}
.tabla {
  width: 100%;
  border-collapse: collapse;
}
.tabla th,
.tabla td {
  border: 1px solid #cbd5e1;
  padding: 0.5rem;
  text-align: left;
}
.alerta-impuesto {
  border: 2px solid #f97316;
  background-color: #fff7ed;
}
.texto-alerta {
  color: #c2410c;
  font-weight: bold;
}
</style>