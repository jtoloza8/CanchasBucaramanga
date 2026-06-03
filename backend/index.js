const express = require('express')
const cors    = require('cors')
const fs      = require('fs')
const path    = require('path')
const { v4: uuidv4 } = require('uuid')

const app  = express()
const PORT = 3001

// Ruta al archivo donde se guardan las reservas
const DB_PATH = path.join(__dirname, 'data', 'reservas.json')

// Middleware: permite peticiones desde el frontend y parsea JSON
app.use(cors())
app.use(express.json())

// ── Helpers para leer y escribir el archivo de datos ──────────────────────

// Lee todas las reservas del archivo JSON
function leerReservas() {
  if (!fs.existsSync(DB_PATH)) return []
  const contenido = fs.readFileSync(DB_PATH, 'utf-8')
  return JSON.parse(contenido)
}

// Guarda el array de reservas en el archivo JSON
function guardarReservas(reservas) {
  fs.writeFileSync(DB_PATH, JSON.stringify(reservas, null, 2))
}

// ── Rutas de la API ───────────────────────────────────────────────────────

// GET /api/reservas — devuelve todas las reservas
app.get('/api/reservas', (req, res) => {
  const reservas = leerReservas()
  res.json(reservas)
})

// GET /api/reservas/:fecha — devuelve reservas de una fecha específica
app.get('/api/reservas/:fecha', (req, res) => {
  const { fecha } = req.params
  const reservas  = leerReservas()
  const filtradas = reservas.filter(r => r.fecha === fecha)
  res.json(filtradas)
})

// POST /api/reservas — crea una nueva reserva
app.post('/api/reservas', (req, res) => {
  const { cancha, fecha, horaInicio, horaFin, nombre, telefono } = req.body

  // Validación básica: todos los campos son requeridos
  if (!cancha || !fecha || !horaInicio || !horaFin || !nombre) {
    return res.status(400).json({ error: 'Faltan campos requeridos.' })
  }

  const reservas = leerReservas()

  // Verifica si ya existe una reserva en ese horario para esa cancha
  const conflicto = reservas.find(r =>
    r.cancha === cancha &&
    r.fecha  === fecha  &&
    r.estado === 'activa' &&
    horaInicio < r.horaFin &&
    horaFin    > r.horaInicio
  )

  if (conflicto) {
    return res.status(409).json({ error: 'La cancha ya está reservada en ese horario.' })
  }

  const nueva = {
    id: uuidv4(),
    cancha,
    fecha,
    horaInicio,
    horaFin,
    nombre,
    telefono: telefono || '',
    estado: 'activa',
    creadoEn: new Date().toISOString()
  }

  reservas.push(nueva)
  guardarReservas(reservas)

  res.status(201).json(nueva)
})

// DELETE /api/reservas/:id — cancela una reserva (cambia estado a cancelada)
app.delete('/api/reservas/:id', (req, res) => {
  const { id } = req.params
  const reservas = leerReservas()
  const indice   = reservas.findIndex(r => r.id === id)

  if (indice === -1) {
    return res.status(404).json({ error: 'Reserva no encontrada.' })
  }

  reservas[indice].estado = 'cancelada'
  guardarReservas(reservas)

  res.json({ mensaje: 'Reserva cancelada correctamente.' })
})

// Inicia el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
