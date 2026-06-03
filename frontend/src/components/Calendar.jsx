import { useState } from 'react'

function Calendar({ reservas, fechaSeleccionada, onSeleccionarFecha }) {
  const hoy = new Date()
  const [anio, setAnio] = useState(hoy.getFullYear())
  const [mes,  setMes]  = useState(hoy.getMonth())

  const DIAS  = ['D','L','M','X','J','V','S']
  const MESES = ['Enero','Febrero','Marzo','Abril','Mayo','Junio',
                 'Julio','Agosto','Sep.','Oct.','Nov.','Dic.']

  const primerDia = new Date(anio, mes, 1).getDay()
  const totalDias = new Date(anio, mes + 1, 0).getDate()

  // Mapa: fecha → { completa: N, '3x3': N }
  const mapa = {}
  reservas.filter(r => r.estado === 'activa').forEach(r => {
    const [y, m2, d] = r.fecha.split('-')
    if (Number(y) === anio && Number(m2) === mes + 1) {
      if (!mapa[r.fecha]) mapa[r.fecha] = { completa: 0, '3x3': 0 }
      mapa[r.fecha][r.cancha]++
    }
  })

  function fmt(d) {
    return `${anio}-${String(mes+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`
  }

  const hoyStr = `${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}`

  const celdas = [...Array(primerDia).fill(null), ...Array.from({length: totalDias},(_,i)=>i+1)]

  function ant() { mes === 0 ? (setMes(11), setAnio(a=>a-1)) : setMes(m=>m-1) }
  function sig() { mes ===11 ? (setMes(0),  setAnio(a=>a+1)) : setMes(m=>m+1) }

  return (
    <div style={s.box}>
      {/* Nav mes */}
      <div style={s.nav}>
        <button style={s.navBtn} onClick={ant}>‹</button>
        <span style={s.mesLabel}>{MESES[mes]} {anio}</span>
        <button style={s.navBtn} onClick={sig}>›</button>
      </div>

      {/* Días semana */}
      <div style={s.grid7}>
        {DIAS.map(d => <div key={d} style={s.dSemana}>{d}</div>)}
      </div>

      {/* Celdas */}
      <div style={s.grid7}>
        {celdas.map((dia, i) => {
          if (!dia) return <div key={`e${i}`}/>
          const fecha  = fmt(dia)
          const info   = mapa[fecha]
          const esHoy  = fecha === hoyStr
          const selec  = fecha === fechaSeleccionada

          return (
            <div
              key={dia}
              onClick={() => onSeleccionarFecha(fecha)}
              style={{
                ...s.celda,
                background: selec ? '#f97316' : esHoy ? '#1e3a5f' : 'transparent',
                border: selec ? '1px solid #f97316' : esHoy ? '1px solid #3b82f6' : '1px solid transparent',
                color: selec ? '#fff' : '#f0f6ff',
                fontWeight: selec || esHoy ? '700' : '400',
              }}
            >
              {dia}
              {/* Puntos de reservas por cancha */}
              {info && (
                <div style={s.puntos}>
                  {info.completa > 0 && <span style={{...s.punto, background:'#f97316'}}/>}
                  {info['3x3']   > 0 && <span style={{...s.punto, background:'#3b82f6'}}/>}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Leyenda */}
      <div style={s.leyenda}>
        <span style={s.leyItem}><span style={{...s.lDot, background:'#f97316'}}/> Completa</span>
        <span style={s.leyItem}><span style={{...s.lDot, background:'#3b82f6'}}/> 3x3</span>
        <span style={s.leyItem}><span style={{...s.lDot, background:'#1e3a5f', border:'1px solid #3b82f6'}}/> Hoy</span>
      </div>
    </div>
  )
}

const s = {
  box: { background: '#162032', borderRadius: '14px', padding: '20px' },
  nav: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'14px' },
  navBtn: {
    background:'#1e3050', border:'none', color:'#f0f6ff',
    fontSize:'1.3rem', borderRadius:'6px', width:'30px', height:'30px',
    display:'flex', alignItems:'center', justifyContent:'center',
  },
  mesLabel: { fontWeight:'700', fontSize:'0.95rem', color:'#f0f6ff' },
  grid7: { display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:'3px', marginBottom:'3px' },
  dSemana: { textAlign:'center', fontSize:'0.68rem', color:'#5a7499', padding:'4px 0', fontWeight:'700' },
  celda: {
    textAlign:'center', padding:'7px 2px 4px',
    borderRadius:'6px', fontSize:'0.82rem',
    cursor:'pointer', position:'relative',
    userSelect:'none', minHeight:'34px',
  },
  puntos: {
    display:'flex', justifyContent:'center', gap:'2px',
    position:'absolute', bottom:'3px', left:0, right:0,
  },
  punto: { width:'5px', height:'5px', borderRadius:'50%', display:'inline-block' },
  leyenda: { display:'flex', gap:'14px', marginTop:'12px', flexWrap:'wrap' },
  leyItem: { display:'flex', alignItems:'center', gap:'5px', fontSize:'0.72rem', color:'#5a7499' },
  lDot: { width:'8px', height:'8px', borderRadius:'50%', display:'inline-block', flexShrink:0 },
}

export default Calendar
