import { useEffect } from 'react'

function Toast({ mensaje, tipo, onClose }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3000)
    return () => clearTimeout(t)
  }, [])

  const estilos = {
    success: { bg:'#f0fdf4', border:'#86efac', icon:'✔', color:'#16a34a' },
    error:   { bg:'#fef2f2', border:'#fca5a5', icon:'✕', color:'#dc2626' },
    info:    { bg:'#eff6ff', border:'#bfdbfe', icon:'ℹ', color:'#2563eb' },
  }
  const e = estilos[tipo] || estilos.info

  return (
    <div style={{
      position:'fixed', bottom:'24px', right:'24px',
      background: e.bg, border:`1px solid ${e.border}`,
      borderRadius:'10px', padding:'14px 18px',
      display:'flex', alignItems:'center', gap:'10px',
      boxShadow:'0 8px 30px rgba(0,0,0,0.12)',
      zIndex:9999, maxWidth:'340px',
    }}>
      <span style={{ color: e.color, fontSize:'1.1rem', fontWeight:'800' }}>{e.icon}</span>
      <p style={{ fontSize:'0.88rem', color:'#0f172a', lineHeight:'1.4' }}>{mensaje}</p>
      <button onClick={onClose} style={{ background:'none', border:'none', color:'#94a3b8', fontSize:'1rem', marginLeft:'auto', padding:'0 0 0 8px' }}>✕</button>
    </div>
  )
}

export default Toast
