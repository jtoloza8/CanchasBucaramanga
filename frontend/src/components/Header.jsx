import { useState, useEffect } from 'react'

function Header() {
  const [hora, setHora] = useState(new Date())

  // Actualiza el reloj cada segundo
  useEffect(() => {
    const t = setInterval(() => setHora(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const horaStr = hora.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const fechaStr = hora.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })

  // Abierto de 6am a 10pm
  const h = hora.getHours()
  const abierto = h >= 6 && h < 22

  return (
    <header style={s.header}>
      <div style={s.inner}>

        <div style={s.logo}>
          <div style={s.ballWrap}>
            <span style={s.ball}>🏀</span>
          </div>
          <div>
            <span style={s.marca}>CourtControl</span>
            <span style={s.sub}>Canchas de Baloncesto · Bucaramanga</span>
          </div>
        </div>

        <div style={s.centro}>
          <span style={{ ...s.estado, background: abierto ? '#14532d' : '#7f1d1d', color: abierto ? '#4ade80' : '#fca5a5', border: `1px solid ${abierto ? '#22c55e' : '#ef4444'}` }}>
            {abierto ? '● Abierto' : '● Cerrado'}
          </span>
          <span style={s.horarioLabel}>Horario: 6:00 AM – 10:00 PM</span>
        </div>

        <div style={s.reloj}>
          <span style={s.horaDigital}>{horaStr}</span>
          <span style={s.fechaLabel}>{fechaStr}</span>
        </div>

      </div>
    </header>
  )
}

const s = {
  header: {
    background: 'linear-gradient(135deg, #0f1929 0%, #162032 100%)',
    borderBottom: '2px solid #f97316',
    position: 'sticky', top: 0, zIndex: 100,
    boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
  },
  inner: {
    maxWidth: '1300px', margin: '0 auto',
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px', height: '70px',
    gap: '16px',
  },
  logo: { display: 'flex', alignItems: 'center', gap: '14px' },
  ballWrap: {
    width: '44px', height: '44px',
    background: 'linear-gradient(135deg, #f97316, #ea580c)',
    borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 0 14px rgba(249,115,22,0.4)',
  },
  ball: { fontSize: '1.5rem' },
  marca: {
    display: 'block', fontWeight: '900', fontSize: '1.3rem',
    background: 'linear-gradient(90deg, #f97316, #fb923c)',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
    letterSpacing: '0.5px',
  },
  sub: { display: 'block', fontSize: '0.72rem', color: '#5a7499', marginTop: '1px' },
  centro: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' },
  estado: {
    borderRadius: '20px', padding: '4px 14px',
    fontSize: '0.8rem', fontWeight: '700',
  },
  horarioLabel: { fontSize: '0.72rem', color: '#5a7499' },
  reloj: { textAlign: 'right' },
  horaDigital: {
    display: 'block', fontSize: '1.3rem', fontWeight: '700',
    color: '#f0f6ff', fontVariantNumeric: 'tabular-nums',
    letterSpacing: '1px',
  },
  fechaLabel: {
    display: 'block', fontSize: '0.72rem', color: '#5a7499',
    textTransform: 'capitalize', marginTop: '1px',
  },
}

export default Header
