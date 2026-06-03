function TimelineView({ reservas, fecha }) {
  const INICIO = 6
  const FIN    = 22
  const TOTAL  = FIN - INICIO

  const delDia = reservas.filter(r => r.fecha === fecha && r.estado === 'activa')

  function toDecimal(t) {
    const [h, m] = t.split(':').map(Number)
    return h + m / 60
  }

  const ahora  = new Date()
  const actual = ahora.getHours() + ahora.getMinutes() / 60
  const esHoy  = fecha === new Date().toISOString().split('T')[0]

  return (
    <div style={s.cont}>
      <p style={s.titulo}>Línea de tiempo del día</p>

      <div style={s.track}>
        {/* Reservas */}
        {delDia.map(r => {
          const ini   = Math.max(toDecimal(r.horaInicio), INICIO)
          const fin   = Math.min(toDecimal(r.horaFin), FIN)
          const left  = ((ini - INICIO) / TOTAL) * 100
          const width = ((fin - ini)    / TOTAL) * 100
          const color = r.cancha === 'completa' ? '#ea580c' : '#2563eb'
          const bgL   = r.cancha === 'completa' ? '#fff7ed' : '#eff6ff'

          return (
            <div key={r.id} title={`${r.nombre} · ${r.horaInicio}–${r.horaFin}`} style={{
              position:'absolute', left:`${left}%`, width:`${width}%`,
              top:'5px', bottom:'5px',
              background: bgL, border:`1.5px solid ${color}`,
              borderRadius:'5px', display:'flex', alignItems:'center',
              paddingLeft:'6px', overflow:'hidden', cursor:'default',
            }}>
              <span style={{ fontSize:'0.65rem', color, fontWeight:'700', whiteSpace:'nowrap' }}>
                {r.nombre.split(' ')[0]}
              </span>
            </div>
          )
        })}

        {/* Línea "ahora" */}
        {esHoy && actual >= INICIO && actual <= FIN && (
          <div style={{
            position:'absolute', left:`${((actual-INICIO)/TOTAL)*100}%`,
            top:0, bottom:0, width:'2px', background:'#16a34a', zIndex:10,
          }}>
            <div style={{
              position:'absolute', top:'-18px', left:'-14px',
              background:'#16a34a', borderRadius:'4px',
              padding:'1px 5px', fontSize:'0.6rem', color:'#fff', fontWeight:'700', whiteSpace:'nowrap',
            }}>Ahora</div>
          </div>
        )}
      </div>

      {/* Etiquetas horas */}
      <div style={{ position:'relative', height:'18px', marginTop:'4px' }}>
        {Array.from({length:(FIN-INICIO)/2+1},(_,i)=>INICIO+i*2).map(h => (
          <span key={h} style={{
            position:'absolute', left:`${((h-INICIO)/TOTAL)*100}%`,
            transform:'translateX(-50%)', fontSize:'0.6rem', color:'#94a3b8',
          }}>
            {String(h).padStart(2,'0')}h
          </span>
        ))}
      </div>
    </div>
  )
}

const s = {
  cont: {},
  titulo: { fontSize:'0.72rem', fontWeight:'700', color:'#64748b', letterSpacing:'1px', textTransform:'uppercase', marginBottom:'10px' },
  track: {
    position:'relative', height:'40px',
    background:'#f8fafc', borderRadius:'8px',
    border:'1px solid #e2e8f0',
  },
}

export default TimelineView
