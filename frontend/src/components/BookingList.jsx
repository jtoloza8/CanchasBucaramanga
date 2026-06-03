import { useState } from 'react'
import { cancelarReserva } from '../services/api'
import ReceiptModal from './ReceiptModal'

const cop = n => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(n)

function BookingList({ reservas, fecha, onActualizar, showToast }) {
  const [recibo, setRecibo] = useState(null)

  const delDia = reservas
    .filter(r => r.fecha === fecha && r.estado === 'activa')
    .sort((a,b) => a.horaInicio.localeCompare(b.horaInicio))

  async function handleCancelar(r) {
    if (!confirm(`¿Cancelar la reserva de ${r.nombre}?`)) return
    try {
      await cancelarReserva(r.id)
      showToast('Reserva cancelada.', 'info')
      onActualizar()
    } catch (e) {
      showToast('Error al cancelar: ' + e.message, 'error')
    }
  }

  const fmt = f => {
    const d = new Date(f + 'T00:00:00')
    return d.toLocaleDateString('es-CO', {weekday:'short', day:'numeric', month:'short'})
  }

  return (
    <>
      <div style={s.box}>
        <div style={s.header}>
          <div>
            <p style={s.titulo}>Reservas</p>
            <p style={s.subtitulo}>{fmt(fecha)}</p>
          </div>
          <span style={s.badge}>{delDia.length}</span>
        </div>

        {delDia.length === 0 ? (
          <div style={s.vacio}>
            <span style={s.vacioIcon}>📅</span>
            <p style={s.vacioTxt}>Sin reservas para este día</p>
            <p style={s.vacioSub}>Haz clic en una cancha para reservar</p>
          </div>
        ) : (
          <div style={s.lista}>
            {delDia.map(r => {
              const color = r.cancha === 'completa' ? '#f97316' : '#3b82f6'
              return (
                <div key={r.id} style={{ ...s.item, borderLeft:`3px solid ${color}` }}>
                  <div style={s.itemTop}>
                    <span style={{ ...s.canchaTag, color }}>
                      {r.cancha === 'completa' ? '🏀 Completa' : '⚡ 3x3'}
                    </span>
                    <span style={s.hora}>{r.horaInicio} – {r.horaFin}</span>
                  </div>
                  <p style={s.nombre}>{r.nombre}</p>
                  {r.telefono && <p style={s.tel}>📞 {r.telefono}</p>}
                  <div style={s.footer}>
                    <span style={s.precio}>{cop(r.precio || 0)}</span>
                    <div style={s.acciones}>
                      <button style={s.btnRecibo} onClick={() => setRecibo(r)}>
                        🧾 Recibo
                      </button>
                      <button style={s.btnCancelar} onClick={() => handleCancelar(r)}>
                        Cancelar
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {recibo && <ReceiptModal reserva={recibo} onCerrar={() => setRecibo(null)} />}
    </>
  )
}

const s = {
  box: { background:'#162032', borderRadius:'14px', padding:'20px' },
  header: { display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'16px' },
  titulo: { fontWeight:'700', fontSize:'1rem', color:'#f0f6ff' },
  subtitulo: { color:'#5a7499', fontSize:'0.78rem', marginTop:'2px', textTransform:'capitalize' },
  badge: {
    background:'#1e3050', color:'#f0f6ff',
    borderRadius:'20px', padding:'3px 12px',
    fontSize:'0.82rem', fontWeight:'700',
  },
  vacio: { textAlign:'center', padding:'30px 0' },
  vacioIcon: { fontSize:'2.5rem', display:'block', marginBottom:'10px' },
  vacioTxt: { color:'#5a7499', fontSize:'0.95rem', fontWeight:'600' },
  vacioSub: { color:'#334155', fontSize:'0.8rem', marginTop:'4px' },
  lista: { display:'flex', flexDirection:'column', gap:'10px' },
  item: {
    background:'#0f1929', borderRadius:'10px',
    padding:'12px 14px', display:'flex',
    flexDirection:'column', gap:'4px',
  },
  itemTop: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2px' },
  canchaTag: { fontSize:'0.8rem', fontWeight:'800' },
  hora: { color:'#5a7499', fontSize:'0.8rem' },
  nombre: { color:'#f0f6ff', fontWeight:'600', fontSize:'0.9rem' },
  tel: { color:'#5a7499', fontSize:'0.78rem' },
  footer: { display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'8px' },
  precio: { color:'#f97316', fontWeight:'800', fontSize:'0.95rem' },
  acciones: { display:'flex', gap:'6px' },
  btnRecibo: {
    background:'#1e3050', border:'1px solid #334155',
    borderRadius:'6px', padding:'4px 10px',
    color:'#f0f6ff', fontSize:'0.75rem', fontWeight:'600',
  },
  btnCancelar: {
    background:'none', border:'1px solid #ef4444',
    borderRadius:'6px', padding:'4px 10px',
    color:'#ef4444', fontSize:'0.75rem', fontWeight:'600',
  }
}

export default BookingList
