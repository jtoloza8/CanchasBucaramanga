import CourtSVG from './CourtSVG'

function CourtCard({ tipo, reservas, onReservar }) {
  const esCompleta = tipo === 'completa'
  const nombre     = esCompleta ? 'Cancha Completa' : 'Cancha 3x3'
  const precio     = esCompleta ? 30000 : 15000
  const jugadores  = esCompleta ? '5 vs 5' : '3 vs 3'
  const color      = esCompleta ? '#f97316' : '#3b82f6'

  const hoy        = new Date().toISOString().split('T')[0]
  const ahora      = `${String(new Date().getHours()).padStart(2,'0')}:${String(new Date().getMinutes()).padStart(2,'0')}`

  const activas    = reservas.filter(r => r.cancha === tipo && r.estado === 'activa')
  const ocupadaAhora = activas.some(r => r.fecha === hoy && r.horaInicio <= ahora && r.horaFin > ahora)
  const hoyCount   = activas.filter(r => r.fecha === hoy).length

  const cop = n => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0 }).format(n)

  return (
    <div style={{ ...s.card, borderTop: `3px solid ${color}` }}>

      {/* Encabezado */}
      <div style={s.top}>
        <div>
          <h3 style={{ ...s.nombre, color }}>{nombre}</h3>
          <p style={s.jugadores}>{jugadores} &nbsp;·&nbsp; {cop(precio)}/hora</p>
        </div>
        <span style={{
          ...s.estadoPill,
          background: ocupadaAhora ? '#7f1d1d' : '#14532d',
          color:       ocupadaAhora ? '#fca5a5' : '#4ade80',
          border:      `1px solid ${ocupadaAhora ? '#ef4444' : '#22c55e'}`,
        }}>
          {ocupadaAhora ? '● En uso' : '● Libre'}
        </span>
      </div>

      {/* Visualización de la cancha */}
      <div style={s.svgBox}>
        <CourtSVG tipo={tipo} />
      </div>

      {/* Mini stats */}
      <div style={s.miniStats}>
        <div style={s.miniStat}>
          <span style={s.miniVal}>{hoyCount}</span>
          <span style={s.miniLabel}>hoy</span>
        </div>
        <div style={s.miniStat}>
          <span style={s.miniVal}>{activas.length}</span>
          <span style={s.miniLabel}>totales</span>
        </div>
        <div style={s.miniStat}>
          <span style={{ ...s.miniVal, color }}>
            {cop(activas.filter(r => r.fecha === hoy).reduce((s, r) => s + (r.precio || 0), 0))}
          </span>
          <span style={s.miniLabel}>ingresos hoy</span>
        </div>
      </div>

      {/* Botón */}
      <button
        style={{ ...s.btn, background: `linear-gradient(135deg, ${color}, ${color}cc)` }}
        onClick={() => onReservar(tipo)}
      >
        + Reservar {esCompleta ? 'Cancha Completa' : 'Cancha 3x3'}
      </button>
    </div>
  )
}

const s = {
  card: {
    background: 'linear-gradient(160deg, #162032 0%, #111927 100%)',
    borderRadius: '14px',
    padding: '20px',
    display: 'flex', flexDirection: 'column', gap: '14px',
    boxShadow: '0 4px 24px rgba(0,0,0,0.3)',
  },
  top: {
    display: 'flex', justifyContent: 'space-between',
    alignItems: 'flex-start', gap: '8px',
  },
  nombre: { fontSize: '1.15rem', fontWeight: '800', marginBottom: '3px' },
  jugadores: { color: '#5a7499', fontSize: '0.8rem' },
  estadoPill: {
    borderRadius: '20px', padding: '4px 12px',
    fontSize: '0.78rem', fontWeight: '700', whiteSpace: 'nowrap',
  },
  svgBox: {
    background: 'rgba(0,0,0,0.3)',
    borderRadius: '10px', padding: '10px',
    border: '1px solid #1e3050',
  },
  miniStats: {
    display: 'grid', gridTemplateColumns: '1fr 1fr 1fr',
    gap: '8px', background: '#0f1929',
    borderRadius: '8px', padding: '10px',
  },
  miniStat: { textAlign: 'center' },
  miniVal: { display: 'block', fontWeight: '800', fontSize: '1rem', color: '#f0f6ff' },
  miniLabel: { fontSize: '0.68rem', color: '#5a7499', textTransform: 'uppercase', letterSpacing: '0.5px' },
  btn: {
    border: 'none', borderRadius: '10px', padding: '12px',
    color: '#fff', fontWeight: '800', fontSize: '0.9rem',
    letterSpacing: '0.3px',
    boxShadow: '0 4px 14px rgba(0,0,0,0.3)',
    transition: 'opacity 0.2s',
  }
}

export default CourtCard
