import { useState } from 'react'

// Calendario mensual que marca los días con reservas activas
function Calendar({ reservas, fechaSeleccionada, onSeleccionarFecha }) {

  // Estado local para el mes visible en el calendario
  const hoy       = new Date()
  const [anio,  setAnio]  = useState(hoy.getFullYear())
  const [mes,   setMes]   = useState(hoy.getMonth())

  const diasSemana = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']
  const meses = ['Enero','Febrero','Marzo','Abril','Mayo','Junio',
                 'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre']

  // Construye el array de días del mes actual incluyendo los huecos iniciales
  const primerDia   = new Date(anio, mes, 1).getDay()
  const diasEnMes   = new Date(anio, mes + 1, 0).getDate()

  // Set de fechas que tienen al menos una reserva activa en este mes
  const fechasConReserva = new Set(
    reservas
      .filter(r => r.estado === 'activa')
      .map(r => r.fecha)
  )

  function formatFecha(d) {
    const mm = String(mes + 1).padStart(2, '0')
    const dd = String(d).padStart(2, '0')
    return `${anio}-${mm}-${dd}`
  }

  function anteriorMes() {
    if (mes === 0) { setMes(11); setAnio(a => a - 1) }
    else setMes(m => m - 1)
  }

  function siguienteMes() {
    if (mes === 11) { setMes(0); setAnio(a => a + 1) }
    else setMes(m => m + 1)
  }

  // Celdas vacías al inicio + días del mes
  const celdas = [
    ...Array(primerDia).fill(null),
    ...Array.from({ length: diasEnMes }, (_, i) => i + 1)
  ]

  const hoyStr = `${hoy.getFullYear()}-${String(hoy.getMonth()+1).padStart(2,'0')}-${String(hoy.getDate()).padStart(2,'0')}`

  return (
    <div style={s.contenedor}>
      <div style={s.nav}>
        <button style={s.navBtn} onClick={anteriorMes}>‹</button>
        <span style={s.mesLabel}>{meses[mes]} {anio}</span>
        <button style={s.navBtn} onClick={siguienteMes}>›</button>
      </div>

      {/* Encabezados de días */}
      <div style={s.grid7}>
        {diasSemana.map(d => (
          <div key={d} style={s.diaSemana}>{d}</div>
        ))}
      </div>

      {/* Celdas del calendario */}
      <div style={s.grid7}>
        {celdas.map((dia, i) => {
          if (!dia) return <div key={`v${i}`} />

          const fecha    = formatFecha(dia)
          const tieneRsv = fechasConReserva.has(fecha)
          const esHoy    = fecha === hoyStr
          const selec    = fecha === fechaSeleccionada

          return (
            <div
              key={dia}
              style={{
                ...s.celda,
                background: selec ? '#f97316' : esHoy ? '#1e3a5f' : 'transparent',
                color:      selec ? '#fff' : tieneRsv ? '#f97316' : '#f1f5f9',
                fontWeight: esHoy || selec ? '700' : '400',
                border:     tieneRsv && !selec ? '1px solid #f97316' : '1px solid transparent',
              }}
              onClick={() => onSeleccionarFecha(fecha)}
            >
              {dia}
              {tieneRsv && !selec && <div style={s.punto} />}
            </div>
          )
        })}
      </div>

      <div style={s.leyenda}>
        <span style={s.leyItem}><span style={{...s.dot, background:'#f97316'}} /> Con reservas</span>
        <span style={s.leyItem}><span style={{...s.dot, background:'#1e3a5f', border:'1px solid #3b82f6'}} /> Hoy</span>
      </div>
    </div>
  )
}

const s = {
  contenedor: {
    background: '#1e293b',
    borderRadius: '12px',
    padding: '20px',
  },
  nav: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
  },
  navBtn: {
    background: '#334155',
    border: 'none',
    color: '#f1f5f9',
    fontSize: '1.4rem',
    borderRadius: '6px',
    width: '32px',
    height: '32px',
    lineHeight: '1',
  },
  mesLabel: {
    fontWeight: '700',
    fontSize: '1rem',
    color: '#f1f5f9',
  },
  grid7: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '4px',
    marginBottom: '4px',
  },
  diaSemana: {
    textAlign: 'center',
    fontSize: '0.72rem',
    color: '#64748b',
    padding: '4px 0',
    fontWeight: '600',
  },
  celda: {
    textAlign: 'center',
    padding: '8px 4px',
    borderRadius: '6px',
    fontSize: '0.85rem',
    cursor: 'pointer',
    position: 'relative',
    userSelect: 'none',
  },
  punto: {
    position: 'absolute',
    bottom: '2px',
    left: '50%',
    transform: 'translateX(-50%)',
    width: '4px',
    height: '4px',
    borderRadius: '50%',
    background: '#f97316',
  },
  leyenda: {
    display: 'flex',
    gap: '16px',
    marginTop: '12px',
    fontSize: '0.75rem',
    color: '#94a3b8',
  },
  leyItem: { display: 'flex', alignItems: 'center', gap: '6px' },
  dot: { width: '10px', height: '10px', borderRadius: '50%', display: 'inline-block' },
}

export default Calendar
