const BASE = '/api'

export async function getReservas() {
  const res = await fetch(`${BASE}/reservas`)
  if (!res.ok) throw new Error('Error al obtener reservas')
  return res.json()
}

export async function getStats() {
  const res = await fetch(`${BASE}/stats`)
  if (!res.ok) throw new Error('Error al obtener estadísticas')
  return res.json()
}

export async function crearReserva(datos) {
  const res = await fetch(`${BASE}/reservas`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(datos),
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error || 'Error al crear reserva')
  return json
}

export async function cancelarReserva(id) {
  const res = await fetch(`${BASE}/reservas/${id}`, { method: 'DELETE' })
  if (!res.ok) throw new Error('Error al cancelar reserva')
  return res.json()
}
