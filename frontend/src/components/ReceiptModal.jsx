// Modal de recibo — imprimible y con resumen completo de la reserva
function ReceiptModal({ reserva, onCerrar }) {
  const cop = n => new Intl.NumberFormat('es-CO', {
    style: 'currency', currency: 'COP', minimumFractionDigits: 0
  }).format(n)

  const formatFecha = f => {
    const d = new Date(f + 'T00:00:00')
    return d.toLocaleDateString('es-CO', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  }

  const formatEmision = iso => {
    const d = new Date(iso)
    return d.toLocaleString('es-CO', {
      day: '2-digit', month: '2-digit', year: 'numeric',
      hour: '2-digit', minute: '2-digit',
    })
  }

  // Calcula duración en horas
  const [h1, m1] = reserva.horaInicio.split(':').map(Number)
  const [h2, m2] = reserva.horaFin.split(':').map(Number)
  const minutos  = (h2 * 60 + m2) - (h1 * 60 + m1)
  const horas    = Math.ceil(minutos / 60)
  const porHora  = reserva.cancha === 'completa' ? 30000 : 15000

  return (
    <div style={s.overlay} onClick={onCerrar}>
      <div style={s.modal} onClick={e => e.stopPropagation()}>

        {/* Botones de acción */}
        <div style={s.acciones}>
          <button style={s.btnPrint} onClick={() => window.print()}>🖨 Imprimir</button>
          <button style={s.btnCerrar} onClick={onCerrar}>✕ Cerrar</button>
        </div>

        {/* ── Recibo imprimible ───────────────────────────────────────── */}
        <div className="receipt-printable" style={s.recibo}>

          {/* Header */}
          <div style={s.reciboHeader}>
            <span style={s.ballIcon}>🏀</span>
            <div>
              <h2 style={s.marca}>CourtControl</h2>
              <p style={s.marcaSub}>Canchas de Baloncesto · Bucaramanga</p>
            </div>
          </div>

          <div style={s.titulo}>RECIBO DE RESERVA</div>

          {/* Código */}
          <div style={s.codigoBox}>
            <span style={s.codigoLabel}>Código de reserva</span>
            <span style={s.codigo}>#{reserva.codigo || reserva.id.slice(0,8).toUpperCase()}</span>
          </div>

          <div style={s.separador} />

          {/* Detalles de la reserva */}
          <div style={s.seccion}>
            <p style={s.secTitulo}>DETALLES DE LA RESERVA</p>
            <Fila label="Cancha"   valor={reserva.cancha === 'completa' ? 'Cancha Completa' : 'Cancha 3x3'} />
            <Fila label="Fecha"    valor={formatFecha(reserva.fecha)} />
            <Fila label="Horario"  valor={`${reserva.horaInicio} – ${reserva.horaFin}`} />
            <Fila label="Duración" valor={`${horas} hora${horas !== 1 ? 's' : ''}`} />
          </div>

          <div style={s.separador} />

          {/* Datos del responsable */}
          <div style={s.seccion}>
            <p style={s.secTitulo}>RESPONSABLE</p>
            <Fila label="Nombre"   valor={reserva.nombre} />
            {reserva.telefono && <Fila label="Teléfono" valor={reserva.telefono} />}
          </div>

          <div style={s.separador} />

          {/* Resumen de pago */}
          <div style={s.seccion}>
            <p style={s.secTitulo}>RESUMEN DE PAGO</p>
            <Fila label={`Tarifa × ${horas}h`} valor={`${horas} × ${cop(porHora)}`} />
            <div style={s.totalRow}>
              <span style={s.totalLabel}>TOTAL</span>
              <span style={s.totalValor}>{cop(reserva.precio || horas * porHora)}</span>
            </div>
          </div>

          <div style={s.separador} />

          {/* Footer */}
          <div style={s.footer}>
            <p style={s.footerSub}>Emitido: {formatEmision(reserva.creadoEn)}</p>
            <p style={s.footerSub}>Estado: <span style={{ color: '#22c55e', fontWeight: '700' }}>ACTIVA</span></p>
            <p style={{ ...s.footerSub, marginTop: '10px', textAlign: 'center', opacity: 0.5 }}>
              CourtControl · Gracias por reservar con nosotros
            </p>
          </div>

        </div>
        {/* ── fin recibo ──────────────────────────────────────────────── */}

      </div>
    </div>
  )
}

// Componente auxiliar para filas del recibo
function Fila({ label, valor }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid #1e3050' }}>
      <span style={{ color: '#5a7499', fontSize: '0.82rem' }}>{label}</span>
      <span style={{ color: '#f0f6ff', fontSize: '0.82rem', fontWeight: '600', textAlign: 'right', maxWidth: '60%' }}>{valor}</span>
    </div>
  )
}

const s = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.8)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 2000, padding: '16px',
  },
  modal: {
    width: '100%', maxWidth: '460px',
    maxHeight: '90vh', overflowY: 'auto',
    display: 'flex', flexDirection: 'column', gap: '12px',
  },
  acciones: {
    display: 'flex', gap: '10px', justifyContent: 'flex-end',
  },
  btnPrint: {
    background: '#f97316', border: 'none',
    borderRadius: '8px', padding: '8px 16px',
    color: '#fff', fontWeight: '700', fontSize: '0.85rem',
  },
  btnCerrar: {
    background: '#162032', border: '1px solid #1e3050',
    borderRadius: '8px', padding: '8px 16px',
    color: '#f0f6ff', fontWeight: '600', fontSize: '0.85rem',
  },
  recibo: {
    background: '#0f1929',
    border: '1px solid #1e3050',
    borderRadius: '14px',
    padding: '28px',
    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
  },
  reciboHeader: {
    display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px',
  },
  ballIcon: { fontSize: '2.2rem' },
  marca: { color: '#f97316', fontWeight: '800', fontSize: '1.3rem' },
  marcaSub: { color: '#5a7499', fontSize: '0.78rem' },
  titulo: {
    textAlign: 'center',
    fontWeight: '800',
    fontSize: '0.85rem',
    letterSpacing: '2px',
    color: '#5a7499',
    marginBottom: '16px',
  },
  codigoBox: {
    background: '#162032',
    borderRadius: '8px',
    padding: '12px 16px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
    border: '1px solid #1e3050',
  },
  codigoLabel: { fontSize: '0.75rem', color: '#5a7499' },
  codigo: { fontWeight: '800', fontSize: '1.1rem', color: '#f97316', letterSpacing: '2px' },
  separador: { borderTop: '1px dashed #1e3050', margin: '16px 0' },
  seccion: {},
  secTitulo: {
    fontSize: '0.68rem', fontWeight: '700', letterSpacing: '1.5px',
    color: '#3b82f6', textTransform: 'uppercase', marginBottom: '10px',
  },
  totalRow: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    marginTop: '10px', padding: '10px 0',
    borderTop: '2px solid #f97316',
  },
  totalLabel: { fontWeight: '800', color: '#f0f6ff', fontSize: '0.95rem' },
  totalValor: { fontWeight: '800', color: '#f97316', fontSize: '1.3rem' },
  footer: { marginTop: '8px' },
  footerSub: { color: '#5a7499', fontSize: '0.75rem', marginBottom: '3px' },
}

export default ReceiptModal
