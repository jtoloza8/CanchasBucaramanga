import { useState, useEffect } from 'react'

function Header() {
  const [hora, setHora] = useState(new Date())

  useEffect(() => {
    const t = setInterval(() => setHora(new Date()), 1000)
    return () => clearInterval(t)
  }, [])

  const horaStr  = hora.toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const fechaStr = hora.toLocaleDateString('es-CO', { weekday: 'long', day: 'numeric', month: 'long' })
  const h        = hora.getHours()
  const abierto  = h >= 6 && h < 22

  return (
    <header style={s.header}>
      <div style={s.inner}>

        <div style={s.logo}>
          <div style={s.ballWrap}>
            <span style={{ fontSize: '1.4rem' }}>🏀</span>
          </div>
          <div>
            <span style={s.marca}>CourtControl</span>
            <span style={s.sub}>Canchas de Baloncesto · Bucaramanga</span>
          </div>
        </div>

        <div style={s.centro}>
          <span style={{
            ...s.estadoPill,
            background: abierto ? '#dcfce7' : '#fee2e2',
            color:       abierto ? '#16a34a' : '#dc2626',
            border:      `1px solid ${abierto ? '#86efac' : '#fca5a5'}`,
          }}>
            {abierto ? '● Abierto' : '● Cerrado'}
          </span>
          <span style={s.horario}>Horario: 6:00 AM – 10:00 PM</span>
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
    background: '#ffffff',
    borderBottom: '3px solid #ea580c',
    boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
    position: 'sticky', top: 0, zIndex: 100,
  },
  inner: {
    maxWidth: '1300px', margin: '0 auto',
    display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    padding: '0 24px', height: '68px', gap: '16px',
  },
  logo: { display: 'flex', alignItems: 'center', gap: '12px' },
  ballWrap: {
    width: '42px', height: '42px',
    background: 'linear-gradient(135deg, #ea580c, #f97316)',
    borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: '0 4px 12px rgba(234,88,12,0.3)',
  },
  marca: {
    display: 'block', fontWeight: '900', fontSize: '1.25rem',
    background: 'linear-gradient(90deg, #ea580c, #f97316)',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
  },
  sub: { display: 'block', fontSize: '0.72rem', color: '#94a3b8', marginTop: '1px' },
  centro: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' },
  estadoPill: { borderRadius: '20px', padding: '4px 14px', fontSize: '0.8rem', fontWeight: '700' },
  horario: { fontSize: '0.72rem', color: '#94a3b8' },
  reloj: { textAlign: 'right' },
  horaDigital: {
    display: 'block', fontSize: '1.2rem', fontWeight: '700',
    color: '#0f172a', fontVariantNumeric: 'tabular-nums', letterSpacing: '1px',
  },
  fechaLabel: {
    display: 'block', fontSize: '0.72rem',
    color: '#94a3b8', textTransform: 'capitalize', marginTop: '1px',
  },
}

export default Header
