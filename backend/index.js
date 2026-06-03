const express = require('express')
const cors    = require('cors')
const fs      = require('fs')
const path    = require('path')
const { v4: uuidv4 } = require('uuid')

const app  = express()
const PORT = 3001

const DB_PATH = path.join(__dirname, 'data', 'reservas.json')

// Precio por hora de cada cancha (COP)
const PRECIOS = { completa: 30000, '3x3': 15000 }

app.use(cors())
app.use(express.json())

function leerReservas() {
  if (!fs.existsSync(DB_PATH)) return []
  return JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'))
}

function guardarReservas(reservas) {
  fs.writeFileSync(DB_PATH, JSON.stringify(reservas, null, 2))
}

// Calcula el precio según las horas seleccionadas
function calcularPrecio(cancha, horaInicio, horaFin) {
  const [h1, m1] = horaInicio.split(':').map(Number)
  const [h2, m2] = horaFin.split(':').map(Number)
  const minutos = (h2 * 60 + m2) - (h1 * 60 + m1)
  return Math.ceil(minutos / 60) * (PRECIOS[cancha] || 0)
}

// ── Rutas ─────────────────────────────────────────────────────────────────

// GET /api/reservas — todas las reservas
app.get('/api/reservas', (req, res) => {
  res.json(leerReservas())
})

// GET /api/stats — estadísticas para el dashboard
app.get('/api/stats', (req, res) => {
  const reservas = leerReservas()
  const hoy      = new Date().toISOString().split('T')[0]
  const ahora    = new Date()
  const horaActual = `${String(ahora.getHours()).padStart(2,'0')}:${String(ahora.getMinutes()).padStart(2,'0')}`

  const activas   = reservas.filter(r => r.estado === 'activa')
  const hoyActivas = activas.filter(r => r.fecha === hoy)

  const ingresoHoy   = hoyActivas.reduce((s, r) => s + (r.precio || 0), 0)
  const ingresoTotal = activas.reduce((s, r) => s + (r.precio || 0), 0)

  const ocupadaCompleta = hoyActivas.some(
    r => r.cancha === 'completa' && r.horaInicio <= horaActual && r.horaFin > horaActual
  )
  const ocupada3x3 = hoyActivas.some(
    r => r.cancha === '3x3' && r.horaInicio <= horaActual && r.horaFin > horaActual
  )

  res.json({
    ingresoHoy,
    ingresoTotal,
    reservasHoy:    hoyActivas.length,
    reservasTotales: activas.length,
    canchaCompleta: { ocupada: ocupadaCompleta },
    cancha3x3:      { ocupada: ocupada3x3 },
  })
})

// POST /api/reservas — crea reserva
app.post('/api/reservas', (req, res) => {
  const { cancha, fecha, horaInicio, horaFin, nombre, telefono } = req.body

  if (!cancha || !fecha || !horaInicio || !horaFin || !nombre) {
    return res.status(400).json({ error: 'Faltan campos requeridos.' })
  }

  const reservas = leerReservas()

  const conflicto = reservas.find(r =>
    r.cancha === cancha && r.fecha === fecha && r.estado === 'activa' &&
    horaInicio < r.horaFin && horaFin > r.horaInicio
  )

  if (conflicto) {
    return res.status(409).json({ error: 'La cancha ya está reservada en ese horario.' })
  }

  const precio = calcularPrecio(cancha, horaInicio, horaFin)
  const codigo = uuidv4().split('-')[0].toUpperCase()

  const nueva = {
    id: uuidv4(), codigo, cancha, fecha,
    horaInicio, horaFin, nombre,
    telefono: telefono || '',
    precio, estado: 'activa',
    creadoEn: new Date().toISOString()
  }

  reservas.push(nueva)
  guardarReservas(reservas)
  res.status(201).json(nueva)
})

// DELETE /api/reservas/:id — cancela reserva
app.delete('/api/reservas/:id', (req, res) => {
  const reservas = leerReservas()
  const idx = reservas.findIndex(r => r.id === req.params.id)
  if (idx === -1) return res.status(404).json({ error: 'Reserva no encontrada.' })
  reservas[idx].estado = 'cancelada'
  guardarReservas(reservas)
  res.json({ mensaje: 'Reserva cancelada.' })
})

app.listen(PORT, () => console.log(`Backend corriendo en http://localhost:${PORT}`))
