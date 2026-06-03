// Barra de navegación superior
function Header() {
  return (
    <header style={s.header}>
      <div style={s.inner}>
        <div style={s.logo}>
          <span style={s.ball}>🏀</span>
          <div>
            <span style={s.titulo}>CourtControl</span>
            <span style={s.sub}>Canchas Bucaramanga</span>
          </div>
        </div>
        <div style={s.info}>
          <span style={s.badge}>2 Canchas disponibles</span>
        </div>
      </div>
    </header>
  )
}

const s = {
  header: {
    background: '#1e293b',
    borderBottom: '2px solid #f97316',
    padding: '0 24px',
  },
  inner: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: '64px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  ball: { fontSize: '2rem' },
  titulo: {
    display: 'block',
    fontWeight: '800',
    fontSize: '1.2rem',
    color: '#f97316',
    letterSpacing: '1px',
  },
  sub: {
    display: 'block',
    fontSize: '0.72rem',
    color: '#94a3b8',
  },
  info: { display: 'flex', gap: '10px' },
  badge: {
    background: '#16a34a22',
    color: '#4ade80',
    border: '1px solid #16a34a',
    borderRadius: '20px',
    padding: '4px 12px',
    fontSize: '0.8rem',
    fontWeight: '600',
  }
}

export default Header
