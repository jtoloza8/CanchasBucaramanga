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
      showToast('Error al cancelar.', 'error')
    }
  }

  const fmt = f => new Date(f+'T00:00:00').toLocaleDateString('es-CO',{weekday:'short',day:'numeric',month:'short'})

  return (
    <>
      <div style={s.box}>
        <div style={s.header}>
          <div>
            <p style={s.titulo}>Reservas</p>
            <p style={s.sub}>{fmt(fecha)}</p>
          </div>
          <span style={s.badge}>{delDia.length}</span>
        </div>

        {delDia.length === 0 ? (
          <div style={s.vacio}>
            <span style={{fontSize:'2.5rem',display:'block',marginBottom:'10px'}}>📅</span>
            <p style={s.vacioTxt}>Sin reservas para este día</p>
            <p style={s.vacioSub}>Haz clic en una cancha para reservar</p>
          </div>
        ) : (
          <div style={s.lista}>
            {delDia.map(r => {
              const color  = r.cancha === 'completa' ? '#ea580c' : '#2563eb'
              const bgL    = r.cancha === 'completa' ? '#fff7ed' : '#eff6ff'
              const border = r.cancha === 'completa' ? '#fed7aa' : '#bfdbfe'
              return (
                <div key={r.id} style={{ ...s.item, borderLeft:`3px solid ${color}`, background: bgL, border:`1px solid ${border}`, borderLeft:`3px solid ${color}` }}>
                  <div style={s.itemTop}>
                    <span style={{...s.tag, color}}>{r.cancha==='completa'?'🏀 Completa':'⚡ 3x3'}</span>
                    <span style={s.hora}>{r.horaInicio} – {r.horaFin}</span>
                  </div>
                  <p style={s.nombre}>{r.nombre}</p>
                  {r.telefono && <p style={s.tel}>📞 {r.telefono}</p>}
                  <div style={s.foot}>
                    <span style={{...s.precio, color}}>{cop(r.precio||0)}</span>
                    <div style={s.btns}>
                      <button style={s.btnR} onClick={()=>setRecibo(r)}>🧾 Recibo</button>
                      <button style={s.btnC} onClick={()=>handleCancelar(r)}>Cancelar</button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {recibo && <ReceiptModal reserva={recibo} onCerrar={()=>setRecibo(null)} />}
    </>
  )
}

const s = {
  box: { background:'#ffffff', borderRadius:'14px', padding:'20px', boxShadow:'0 2px 12px rgba(0,0,0,0.06)' },
  header: { display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'16px' },
  titulo: { fontWeight:'700', fontSize:'1rem', color:'#0f172a' },
  sub: { color:'#94a3b8', fontSize:'0.78rem', marginTop:'2px', textTransform:'capitalize' },
  badge: { background:'#f1f5f9', color:'#475569', border:'1px solid #e2e8f0', borderRadius:'20px', padding:'3px 12px', fontSize:'0.82rem', fontWeight:'700' },
  vacio: { textAlign:'center', padding:'30px 0' },
  vacioTxt: { color:'#64748b', fontSize:'0.95rem', fontWeight:'600' },
  vacioSub: { color:'#94a3b8', fontSize:'0.8rem', marginTop:'4px' },
  lista: { display:'flex', flexDirection:'column', gap:'10px' },
  item: { borderRadius:'10px', padding:'12px 14px', display:'flex', flexDirection:'column', gap:'4px' },
  itemTop: { display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2px' },
  tag: { fontSize:'0.8rem', fontWeight:'800' },
  hora: { color:'#64748b', fontSize:'0.8rem' },
  nombre: { color:'#0f172a', fontWeight:'600', fontSize:'0.9rem' },
  tel: { color:'#64748b', fontSize:'0.78rem' },
  foot: { display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'8px' },
  precio: { fontWeight:'800', fontSize:'0.95rem' },
  btns: { display:'flex', gap:'6px' },
  btnR: { background:'#ffffff', border:'1px solid #e2e8f0', borderRadius:'6px', padding:'4px 10px', color:'#475569', fontSize:'0.75rem', fontWeight:'600' },
  btnC: { background:'none', border:'1px solid #fca5a5', borderRadius:'6px', padding:'4px 10px', color:'#dc2626', fontSize:'0.75rem', fontWeight:'600' },
}

export default BookingList
