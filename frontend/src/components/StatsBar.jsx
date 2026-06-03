function StatsBar({ stats }) {
  const cop = n => new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', minimumFractionDigits: 0
  }).format(n)

  const tarjetas = [
    {
      icon: '💰', label: 'Ingresos hoy',
      valor: cop(stats?.ingresoHoy ?? 0),
      sub: `Total acumulado: ${cop(stats?.ingresoTotal ?? 0)}`,
      color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0',
    },
    {
      icon: '📋', label: 'Reservas hoy',
      valor: stats?.reservasHoy ?? 0,
      sub: `${stats?.reservasTotales ?? 0} reservas en total`,
      color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe',
    },
    {
      icon: '🏀', label: 'Cancha Completa',
      valor: stats?.canchaCompleta?.ocupada ? 'En uso' : 'Disponible',
      sub:   stats?.canchaCompleta?.ocupada ? 'Ocupada ahora' : 'Lista para reservar',
      color: stats?.canchaCompleta?.ocupada ? '#dc2626' : '#16a34a',
      bg:    stats?.canchaCompleta?.ocupada ? '#fef2f2' : '#f0fdf4',
      border:stats?.canchaCompleta?.ocupada ? '#fecaca' : '#bbf7d0',
    },
    {
      icon: '⚡', label: 'Cancha 3x3',
      valor: stats?.cancha3x3?.ocupada ? 'En uso' : 'Disponible',
      sub:   stats?.cancha3x3?.ocupada ? 'Ocupada ahora' : 'Lista para reservar',
      color: stats?.cancha3x3?.ocupada ? '#dc2626' : '#16a34a',
      bg:    stats?.cancha3x3?.ocupada ? '#fef2f2' : '#f0fdf4',
      border:stats?.cancha3x3?.ocupada ? '#fecaca' : '#bbf7d0',
    },
  ]

  return (
    <div style={s.barra}>
      {tarjetas.map((t, i) => (
        <div key={i} style={{ ...s.card, background: t.bg, border: `1px solid ${t.border}`, borderTop: `3px solid ${t.color}` }}>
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
    display: 'grid', gridTemplateColumns: 'repeat(4,1fr)',
    gap: '12px', marginBottom: '24px',
  },
  card: { borderRadius: '12px', padding: '16px', boxShadow: '0 1px 4px rgba(0,0,0,0.06)' },
  topRow: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'6px' },
  icon: { fontSize: '1.4rem' },
  valor: { fontWeight: '800', fontSize: '1.05rem' },
  label: { color: '#0f172a', fontSize: '0.82rem', fontWeight: '600', marginBottom: '2px' },
  sub:   { color: '#64748b', fontSize: '0.73rem' },
}

export default StatsBar
