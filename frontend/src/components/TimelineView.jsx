// Vista de línea de tiempo: muestra las reservas del día como bloques por hora
function TimelineView({ reservas, fecha }) {
  const INICIO = 6   // 6am
  const FIN    = 22  // 10pm
  const TOTAL  = FIN - INICIO

  const delDia = reservas.filter(r => r.fecha === fecha && r.estado === 'activa')

  // Convierte 'HH:MM' en horas decimales (ej. '10:30' → 10.5)
  function toDecimal(t) {
    const [h, m] = t.split(':').map(Number)
    return h + m / 60
  }

  const horaActualDecimal = (() => {
    const n = new Date()
    return n.getHours() + n.getMinutes() / 60
  })()

  const esHoy = fecha === new Date().toISOString().split('T')[0]

  return (
    <div style={s.contenedor}>
      <p style={s.titulo}>Línea de tiempo</p>

      <div style={s.track}>
        {/* Bloques de reservas */}
        {delDia.map(r => {
          const ini  = Math.max(toDecimal(r.horaInicio), INICIO)
          const fin  = Math.min(toDecimal(r.horaFin),   FIN)
          const left  = ((ini - INICIO) / TOTAL) * 100
          const width = ((fin - ini)    / TOTAL) * 100
          const color = r.cancha === 'completa' ? '#f97316' : '#3b82f6'

          return (
            <div
              key={r.id}
              title={`${r.nombre} | ${r.horaInicio}–${r.horaFin}`}
              style={{
                position: 'absolute',
                left:   `${left}%`,
                width:  `${width}%`,
                top: '4px', bottom: '4px',
                background: color + 'cc',
                border: `1px solid ${color}`,
                borderRadius: '4px',
                display: 'flex', alignItems: 'center',
                paddingLeft: '6px',
                overflow: 'hidden',
                cursor: 'default',
              }}
            >
              <span style={{ fontSize: '0.65rem', color: '#fff', whiteSpace: 'nowrap', fontWeight: '600' }}>
                {r.nombre.split(' ')[0]}
              </span>
            </div>
          )
        })}

        {/* Línea de hora actual */}
        {esHoy && horaActualDecimal >= INICIO && horaActualDecimal <= FIN && (
          <div style={{
            position: 'absolute',
            left: `${((horaActualDecimal - INICIO) / TOTAL) * 100}%`,
            top: 0, bottom: 0,
            width: '2px',
            background: '#22c55e',
            zIndex: 10,
          }}>
            <div style={{
              position: 'absolute', top: '-16px', left: '-14px',
              background: '#22c55e', borderRadius: '4px',
              padding: '1px 5px', fontSize: '0.62rem', color: '#fff', fontWeight: '700',
              whiteSpace: 'nowrap',
            }}>
              Ahora
            </div>
          </div>
        )}
      </div>

      {/* Etiquetas de horas */}
      <div style={s.etiquetas}>
        {Array.from({ length: (FIN - INICIO) / 2 + 1 }, (_, i) => INICIO + i * 2).map(h => (
          <span key={h} style={{ ...s.etiqueta, left: `${((h - INICIO) / TOTAL) * 100}%` }}>
            {String(h).padStart(2,'0')}:00
          </span>
        ))}
      </div>
    </div>
  )
}

const s = {
  contenedor: { marginBottom: '16px' },
  titulo: {
    fontSize: '0.72rem', fontWeight: '700', color: '#5a7499',
    letterSpacing: '1.2px', textTransform: 'uppercase', marginBottom: '10px',
  },
  track: {
    position: 'relative',
    height: '36px',
    background: '#0f1929',
    borderRadius: '6px',
    border: '1px solid #1e3050',
  },
  etiquetas: {
    position: 'relative',
    height: '18px',
    marginTop: '4px',
  },
  etiqueta: {
    position: 'absolute',
    transform: 'translateX(-50%)',
    fontSize: '0.62rem',
    color: '#5a7499',
  }
}

export default TimelineView
