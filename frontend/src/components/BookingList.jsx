import { cancelarReserva } from '../services/api'

// Lista de reservas para la fecha seleccionada
function BookingList({ reservas, fecha, onActualizar }) {

  // Filtra solo las reservas activas del día seleccionado
  const delDia = reservas.filter(r => r.fecha === fecha && r.estado === 'activa')

  async function handleCancelar(id) {
    if (!confirm('¿Cancelar esta reserva?')) return
    try {
      await cancelarReserva(id)
      onActualizar()
    } catch (e) {
      alert('Error al cancelar: ' + e.message)
    }
  }

  return (
    <div style={s.contenedor}>
      <h3 style={s.titulo}>
        Reservas del {formatearFecha(fecha)}
        <span style={s.conteo}>{delDia.length}</span>
      </h3>

      {delDia.length === 0 ? (
        <div style={s.vacio}>
          <p style={s.vacioPrincipal}>Sin reservas para este día</p>
          <p style={s.vacioSub}>Selecciona una cancha para reservar</p>
        </div>
      ) : (
        <div style={s.lista}>
          {/* Ordena por hora de inicio */}
          {[...delDia].sort((a,b) => a.horaInicio.localeCompare(b.horaInicio)).map(r => (
            <div key={r.id} style={{ ...s.item, borderLeft: `3px solid ${r.cancha === 'completa' ? '#f97316' : '#3b82f6'}` }}>
              <div style={s.itemTop}>
                <span style={{ ...s.canchaTag, color: r.cancha === 'completa' ? '#f97316' : '#3b82f6' }}>
                  {r.cancha === 'completa' ? '🏀 Completa' : '⚡ 3x3'}
                </span>
                <span style={s.hora}>{r.horaInicio} – {r.horaFin}</span>
              </div>
              <p style={s.nombre}>{r.nombre}</p>
              {r.telefono && <p style={s.tel}>📞 {r.telefono}</p>}
              <button style={s.btnCancelar} onClick={() => handleCancelar(r.id)}>
                Cancelar
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// Convierte '2025-06-03' en 'mar. 3 jun.'
function formatearFecha(fecha) {
  if (!fecha) return ''
  const d = new Date(fecha + 'T00:00:00')
  return d.toLocaleDateString('es-CO', { weekday: 'short', day: 'numeric', month: 'short' })
}

const s = {
  contenedor: {
    background: '#1e293b',
    borderRadius: '12px',
    padding: '20px',
  },
  titulo: {
    fontSize: '1rem',
    fontWeight: '700',
    color: '#f1f5f9',
    marginBottom: '16px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  conteo: {
    background: '#334155',
    borderRadius: '12px',
    padding: '2px 10px',
    fontSize: '0.8rem',
    color: '#94a3b8',
  },
  vacio: { textAlign: 'center', padding: '30px 0' },
  vacioPrincipal: { color: '#64748b', fontSize: '0.95rem' },
  vacioSub: { color: '#475569', fontSize: '0.8rem', marginTop: '6px' },
  lista: { display: 'flex', flexDirection: 'column', gap: '10px' },
  item: {
    background: '#0f172a',
    borderRadius: '8px',
    padding: '12px 14px',
    position: 'relative',
  },
  itemTop: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '6px',
  },
  canchaTag: { fontWeight: '700', fontSize: '0.85rem' },
  hora: { color: '#94a3b8', fontSize: '0.85rem' },
  nombre: { color: '#f1f5f9', fontWeight: '600', fontSize: '0.9rem' },
  tel: { color: '#64748b', fontSize: '0.8rem', marginTop: '2px' },
  btnCancelar: {
    marginTop: '8px',
    background: 'none',
    border: '1px solid #ef4444',
    color: '#ef4444',
    borderRadius: '6px',
    padding: '4px 12px',
    fontSize: '0.78rem',
    fontWeight: '600',
  }
}

export default BookingList
