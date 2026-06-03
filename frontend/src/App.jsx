import { useState, useEffect, useCallback } from 'react'
import './App.css'

import Header       from './components/Header'
import StatsBar     from './components/StatsBar'
import CourtCard    from './components/CourtCard'
import Calendar     from './components/Calendar'
import TimelineView from './components/TimelineView'
import BookingModal from './components/BookingModal'
import BookingList  from './components/BookingList'
import Toast        from './components/Toast'

import { getReservas, getStats } from './services/api'

function App() {
  const hoy = new Date().toISOString().split('T')[0]

  const [reservas,           setReservas]           = useState([])
  const [stats,              setStats]              = useState(null)
  const [fechaSeleccionada,  setFechaSeleccionada]  = useState(hoy)
  const [modal,              setModal]              = useState({ abierto: false, cancha: 'completa' })
  const [cargando,           setCargando]           = useState(true)
  const [toast,              setToast]              = useState(null)

  function showToast(mensaje, tipo = 'info') {
    setToast({ mensaje, tipo, id: Date.now() })
  }

  const cargarTodo = useCallback(async () => {
    try {
      const [r, s] = await Promise.all([getReservas(), getStats()])
      setReservas(r)
      setStats(s)
    } catch {
      showToast('Error al conectar con el servidor', 'error')
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargarTodo()
    const t = setInterval(cargarTodo, 30000)
    return () => clearInterval(t)
  }, [cargarTodo])

  return (
    <div>
      <Header />

      <main style={s.main}>
        {cargando ? (
          <div style={s.spinner}>
            <span style={s.ball}>🏀</span>
            <p style={s.cargTxt}>Cargando canchas...</p>
          </div>
        ) : (
          <>
            <StatsBar stats={stats} />

            <div className="main-grid">

              {/* Columna canchas */}
              <div>
                <p style={s.secLabel}>Canchas disponibles</p>
                <div className="courts-grid">
                  <CourtCard tipo="completa" reservas={reservas} onReservar={c=>setModal({abierto:true,cancha:c})} />
                  <CourtCard tipo="3x3"      reservas={reservas} onReservar={c=>setModal({abierto:true,cancha:c})} />
                </div>
              </div>

              {/* Columna calendario */}
              <div style={{display:'flex',flexDirection:'column',gap:'16px'}}>
                <div>
                  <p style={s.secLabel}>Calendario</p>
                  <Calendar
                    reservas={reservas}
                    fechaSeleccionada={fechaSeleccionada}
                    onSeleccionarFecha={setFechaSeleccionada}
                  />
                </div>

                <div style={s.timelineBox}>
                  <TimelineView reservas={reservas} fecha={fechaSeleccionada} />
                </div>

                <BookingList
                  reservas={reservas}
                  fecha={fechaSeleccionada}
                  onActualizar={cargarTodo}
                  showToast={showToast}
                />
              </div>

            </div>
          </>
        )}
      </main>

      {modal.abierto && (
        <BookingModal
          canchaInicial={modal.cancha}
          fechaInicial={fechaSeleccionada}
          onCerrar={()=>setModal(m=>({...m,abierto:false}))}
          onCreada={cargarTodo}
          showToast={showToast}
        />
      )}

      {toast && (
        <Toast key={toast.id} mensaje={toast.mensaje} tipo={toast.tipo} onClose={()=>setToast(null)} />
      )}
    </div>
  )
}

const s = {
  main: { maxWidth:'1300px', margin:'0 auto', padding:'24px 20px' },
  spinner: { textAlign:'center', padding:'80px 0' },
  ball: { fontSize:'3rem', display:'block', marginBottom:'14px' },
  cargTxt: { color:'#94a3b8', fontSize:'1rem' },
  secLabel: {
    fontSize:'0.72rem', fontWeight:'700', color:'#94a3b8',
    letterSpacing:'1.5px', textTransform:'uppercase', marginBottom:'12px',
  },
  timelineBox: {
    background:'#ffffff', borderRadius:'14px',
    padding:'16px 20px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)',
  },
}

export default App
