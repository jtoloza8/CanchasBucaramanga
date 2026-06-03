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

  const [reservas,          setReservas]          = useState([])
  const [stats,             setStats]             = useState(null)
  const [fechaSeleccionada, setFechaSeleccionada] = useState(hoy)
  const [modal,             setModal]             = useState({ abierto: false, cancha: 'completa' })
  const [cargando,          setCargando]          = useState(true)
  const [toast,             setToast]             = useState(null)

  function showToast(mensaje, tipo = 'info') {
    setToast({ mensaje, tipo, id: Date.now() })
  }

  const cargarTodo = useCallback(async () => {
    try {
      const [r, s] = await Promise.all([getReservas(), getStats()])
      setReservas(r)
      setStats(s)
    } catch (e) {
      showToast('Error al conectar con el servidor', 'error')
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargarTodo()
    // Refresca las stats cada 30 segundos para el estado en tiempo real
    const t = setInterval(cargarTodo, 30000)
    return () => clearInterval(t)
  }, [cargarTodo])

  function abrirModal(cancha) {
    setModal({ abierto: true, cancha })
  }

  return (
    <div>
      <Header />

      <main style={s.main}>
        {cargando ? (
          <div style={s.spinner}>
            <span style={s.ball}>🏀</span>
            <p style={s.cargandoTxt}>Cargando canchas...</p>
          </div>
        ) : (
          <>
            <StatsBar stats={stats} />

            <div className="main-grid">

              {/* Columna izquierda: canchas */}
              <div>
                <p style={s.secLabel}>Canchas disponibles</p>
                <div className="courts-grid">
                  <CourtCard tipo="completa" reservas={reservas} onReservar={abrirModal} />
                  <CourtCard tipo="3x3"      reservas={reservas} onReservar={abrirModal} />
                </div>
              </div>

              {/* Columna derecha: calendario + timeline + reservas */}
              <div style={{ display:'flex', flexDirection:'column', gap:'16px' }}>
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

      {/* Modal de nueva reserva */}
      {modal.abierto && (
        <BookingModal
          canchaInicial={modal.cancha}
          fechaInicial={fechaSeleccionada}
          onCerrar={() => setModal(m => ({...m, abierto: false}))}
          onCreada={cargarTodo}
          showToast={showToast}
        />
      )}

      {/* Notificación flotante */}
      {toast && (
        <Toast
          key={toast.id}
          mensaje={toast.mensaje}
          tipo={toast.tipo}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  )
}

const s = {
  main: {
    maxWidth: '1300px', margin: '0 auto',
    padding: '24px 20px',
  },
  spinner: { textAlign:'center', padding:'80px 0' },
  ball: { fontSize:'3rem', display:'block', marginBottom:'14px', animation:'bounce 1s infinite' },
  cargandoTxt: { color:'#5a7499', fontSize:'1rem' },
  secLabel: {
    fontSize:'0.72rem', fontWeight:'700', color:'#5a7499',
    letterSpacing:'1.5px', textTransform:'uppercase',
    marginBottom:'12px',
  },
  timelineBox: {
    background:'#162032', borderRadius:'14px', padding:'16px 20px',
  },
}

export default App
