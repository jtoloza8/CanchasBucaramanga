import CourtSVG from './CourtSVG'

// Tarjeta de cada cancha: muestra la visualización y un botón para reservar
function CourtCard({ tipo, reservasHoy, onReservar }) {
  const esCompleta = tipo === 'completa'
  const nombre     = esCompleta ? 'Cancha Completa' : 'Cancha 3x3'
  const precio     = esCompleta ? '$30.000 / hora' : '$15.000 / hora'
  const jugadores  = esCompleta ? '10 jugadores' : '6 jugadores'
  const color      = esCompleta ? '#f97316' : '#3b82f6'

  return (
    <div style={{ ...s.card, borderTop: `3px solid ${color}` }}>
      <div style={s.topRow}>
        <div>
          <h2 style={{ ...s.nombre, color }}>{nombre}</h2>
          <p style={s.detalle}>👥 {jugadores} &nbsp;|&nbsp; 💰 {precio}</p>
        </div>
        <span style={{ ...s.conteo, background: color + '22', color }}>
          {reservasHoy} reserva{reservasHoy !== 1 ? 's' : ''} hoy
        </span>
      </div>

      {/* Visualización SVG de la cancha */}
      <div style={s.svgWrap}>
        <CourtSVG tipo={tipo} />
      </div>

      <button style={{ ...s.btn, background: color }} onClick={() => onReservar(tipo)}>
        + Reservar {nombre}
      </button>
    </div>
  )
}

const s = {
  card: {
    background: '#1e293b',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    flexWrap: 'wrap',
    gap: '8px',
  },
  nombre: {
    fontSize: '1.25rem',
    fontWeight: '700',
    marginBottom: '4px',
  },
  detalle: {
    color: '#94a3b8',
    fontSize: '0.85rem',
  },
  conteo: {
    borderRadius: '20px',
    padding: '4px 12px',
    fontSize: '0.8rem',
    fontWeight: '700',
    whiteSpace: 'nowrap',
  },
  svgWrap: {
    display: 'flex',
    justifyContent: 'center',
    background: '#0f172a',
    borderRadius: '8px',
    padding: '12px',
  },
  btn: {
    border: 'none',
    borderRadius: '8px',
    padding: '10px',
    color: '#fff',
    fontWeight: '700',
    fontSize: '0.95rem',
    transition: 'opacity 0.2s',
  }
}

export default CourtCard
