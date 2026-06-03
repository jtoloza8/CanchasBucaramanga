import { useState, useEffect } from 'react'
import Header      from './components/Header'
import CourtCard   from './components/CourtCard'
import Calendar    from './components/Calendar'
import BookingModal from './components/BookingModal'
import BookingList  from './components/BookingList'
import { getReservas } from './services/api'


function App() {
  const hoy = new Date().toISOString().split('T')[0]

  const [reservas,         setReservas]         = useState([])
  const [fechaSeleccionada, setFechaSeleccionada] = useState(hoy)
  const [modalAbierto,     setModalAbierto]     = useState(false)
  const [canchaModal,      setCanchaModal]      = useState('completa')
  const [cargando,         setCargando]         = useState(true)

  // Carga todas las reservas al iniciar y cuando se actualiza una
  async function cargarReservas() {
    try {
      const data = await getReservas()
      setReservas(data)
    } catch (e) {
      console.error('Error cargando reservas:', e)
    } finally {
      setCargando(false)
    }
  }

  // useEffect ejecuta cargarReservas solo al montar el componente
  useEffect(() => { cargarReservas() }, [])

  function abrirModal(cancha) {
    setCanchaModal(cancha)
    setModalAbierto(true)
  }

  // Cuenta reservas activas de hoy para cada cancha
  const reservasHoyCompleta = reservas.filter(r => r.fecha === hoy && r.cancha === 'completa' && r.estado === 'activa').length
  const reservasHoy3x3      = reservas.filter(r => r.fecha === hoy && r.cancha === '3x3'      && r.estado === 'activa').length

  return (
    <div>
      <Header />

      <main style={s.main}>
        {cargando ? (
          <p style={s.cargando}>Cargando canchas...</p>
        ) : (
          <div style={s.layout}>

            {/* Columna izquierda: canchas */}
            <div style={s.columnaIzq}>
              <h2 style={s.seccionTitulo}>Canchas</h2>
              <div style={s.canchas}>
                <CourtCard
                  tipo="completa"
                  reservasHoy={reservasHoyCompleta}
                  onReservar={abrirModal}
                />
                <CourtCard
                  tipo="3x3"
                  reservasHoy={reservasHoy3x3}
                  onReservar={abrirModal}
                />
              </div>
            </div>

            {/* Columna derecha: calendario + reservas */}
            <div style={s.columnaDer}>
              <h2 style={s.seccionTitulo}>Calendario</h2>
              <Calendar
                reservas={reservas}
                fechaSeleccionada={fechaSeleccionada}
                onSeleccionarFecha={setFechaSeleccionada}
              />

              <div style={{ marginTop: '20px' }}>
                <BookingList
                  reservas={reservas}
                  fecha={fechaSeleccionada}
                  onActualizar={cargarReservas}
                />
              </div>
            </div>

          </div>
        )}
      </main>

      {/* Modal de nueva reserva — solo se monta si está abierto */}
      {modalAbierto && (
        <BookingModal
          canchaInicial={canchaModal}
          fechaInicial={fechaSeleccionada}
          onCerrar={() => setModalAbierto(false)}
          onCreada={() => cargarReservas()}
        />
      )}
    </div>
  )
}

const s = {
  main: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '24px 16px',
  },
  cargando: { textAlign: 'center', color: '#64748b', padding: '60px' },
  layout: {
    display: 'grid',
    gridTemplateColumns: '1fr 380px',
    gap: '24px',
    alignItems: 'start',
  },
  columnaIzq: {},
  columnaDer: {},
  seccionTitulo: {
    fontSize: '0.78rem',
    fontWeight: '700',
    color: '#64748b',
    letterSpacing: '1.5px',
    textTransform: 'uppercase',
    marginBottom: '12px',
  },
  canchas: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px',
  }
}

export default App
