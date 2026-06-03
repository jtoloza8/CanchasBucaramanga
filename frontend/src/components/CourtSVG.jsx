// Visualización SVG de cada cancha de baloncesto

// Cancha completa (28m x 15m) con líneas reglamentarias
function CanchaCompleta() {
  return (
    <svg viewBox="0 0 560 300" width="100%" style={{ maxWidth: 480, borderRadius: 8 }}>
      {/* Piso */}
      <rect width="560" height="300" fill="#c2813a" rx="6" />
      {/* Líneas del tablón */}
      {[0,40,80,120,160,200,240,280,320,360,400,440,480,520,560].map(x => (
        <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="#a0692a" strokeWidth="1" opacity="0.4" />
      ))}
      {/* Borde de cancha */}
      <rect x="10" y="10" width="540" height="280" fill="none" stroke="white" strokeWidth="3" />
      {/* Línea central */}
      <line x1="280" y1="10" x2="280" y2="290" stroke="white" strokeWidth="2" />
      {/* Círculo central */}
      <circle cx="280" cy="150" r="40" fill="none" stroke="white" strokeWidth="2" />
      <circle cx="280" cy="150" r="3" fill="white" />

      {/* Zona izquierda */}
      <rect x="10" y="90" width="120" height="120" fill="none" stroke="white" strokeWidth="2" />
      <rect x="10" y="110" width="55" height="80" fill="none" stroke="white" strokeWidth="2" />
      {/* Tiro libre izquierdo */}
      <path d="M130,90 A60,60 0 0,1 130,210" fill="none" stroke="white" strokeWidth="2" />
      {/* Aro izquierdo */}
      <circle cx="30" cy="150" r="11" fill="none" stroke="#e2e8f0" strokeWidth="2" />
      <circle cx="30" cy="150" r="3" fill="#e2e8f0" />
      {/* Tres puntos izquierda */}
      <path d="M10,60 A170,170 0 0,1 10,240" fill="none" stroke="white" strokeWidth="2" strokeDasharray="none" />

      {/* Zona derecha */}
      <rect x="430" y="90" width="120" height="120" fill="none" stroke="white" strokeWidth="2" />
      <rect x="495" y="110" width="55" height="80" fill="none" stroke="white" strokeWidth="2" />
      {/* Tiro libre derecho */}
      <path d="M430,90 A60,60 0 0,0 430,210" fill="none" stroke="white" strokeWidth="2" />
      {/* Aro derecho */}
      <circle cx="530" cy="150" r="11" fill="none" stroke="#e2e8f0" strokeWidth="2" />
      <circle cx="530" cy="150" r="3" fill="#e2e8f0" />
      {/* Tres puntos derecha */}
      <path d="M550,60 A170,170 0 0,0 550,240" fill="none" stroke="white" strokeWidth="2" />

      {/* Label */}
      <text x="280" y="155" textAnchor="middle" fill="white" fontSize="11" opacity="0.7" fontWeight="bold">
        CANCHA COMPLETA
      </text>
    </svg>
  )
}

// Media cancha 3x3
function Cancha3x3() {
  return (
    <svg viewBox="0 0 300 300" width="100%" style={{ maxWidth: 280, borderRadius: 8 }}>
      {/* Piso */}
      <rect width="300" height="300" fill="#c2813a" rx="6" />
      {/* Líneas del tablón */}
      {[0,40,80,120,160,200,240,280].map(x => (
        <line key={x} x1={x} y1="0" x2={x} y2="300" stroke="#a0692a" strokeWidth="1" opacity="0.4" />
      ))}
      {/* Borde */}
      <rect x="10" y="10" width="280" height="280" fill="none" stroke="white" strokeWidth="3" />
      {/* Zona */}
      <rect x="10" y="85" width="130" height="130" fill="none" stroke="white" strokeWidth="2" />
      {/* Tiro libre */}
      <path d="M140,85 A65,65 0 0,1 140,215" fill="none" stroke="white" strokeWidth="2" />
      {/* Aro */}
      <circle cx="30" cy="150" r="13" fill="none" stroke="#e2e8f0" strokeWidth="2.5" />
      <circle cx="30" cy="150" r="4" fill="#e2e8f0" />
      {/* Tabla */}
      <rect x="10" y="120" width="8" height="60" fill="#e2e8f0" opacity="0.6" />
      {/* Tres puntos */}
      <path d="M10,40 A200,200 0 0,1 10,260" fill="none" stroke="white" strokeWidth="2" />
      {/* Línea de medio campo */}
      <line x1="150" y1="10" x2="150" y2="290" stroke="white" strokeWidth="2" strokeDasharray="8,6" />

      {/* Label */}
      <text x="220" y="155" textAnchor="middle" fill="white" fontSize="11" opacity="0.7" fontWeight="bold">3x3</text>
    </svg>
  )
}

// Componente exportado: recibe el tipo de cancha y renderiza la SVG correcta
function CourtSVG({ tipo }) {
  return tipo === 'completa' ? <CanchaCompleta /> : <Cancha3x3 />
}

export default CourtSVG
