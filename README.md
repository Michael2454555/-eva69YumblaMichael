# Sistema de Matrícula Vehicular

Aplicación web para registrar y consultar vehículos con arquitectura en capas, backend en Node.js, base de datos local SQLite y frontend en Vue 3 consumiendo la API mediante fetch y JSON.


## Comandos de ejecución

### 1. Backend 

```bash
cd backend
npm install
npm start
```

El servidor inicia en `http://localhost:3000` y expone:

- `POST /vehiculos`
- `GET /vehiculos`

### 2. Frontend 

En otra terminal:

```bash
cd frontend
npm install
npm run dev
```

La interfaz web queda disponible en `http://localhost:5173`.

## Resultados de pruebas

1. **Cálculo de impuesto y código de revisión:**
   - **Resultado (`POST /vehiculos` → `201`):** `impuesto: 245.00` y `codigo_revision: "ABC99"`.

2. **Validación de guion en la cuarta posición:**
   - **Resultado (`400`):** rechazado sin guardar datos (`"La placa debe contener un guion en la cuarta posición."`).

3. **Validación de placa duplicada:**
   - **Resultado (`409`):** rechazado sin guardar datos (`"Ya existe un vehículo registrado con esa placa."`).

4. **Listado sin recargar y alerta cuando `impuesto > 500`:**
   - **Resultado:** el listado se actualiza mediante `GET /vehiculos` sin recargar la página y la fila con impuesto mayor a USD 500 se muestra con borde naranja, ícono y texto de advertencia ⚠️ Impuesto mayor a USD 500.

---

