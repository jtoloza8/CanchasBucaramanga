// Barra de estadísticas en tiempo real del dashboard
function StatsBar({ stats }) {
  const cop = n => new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', minimumFractionDigits: 0
  }).format(n)

  const tarjetas = [
    {
      icon: '💰',
      label: 'Ingresos hoy',
      valor: cop(stats?.ingresoHoy ?? 0),
      sub: `Total: ${cop(stats?.ingresoTotal ?? 0)}`,
      color: '#22c55e',
    },
    {
      icon: '📋',
      label: 'Reservas hoy',
      valor: stats?.reservasHoy ?? 0,
      sub: `Total: ${stats?.reservasTotales ?? 0} reservas`,
      color: '#3b82f6',
    },
    {
      icon: '🏀',
      label: 'Cancha Completa',
      valor: stats?.canchaCompleta?.ocupada ? 'En uso' : 'Disponible',
      sub: stats?.canchaCompleta?.ocupada ? 'Ocupada ahora' : 'Lista para reservar',
      color: stats?.canchaCompleta?.ocupada ? '#ef4444' : '#22c55e',
    },
    {
      icon: '⚡',
      label: 'Cancha 3x3',
      valor: stats?.cancha3x3?.ocupada ? 'En uso' : 'Disponible',
      sub: stats?.cancha3x3?.ocupada ? 'Ocupada ahora' : 'Lista para reservar',
      color: stats?.cancha3x3?.ocupada ? '#ef4444' : '#22c55e',
    },
  ]

  return (
    <div style={s.barra}>
      {tarjetas.map((t, i) => (
        <div key={i} style={{ ...s.card, borderTop: `2px solid ${t.color}` }}>
          <div style={s.topRow}>
            <span style={s.icon}>{t.icon}</span>
            <span style={{ ...s.valor, color: t.color }}>{t.valor}</span>
          </div>
          <p style={s.label}>{t.label}</p>
          <p style={s.sub}>{t.sub}</p>
        </div>
      ))}
    </div>
  )
}

const s = {
  barra: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '12px',
    marginBottom: '24px',
  },
  card: {
    background: '#162032',
    borderRadius: '10px',
    padding: '16px',
  },
  topRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: '6px',
  },
  icon:  { fontSize: '1.4rem' },
  valor: { fontWeight: '800', fontSize: '1.1rem' },
  label: { color: '#f0f6ff', fontSize: '0.82rem', fontWeight: '600', marginBottom: '2px' },
  sub:   { color: '#5a7499', fontSize: '0.75rem' },
}

export default StatsBar
