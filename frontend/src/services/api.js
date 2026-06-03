// Todas las llamadas al backend Express pasan por aquí

const BASE = '/api'

// Trae todas las reservas
export async function getReservas() {
  const res = await fetch(`${BASE}/reservas`)
  if (!res.ok) throw new Error('Error al obtener reservas')
  return res.json()
}

// Crea una nueva reserva
export async function crearReserva(datos) {
  const res = await fetch(`${BASE}/reservas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos)
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error || 'Error al crear reserva')
  return json
}

// Cancela una reserva por ID
export async function cancelarReserva(id) {
  const res = await fetch(`${BASE}/reservas/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Error al cancelar reserva')
  return res.json()
}
