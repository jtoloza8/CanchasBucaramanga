import CourtSVG from './CourtSVG'

function CourtCard({ tipo, reservas, onReservar }) {
  const esCompleta = tipo === 'completa'
  const nombre     = esCompleta ? 'Cancha Completa' : 'Cancha 3x3'
  const precio     = esCompleta ? 30000 : 15000
  const jugadores  = esCompleta ? '5 vs 5' : '3 vs 3'
  const color      = esCompleta ? '#ea580c' : '#2563eb'
  const bgLight    = esCompleta ? '#fff7ed' : '#eff6ff'
  const borderC    = esCompleta ? '#fed7aa' : '#bfdbfe'

  const hoy   = new Date().toISOString().split('T')[0]
  const ahora = `${String(new Date().getHours()).padStart(2,'0')}:${String(new Date().getMinutes()).padStart(2,'0')}`

  const activas       = reservas.filter(r => r.cancha === tipo && r.estado === 'activa')
  const ocupadaAhora  = activas.some(r => r.fecha === hoy && r.horaInicio <= ahora && r.horaFin > ahora)
  const hoyCount      = activas.filter(r => r.fecha === hoy).length

  const cop = n => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(n)

  return (
    <div style={{ ...s.card, borderTop: `3px solid ${color}` }}>

      <div style={s.top}>
        <div>
          <h3 style={{ ...s.nombre, color }}>{nombre}</h3>
          <p style={s.jugadores}>{jugadores} &nbsp;·&nbsp; {cop(precio)}/hora</p>
        </div>
        <span style={{
          ...s.pill,
          background: ocupadaAhora ? '#fef2f2' : '#f0fdf4',
          color:       ocupadaAhora ? '#dc2626' : '#16a34a',
          border:      `1px solid ${ocupadaAhora ? '#fecaca' : '#bbf7d0'}`,
        }}>
          {ocupadaAhora ? '● En uso' : '● Libre'}
        </span>
      </div>

      {/* Cancha SVG */}
      <div style={{ ...s.svgBox, background: bgLight, border: `1px solid ${borderC}` }}>
        <CourtSVG tipo={tipo} />
      </div>

      {/* Mini stats */}
      <div style={s.stats}>
        <div style={s.stat}>
          <span style={{ ...s.statVal, color }}>{hoyCount}</span>
          <span style={s.statLabel}>hoy</span>
        </div>
        <div style={s.stat}>
          <span style={{ ...s.statVal, color }}>{activas.length}</span>
          <span style={s.statLabel}>totales</span>
        </div>
        <div style={s.stat}>
          <span style={{ ...s.statVal, color, fontSize: '0.85rem' }}>
            {cop(activas.filter(r=>r.fecha===hoy).reduce((s,r)=>s+(r.precio||0),0))}
          </span>
          <span style={s.statLabel}>ingresos hoy</span>
        </div>
      </div>

      <button
        style={{ ...s.btn, background: `linear-gradient(135deg, ${color}, ${color}dd)` }}
        onClick={() => onReservar(tipo)}
      >
        + Reservar {nombre}
      </button>
    </div>
  )
}

const s = {
  card: {
    background: '#ffffff', borderRadius: '14px', padding: '18px',
    boxShadow: '0 2px 16px rgba(0,0,0,0.07)',
    display: 'flex', flexDirection: 'column', gap: '14px',
  },
  top: { display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:'8px' },
  nombre: { fontSize: '1.1rem', fontWeight: '800', marginBottom: '3px' },
  jugadores: { color: '#64748b', fontSize: '0.8rem' },
  pill: { borderRadius:'20px', padding:'4px 12px', fontSize:'0.75rem', fontWeight:'700', whiteSpace:'nowrap' },
  svgBox: { borderRadius: '10px', padding: '10px' },
  stats: {
    display:'grid', gridTemplateColumns:'1fr 1fr 1fr',
    gap:'8px', background:'#f8fafc',
    borderRadius:'8px', padding:'10px',
    border: '1px solid #e2e8f0',
  },
  stat: { textAlign:'center' },
  statVal: { display:'block', fontWeight:'800', fontSize:'1rem', color:'#0f172a' },
  statLabel: { fontSize:'0.65rem', color:'#94a3b8', textTransform:'uppercase', letterSpacing:'0.5px' },
  btn: {
    border:'none', borderRadius:'10px', padding:'12px',
    color:'#fff', fontWeight:'800', fontSize:'0.9rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
  }
}

export default CourtCard
