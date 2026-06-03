function ReceiptModal({ reserva, onCerrar }) {
  const cop = n => new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',minimumFractionDigits:0}).format(n)
  const fmtFecha = f => new Date(f+'T00:00:00').toLocaleDateString('es-CO',{weekday:'long',year:'numeric',month:'long',day:'numeric'})
  const fmtEmision = iso => new Date(iso).toLocaleString('es-CO',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'})

  const [h1,m1] = reserva.horaInicio.split(':').map(Number)
  const [h2,m2] = reserva.horaFin.split(':').map(Number)
  const horas   = Math.ceil(((h2*60+m2)-(h1*60+m1))/60)
  const porHora = reserva.cancha === 'completa' ? 30000 : 15000
  const total   = reserva.precio || horas * porHora
  const color   = reserva.cancha === 'completa' ? '#ea580c' : '#2563eb'

  return (
    <div style={s.overlay} onClick={onCerrar}>
      <div style={s.wrap} onClick={e=>e.stopPropagation()}>

        <div style={s.acciones}>
          <button style={s.btnPrint} onClick={()=>window.print()}>🖨 Imprimir</button>
          <button style={s.btnCerrar} onClick={onCerrar}>✕ Cerrar</button>
        </div>

        {/* Recibo */}
        <div className="receipt-printable" style={s.recibo}>

          <div style={s.rHeader}>
            <div style={{...s.iconBox, background: color+'18', border:`1px solid ${color}44`}}>
              <span style={{fontSize:'2rem'}}>🏀</span>
            </div>
            <div>
              <h2 style={{...s.marca, color}}>CourtControl</h2>
              <p style={s.marcaSub}>Canchas de Baloncesto · Bucaramanga</p>
            </div>
          </div>

          <p style={s.reciboTit}>RECIBO DE RESERVA</p>

          <div style={{...s.codigoBox, borderColor: color, background: color+'0d'}}>
            <span style={s.codLabel}>Código de reserva</span>
            <span style={{...s.codigo, color}}>#{reserva.codigo || reserva.id.slice(0,8).toUpperCase()}</span>
          </div>

          <hr style={s.hr}/>

          <p style={s.secTit}>DETALLES</p>
          <Fila label="Cancha"   valor={reserva.cancha==='completa'?'Cancha Completa':'Cancha 3x3'} />
          <Fila label="Fecha"    valor={fmtFecha(reserva.fecha)} />
          <Fila label="Horario"  valor={`${reserva.horaInicio} – ${reserva.horaFin}`} />
          <Fila label="Duración" valor={`${horas} hora${horas!==1?'s':''}`} />

          <hr style={s.hr}/>

          <p style={s.secTit}>RESPONSABLE</p>
          <Fila label="Nombre"   valor={reserva.nombre} />
          {reserva.telefono && <Fila label="Teléfono" valor={reserva.telefono} />}

          <hr style={s.hr}/>

          <p style={s.secTit}>PAGO</p>
          <Fila label={`Tarifa × ${horas}h`} valor={`${horas} × ${cop(porHora)}`} />

          <div style={{...s.totalRow, borderColor: color}}>
            <span style={s.totalLbl}>TOTAL</span>
            <span style={{...s.totalVal, color}}>{cop(total)}</span>
          </div>

          <hr style={s.hr}/>

          <div style={s.footer}>
            <p style={s.fSub}>Emitido: {fmtEmision(reserva.creadoEn)}</p>
            <p style={s.fSub}>Estado: <span style={{color:'#16a34a',fontWeight:'700'}}>ACTIVA</span></p>
            <p style={{...s.fSub, textAlign:'center', marginTop:'10px', opacity:0.5}}>
              Gracias por reservar con CourtControl
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}

function Fila({ label, valor }) {
  return (
    <div style={{display:'flex',justifyContent:'space-between',padding:'6px 0',borderBottom:'1px solid #e2e8f0'}}>
      <span style={{color:'#64748b',fontSize:'0.82rem'}}>{label}</span>
      <span style={{color:'#0f172a',fontSize:'0.82rem',fontWeight:'600',textAlign:'right',maxWidth:'60%'}}>{valor}</span>
    </div>
  )
}

const s = {
  overlay: { position:'fixed',inset:0,background:'rgba(15,23,42,0.5)',display:'flex',alignItems:'center',justifyContent:'center',zIndex:2000,padding:'16px' },
  wrap: { width:'100%',maxWidth:'440px',maxHeight:'90vh',overflowY:'auto',display:'flex',flexDirection:'column',gap:'10px' },
  acciones: { display:'flex',gap:'10px',justifyContent:'flex-end' },
  btnPrint: { background:'#ea580c',border:'none',borderRadius:'8px',padding:'8px 16px',color:'#fff',fontWeight:'700',fontSize:'0.85rem' },
  btnCerrar: { background:'#fff',border:'1px solid #e2e8f0',borderRadius:'8px',padding:'8px 16px',color:'#475569',fontWeight:'600',fontSize:'0.85rem' },
  recibo: { background:'#ffffff',border:'1px solid #e2e8f0',borderRadius:'14px',padding:'28px',boxShadow:'0 8px 30px rgba(0,0,0,0.12)' },
  rHeader: { display:'flex',alignItems:'center',gap:'12px',marginBottom:'20px' },
  iconBox: { width:'52px',height:'52px',borderRadius:'12px',display:'flex',alignItems:'center',justifyContent:'center' },
  marca: { fontWeight:'800',fontSize:'1.25rem' },
  marcaSub: { color:'#94a3b8',fontSize:'0.75rem' },
  reciboTit: { textAlign:'center',fontWeight:'700',fontSize:'0.75rem',letterSpacing:'2.5px',color:'#94a3b8',marginBottom:'16px' },
  codigoBox: { border:'1px solid',borderRadius:'8px',padding:'12px 16px',display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'16px' },
  codLabel: { fontSize:'0.72rem',color:'#64748b' },
  codigo: { fontWeight:'800',fontSize:'1.1rem',letterSpacing:'2px' },
  hr: { border:'none',borderTop:'1px dashed #e2e8f0',margin:'16px 0' },
  secTit: { fontSize:'0.65rem',fontWeight:'700',letterSpacing:'1.5px',color:'#94a3b8',textTransform:'uppercase',marginBottom:'10px' },
  totalRow: { display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:'10px',padding:'10px 0',borderTop:'2px solid' },
  totalLbl: { fontWeight:'800',color:'#0f172a',fontSize:'0.95rem' },
  totalVal: { fontWeight:'800',fontSize:'1.4rem' },
  footer: { marginTop:'4px' },
  fSub: { color:'#94a3b8',fontSize:'0.75rem',marginBottom:'3px' },
}

export default ReceiptModal
