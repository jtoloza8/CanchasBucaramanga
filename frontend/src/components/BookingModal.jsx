import { useState } from 'react'
import { crearReserva } from '../services/api'

const PRECIOS = { completa: 30000, '3x3': 15000 }

function calcDuracion(ini, fin) {
  const [h1,m1] = ini.split(':').map(Number)
  const [h2,m2] = fin.split(':').map(Number)
  const min = (h2*60+m2)-(h1*60+m1)
  return min > 0 ? Math.ceil(min/60) : 0
}

const cop = n => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(n)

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
  const color  = form.cancha === 'completa' ? '#f97316' : '#3b82f6'

  function handleChange(e) {
    setForm(f => ({...f, [e.target.name]: e.target.value}))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    if (horas <= 0) { setError('La hora de fin debe ser mayor a la hora de inicio.'); return }
    setCargando(true)
    try {
      const nueva = await crearReserva(form)
      showToast('¡Reserva creada correctamente!', 'success')
      onCreada(nueva)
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

        {/* Header */}
        <div style={s.header}>
          <div>
            <h3 style={{ ...s.titulo, color }}>Nueva Reserva</h3>
            <p style={s.subTit}>Completa los datos para reservar la cancha</p>
          </div>
          <button style={s.cerrar} onClick={onCerrar}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={s.form}>

          {/* Selector cancha */}
          <div>
            <label style={s.label}>Cancha</label>
            <div style={s.radios}>
              {[
                {val:'completa', icon:'🏀', text:'Cancha Completa', sub:'5 vs 5 · $30.000/h'},
                {val:'3x3',     icon:'⚡', text:'Cancha 3x3',      sub:'3 vs 3 · $15.000/h'},
              ].map(opt => (
                <label key={opt.val} style={{
                  ...s.radio,
                  borderColor: form.cancha === opt.val ? color : '#1e3050',
                  background:  form.cancha === opt.val ? color+'18' : '#0f1929',
                }}>
                  <input type="radio" name="cancha" value={opt.val}
                    checked={form.cancha===opt.val} onChange={handleChange}
                    style={{display:'none'}}
                  />
                  <span style={{fontSize:'1.3rem'}}>{opt.icon}</span>
                  <div>
                    <p style={{...s.radioTit, color: form.cancha===opt.val ? color : '#f0f6ff'}}>{opt.text}</p>
                    <p style={s.radioSub}>{opt.sub}</p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Fecha */}
          <div>
            <label style={s.label}>Fecha</label>
            <input style={s.input} type="date" name="fecha" value={form.fecha} onChange={handleChange} required
              min={new Date().toISOString().split('T')[0]}
            />
          </div>

          {/* Horario */}
          <div style={s.dos}>
            <div>
              <label style={s.label}>Hora inicio</label>
              <input style={s.input} type="time" name="horaInicio" value={form.horaInicio} onChange={handleChange} required
                min="06:00" max="21:00" step="1800"
              />
            </div>
            <div>
              <label style={s.label}>Hora fin</label>
              <input style={s.input} type="time" name="horaFin" value={form.horaFin} onChange={handleChange} required
                min="07:00" max="22:00" step="1800"
              />
            </div>
          </div>

          {/* Preview precio */}
          {horas > 0 && (
            <div style={{...s.preview, borderColor: color}}>
              <div style={s.prevRow}>
                <span style={s.prevLabel}>Duración</span>
                <span style={s.prevVal}>{horas} hora{horas!==1?'s':''}</span>
              </div>
              <div style={s.prevRow}>
                <span style={s.prevLabel}>Tarifa</span>
                <span style={s.prevVal}>{cop(PRECIOS[form.cancha])}/h</span>
              </div>
              <div style={{...s.prevRow, borderTop:'1px solid #1e3050', paddingTop:'8px', marginTop:'4px'}}>
                <span style={{...s.prevLabel, color:'#f0f6ff', fontWeight:'700'}}>Total a pagar</span>
                <span style={{...s.prevVal, color, fontSize:'1.1rem', fontWeight:'800'}}>{cop(precio)}</span>
              </div>
            </div>
          )}

          {/* Nombre */}
          <div>
            <label style={s.label}>Nombre del responsable</label>
            <input style={s.input} type="text" name="nombre" value={form.nombre} onChange={handleChange}
              placeholder="Ej: Carlos Gómez" required
            />
          </div>

          {/* Teléfono */}
          <div>
            <label style={s.label}>Teléfono (opcional)</label>
            <input style={s.input} type="tel" name="telefono" value={form.telefono} onChange={handleChange}
              placeholder="Ej: 3001234567"
            />
          </div>

          {error && <div style={s.error}>⚠ {error}</div>}

          <button type="submit" disabled={cargando}
            style={{...s.btnSubmit, background: cargando ? '#334155' : `linear-gradient(135deg, ${color}, ${color}cc)`}}
          >
            {cargando ? 'Guardando...' : `✔ Confirmar · ${cop(precio)}`}
          </button>

        </form>
      </div>
    </div>
  )
}

const s = {
  overlay: {
    position:'fixed', inset:0, background:'rgba(0,0,0,0.75)',
    display:'flex', alignItems:'center', justifyContent:'center',
    zIndex:1000, padding:'16px',
  },
  modal: {
    background:'#0f1929', borderRadius:'16px',
    width:'100%', maxWidth:'480px',
    maxHeight:'90vh', overflowY:'auto',
    boxShadow:'0 24px 60px rgba(0,0,0,0.5)',
  },
  header: {
    display:'flex', justifyContent:'space-between', alignItems:'flex-start',
    padding:'20px 20px 0',
  },
  titulo: { fontSize:'1.2rem', fontWeight:'800', marginBottom:'2px' },
  subTit: { color:'#5a7499', fontSize:'0.8rem' },
  cerrar: { background:'none', border:'none', color:'#5a7499', fontSize:'1.3rem', padding:'4px' },
  form: { padding:'16px 20px 20px', display:'flex', flexDirection:'column', gap:'14px' },
  label: { display:'block', fontSize:'0.75rem', color:'#5a7499', fontWeight:'700', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px' },
  input: {
    width:'100%', padding:'10px 12px', borderRadius:'8px',
    border:'1px solid #1e3050', background:'#162032',
    color:'#f0f6ff', fontSize:'0.9rem', outline:'none',
  },
  radios: { display:'flex', flexDirection:'column', gap:'8px' },
  radio: {
    display:'flex', alignItems:'center', gap:'12px',
    padding:'10px 14px', borderRadius:'10px',
    border:'2px solid', cursor:'pointer',
    transition:'all 0.15s',
  },
  radioTit: { fontSize:'0.88rem', fontWeight:'700', marginBottom:'1px' },
  radioSub: { fontSize:'0.72rem', color:'#5a7499' },
  dos: { display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' },
  preview: {
    background:'#162032', borderRadius:'10px',
    padding:'12px 14px', border:'1px solid',
  },
  prevRow: { display:'flex', justifyContent:'space-between', alignItems:'center', padding:'3px 0' },
  prevLabel: { fontSize:'0.82rem', color:'#5a7499' },
  prevVal: { fontSize:'0.88rem', color:'#f0f6ff', fontWeight:'600' },
  error: {
    background:'#7f1d1d', color:'#fca5a5',
    borderRadius:'8px', padding:'10px 14px', fontSize:'0.85rem',
  },
  btnSubmit: {
    border:'none', borderRadius:'10px', padding:'13px',
    color:'#fff', fontWeight:'800', fontSize:'0.95rem',
    boxShadow:'0 4px 14px rgba(0,0,0,0.3)',
  },
}

export default BookingModal
