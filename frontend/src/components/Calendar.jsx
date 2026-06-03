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

  const mapa = {}
  reservas.filter(r => r.estado === 'activa').forEach(r => {
    const [y, m2] = r.fecha.split('-').map(Number)
    if (y === anio && m2 === mes + 1) {
      if (!mapa[r.fecha]) mapa[r.fecha] = { completa: 0, '3x3': 0 }
      mapa[r.fecha][r.cancha]++
    }
  })

  const fmt = d => `${anio}-${String(mes+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`
  const hoyStr = `${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}`

  const celdas = [...Array(primerDia).fill(null), ...Array.from({length:totalDias},(_,i)=>i+1)]

  function ant() { mes===0 ? (setMes(11), setAnio(a=>a-1)) : setMes(m=>m-1) }
  function sig() { mes===11? (setMes(0),  setAnio(a=>a+1)) : setMes(m=>m+1) }

  return (
    <div style={s.box}>
      <div style={s.nav}>
        <button style={s.navBtn} onClick={ant}>‹</button>
        <span style={s.mesLabel}>{MESES[mes]} {anio}</span>
        <button style={s.navBtn} onClick={sig}>›</button>
      </div>

      <div style={s.grid7}>
        {DIAS.map(d => <div key={d} style={s.dSemana}>{d}</div>)}
      </div>

      <div style={s.grid7}>
        {celdas.map((dia, i) => {
          if (!dia) return <div key={`e${i}`}/>
          const fecha = fmt(dia)
          const info  = mapa[fecha]
          const esHoy = fecha === hoyStr
          const selec = fecha === fechaSeleccionada

          return (
            <div key={dia} onClick={() => onSeleccionarFecha(fecha)} style={{
              ...s.celda,
              background: selec ? '#ea580c' : esHoy ? '#fff7ed' : 'transparent',
              border: selec ? '1px solid #ea580c' : esHoy ? '1px solid #fed7aa' : '1px solid transparent',
              color:  selec ? '#fff' : esHoy ? '#ea580c' : '#0f172a',
              fontWeight: selec || esHoy ? '700' : '400',
            }}>
              {dia}
              {info && !selec && (
                <div style={s.puntos}>
                  {info.completa > 0 && <span style={{...s.punto, background:'#ea580c'}}/>}
                  {info['3x3']   > 0 && <span style={{...s.punto, background:'#2563eb'}}/>}
                </div>
              )}
            </div>
          )
        })}
      </div>

      <div style={s.leyenda}>
        <span style={s.leyItem}><span style={{...s.lDot, background:'#ea580c'}}/> Completa</span>
        <span style={s.leyItem}><span style={{...s.lDot, background:'#2563eb'}}/> 3x3</span>
        <span style={s.leyItem}><span style={{...s.lDot, background:'#fed7aa', border:'1px solid #ea580c'}}/> Hoy</span>
      </div>
    </div>
  )
}

const s = {
  box: { background:'#ffffff', borderRadius:'14px', padding:'20px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)' },
  nav: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'14px' },
  navBtn: {
    background:'#f1f5f9', border:'1px solid #e2e8f0', color:'#0f172a',
    fontSize:'1.2rem', borderRadius:'6px', width:'30px', height:'30px',
    display:'flex', alignItems:'center', justifyContent:'center',
  },
  mesLabel: { fontWeight:'700', fontSize:'0.95rem', color:'#0f172a' },
  grid7: { display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:'3px', marginBottom:'3px' },
  dSemana: { textAlign:'center', fontSize:'0.68rem', color:'#94a3b8', padding:'4px 0', fontWeight:'700' },
  celda: {
    textAlign:'center', padding:'7px 2px 4px', borderRadius:'6px',
    fontSize:'0.82rem', cursor:'pointer', position:'relative',
    userSelect:'none', minHeight:'34px', transition:'background 0.15s',
  },
  puntos: { display:'flex', justifyContent:'center', gap:'2px', position:'absolute', bottom:'3px', left:0, right:0 },
  punto:  { width:'5px', height:'5px', borderRadius:'50%', display:'inline-block' },
  leyenda: { display:'flex', gap:'14px', marginTop:'12px', flexWrap:'wrap' },
  leyItem: { display:'flex', alignItems:'center', gap:'5px', fontSize:'0.72rem', color:'#64748b' },
  lDot:   { width:'8px', height:'8px', borderRadius:'50%', display:'inline-block', flexShrink:0 },
}

export default Calendar
