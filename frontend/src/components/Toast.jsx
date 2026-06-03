import { useEffect } from 'react'

// Notificación flotante que desaparece sola después de 3 segundos
function Toast({ mensaje, tipo, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [])

  const colores = {
    success: { bg: '#14532d', border: '#22c55e', icon: '✔' },
    error:   { bg: '#7f1d1d', border: '#ef4444', icon: '✕' },
    info:    { bg: '#1e3a5f', border: '#3b82f6', icon: 'ℹ' },
  }
  const c = colores[tipo] || colores.info

  return (
    <div style={{
      position: 'fixed', bottom: '24px', right: '24px',
      background: c.bg, border: `1px solid ${c.border}`,
      borderRadius: '10px', padding: '14px 18px',
      display: 'flex', alignItems: 'center', gap: '10px',
      boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
      zIndex: 9999, maxWidth: '340px',
      animation: 'slideIn 0.3s ease',
    }}>
      <span style={{ color: c.border, fontSize: '1.1rem', fontWeight: '700' }}>{c.icon}</span>
      <p style={{ fontSize: '0.9rem', color: '#f0f6ff', lineHeight: '1.4' }}>{mensaje}</p>
      <button onClick={onClose} style={{
        background: 'none', border: 'none', color: '#5a7499',
        fontSize: '1rem', marginLeft: 'auto', padding: '0 0 0 8px',
      }}>✕</button>
    </div>
  )
}

export default Toast
