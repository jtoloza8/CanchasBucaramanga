import { useState } from 'react'
import { crearReserva } from '../services/api'

const PRECIOS = { completa: 30000, '3x3': 15000 }
const cop = n => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(n)

function calcDuracion(ini, fin) {
  const [h1,m1] = ini.split(':').map(Number)
  const [h2,m2] = fin.split(':').map(Number)
  const min = (h2*60+m2)-(h1*60+m1)
  return min > 0 ? Math.ceil(min/60) : 0
}

function BookingModal({ canchaInicial, fechaInicial, onCerrar, onCreada, showToast }) {
  const [form, setForm] = useState({
    cancha:     canchaInicial || 'completa',
    fecha:      fechaInicial  || new Date().toISOString().split('T')[0],
    horaInicio: '08:00',
    horaFin:    '09:00',
    nombre:     '',
    telefono:   '',
  })
  const [error,    setError]    = useState('')
  const [cargando, setCargando] = useState(false)

  const horas  = calcDuracion(form.horaInicio, form.horaFin)
  const precio = horas * PRECIOS[form.cancha]
  const color  = form.cancha === 'completa' ? '#ea580c' : '#2563eb'
  const bgLight= form.cancha === 'completa' ? '#fff7ed' : '#eff6ff'

  function handleChange(e) { setForm(f => ({...f, [e.target.name]: e.target.value})) }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (horas <= 0) { setError('La hora de fin debe ser mayor a la de inicio.'); return }
    setCargando(true)
    try {
      await crearReserva(form)
      showToast('¡Reserva creada correctamente!', 'success')
      onCreada()
      onCerrar()
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  return (
    <div style={s.overlay} onClick={onCerrar}>
      <div style={{ ...s.modal, borderTop: `3px solid ${color}` }} onClick={e=>e.stopPropagation()}>

        <div style={s.header}>
          <div>
            <h3 style={{ ...s.titulo, color }}>Nueva Reserva</h3>
            <p style={s.subTit}>Completa los datos para confirmar</p>
          </div>
          <button style={s.cerrar} onClick={onCerrar}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={s.form}>

          {/* Cancha */}
          <div>
            <label style={s.label}>Cancha</label>
            <div style={s.radios}>
              {[
                {val:'completa', icon:'🏀', txt:'Cancha Completa', sub:'5 vs 5 · $30.000/h'},
                {val:'3x3',     icon:'⚡', txt:'Cancha 3x3',      sub:'3 vs 3 · $15.000/h'},
              ].map(opt => (
                <label key={opt.val} style={{
                  ...s.radio,
                  borderColor: form.cancha===opt.val ? color : '#e2e8f0',
                  background:  form.cancha===opt.val ? bgLight : '#f8fafc',
                }}>
                  <input type="radio" name="cancha" value={opt.val}
                    checked={form.cancha===opt.val} onChange={handleChange}
                    style={{display:'none'}}
                  />
                  <span style={{fontSize:'1.3rem'}}>{opt.icon}</span>
                  <div>
                    <p style={{...s.rTit, color: form.cancha===opt.val ? color : '#0f172a'}}>{opt.txt}</p>
                    <p style={s.rSub}>{opt.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Fecha */}
          <div>
            <label style={s.label}>Fecha</label>
            <input style={s.input} type="date" name="fecha" value={form.fecha}
              onChange={handleChange} required min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Horario */}
          <div style={s.dos}>
            <div>
              <label style={s.label}>Hora inicio</label>
              <input style={s.input} type="time" name="horaInicio" value={form.horaInicio}
                onChange={handleChange} required min="06:00" max="21:00" step="1800"
              />
            </div>
            <div>
              <label style={s.label}>Hora fin</label>
              <input style={s.input} type="time" name="horaFin" value={form.horaFin}
                onChange={handleChange} required min="07:00" max="22:00" step="1800"
              />
            </div>
          </div>

          {/* Preview precio */}
          {horas > 0 && (
            <div style={{ ...s.preview, background: bgLight, borderColor: color }}>
              <div style={s.prevRow}>
                <span style={s.pLabel}>Duración</span>
                <span style={s.pVal}>{horas} hora{horas!==1?'s':''}</span>
              </div>
              <div style={s.prevRow}>
                <span style={s.pLabel}>Tarifa</span>
                <span style={s.pVal}>{cop(PRECIOS[form.cancha])}/hora</span>
              </div>
              <div style={{...s.prevRow, borderTop:`1px solid ${color}44`, paddingTop:'8px', marginTop:'4px'}}>
                <span style={{...s.pLabel, fontWeight:'700', color:'#0f172a'}}>Total a pagar</span>
                <span style={{color, fontSize:'1.15rem', fontWeight:'800'}}>{cop(precio)}</span>
              </div>
            </div>
          )}

          {/* Nombre */}
          <div>
            <label style={s.label}>Nombre del responsable</label>
            <input style={s.input} type="text" name="nombre" value={form.nombre}
              onChange={handleChange} placeholder="Ej: Carlos Gómez" required
            />
          </div>

          {/* Teléfono */}
          <div>
            <label style={s.label}>Teléfono (opcional)</label>
            <input style={s.input} type="tel" name="telefono" value={form.telefono}
              onChange={handleChange} placeholder="Ej: 3001234567"
            />
          </div>

          {error && <div style={s.error}>⚠ {error}</div>}

          <button type="submit" disabled={cargando} style={{
            ...s.btnSubmit,
            background: cargando ? '#e2e8f0' : `linear-gradient(135deg, ${color}, ${color}cc)`,
            color: cargando ? '#94a3b8' : '#fff',
          }}>
            {cargando ? 'Guardando...' : `✔ Confirmar · ${cop(precio)}`}
          </button>
        </form>
      </div>
    </div>
  )
}

const s = {
  overlay: {
    position:'fixed', inset:0, background:'rgba(15,23,42,0.5)',
    display:'flex', alignItems:'center', justifyContent:'center',
    zIndex:1000, padding:'16px',
  },
  modal: {
    background:'#ffffff', borderRadius:'16px',
    width:'100%', maxWidth:'480px',
    maxHeight:'90vh', overflowY:'auto',
    boxShadow:'0 24px 60px rgba(0,0,0,0.2)',
  },
  header: {
    display:'flex', justifyContent:'space-between', alignItems:'flex-start',
    padding:'20px 20px 0',
  },
  titulo: { fontSize:'1.2rem', fontWeight:'800', marginBottom:'2px' },
  subTit: { color:'#64748b', fontSize:'0.8rem' },
  cerrar: { background:'none', border:'none', color:'#94a3b8', fontSize:'1.3rem', padding:'4px' },
  form: { padding:'16px 20px 20px', display:'flex', flexDirection:'column', gap:'14px' },
  label: { display:'block', fontSize:'0.72rem', color:'#64748b', fontWeight:'700', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' },
  input: {
    width:'100%', padding:'10px 12px', borderRadius:'8px',
    border:'1px solid #e2e8f0', background:'#f8fafc',
    color:'#0f172a', fontSize:'0.9rem', outline:'none',
  },
  radios: { display:'flex', flexDirection:'column', gap:'8px' },
  radio: {
    display:'flex', alignItems:'center', gap:'12px',
    padding:'10px 14px', borderRadius:'10px',
    border:'2px solid', cursor:'pointer',
  },
  rTit: { fontSize:'0.88rem', fontWeight:'700', marginBottom:'1px' },
  rSub: { fontSize:'0.72rem', color:'#94a3b8' },
  dos: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' },
  preview: {
    borderRadius:'10px', padding:'12px 14px',
    border:'1px solid',
  },
  prevRow: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'3px 0' },
  pLabel: { fontSize:'0.82rem', color:'#64748b' },
  pVal:   { fontSize:'0.88rem', color:'#0f172a', fontWeight:'600' },
  error: { background:'#fef2f2', color:'#dc2626', borderRadius:'8px', padding:'10px 14px', fontSize:'0.85rem', border:'1px solid #fecaca' },
  btnSubmit: {
    border:'none', borderRadius:'10px', padding:'13px',
    fontWeight:'800', fontSize:'0.95rem',
    boxShadow:'0 4px 12px rgba(0,0,0,0.15)',
  },
}

export default BookingModal
