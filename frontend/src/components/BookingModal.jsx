import { useState } from 'react'
import { crearReserva } from '../services/api'

// Modal con formulario para crear una nueva reserva
function BookingModal({ canchaInicial, fechaInicial, onCerrar, onCreada }) {
  const [form, setForm] = useState({
    cancha:     canchaInicial || 'completa',
    fecha:      fechaInicial  || new Date().toISOString().split('T')[0],
    horaInicio: '08:00',
    horaFin:    '09:00',
    nombre:     '',
    telefono:   '',
  })
  const [error,    setError]    = useState('')
  const [cargando, setCargando] = useState(false)

  function handleChange(e) {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')

    // Validación básica en el frontend
    if (form.horaFin <= form.horaInicio) {
      setError('La hora de fin debe ser mayor a la hora de inicio.')
      return
    }

    setCargando(true)
    try {
      // Llama al servicio que hace el fetch POST al backend
      const nueva = await crearReserva(form)
      onCreada(nueva)
      onCerrar()
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    // Fondo oscuro detrás del modal
    <div style={s.overlay} onClick={onCerrar}>
      <div style={s.modal} onClick={e => e.stopPropagation()}>
        <div style={s.header}>
          <h3 style={s.titulo}>Nueva Reserva</h3>
          <button style={s.cerrar} onClick={onCerrar}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={s.form}>
          {/* Selector de cancha */}
          <label style={s.label}>Cancha</label>
          <div style={s.opciones}>
            {['completa', '3x3'].map(c => (
              <label key={c} style={{ ...s.opcion, ...(form.cancha === c ? s.opcionActiva : {}) }}>
                <input
                  type="radio" name="cancha" value={c}
                  checked={form.cancha === c} onChange={handleChange}
                  style={{ display: 'none' }}
                />
                {c === 'completa' ? '🏀 Cancha Completa' : '⚡ Cancha 3x3'}
              </label>
            ))}
          </div>

          <label style={s.label}>Fecha</label>
          <input style={s.input} type="date" name="fecha" value={form.fecha} onChange={handleChange} required />

          <div style={s.dosCols}>
            <div>
              <label style={s.label}>Hora inicio</label>
              <input style={s.input} type="time" name="horaInicio" value={form.horaInicio} onChange={handleChange} required />
            </div>
            <div>
              <label style={s.label}>Hora fin</label>
              <input style={s.input} type="time" name="horaFin" value={form.horaFin} onChange={handleChange} required />
            </div>
          </div>

          <label style={s.label}>Nombre del responsable</label>
          <input style={s.input} type="text" name="nombre" value={form.nombre} onChange={handleChange}
            placeholder="Ej: Carlos Gómez" required />

          <label style={s.label}>Teléfono (opcional)</label>
          <input style={s.input} type="tel" name="telefono" value={form.telefono} onChange={handleChange}
            placeholder="Ej: 3001234567" />

          {error && <p style={s.error}>{error}</p>}

          <button type="submit" style={s.btnSubmit} disabled={cargando}>
            {cargando ? 'Guardando...' : '✔ Confirmar Reserva'}
          </button>
        </form>
      </div>
    </div>
  )
}

const s = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 1000, padding: '16px',
  },
  modal: {
    background: '#1e293b',
    borderRadius: '14px',
    width: '100%',
    maxWidth: '460px',
    overflow: 'hidden',
  },
  header: {
    background: '#0f172a',
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '2px solid #f97316',
  },
  titulo: { color: '#f97316', fontSize: '1.1rem', fontWeight: '700' },
  cerrar: {
    background: 'none', border: 'none',
    color: '#94a3b8', fontSize: '1.2rem',
  },
  form: { padding: '20px', display: 'flex', flexDirection: 'column', gap: '10px' },
  label: { fontSize: '0.8rem', color: '#94a3b8', fontWeight: '600', marginBottom: '2px' },
  input: {
    background: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '8px',
    padding: '9px 12px',
    color: '#f1f5f9',
    fontSize: '0.9rem',
    width: '100%',
    outline: 'none',
  },
  opciones: { display: 'flex', gap: '10px' },
  opcion: {
    flex: 1, textAlign: 'center',
    padding: '9px',
    borderRadius: '8px',
    border: '1px solid #334155',
    cursor: 'pointer',
    fontSize: '0.85rem',
    color: '#94a3b8',
    userSelect: 'none',
  },
  opcionActiva: {
    border: '1px solid #f97316',
    color: '#f97316',
    background: '#f9731611',
  },
  dosCols: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' },
  error: { color: '#f87171', fontSize: '0.85rem', background: '#7f1d1d22', padding: '8px 12px', borderRadius: '6px' },
  btnSubmit: {
    background: '#f97316', border: 'none',
    borderRadius: '8px', padding: '12px',
    color: '#fff', fontWeight: '700',
    fontSize: '0.95rem', marginTop: '4px',
  }
}

export default BookingModal
