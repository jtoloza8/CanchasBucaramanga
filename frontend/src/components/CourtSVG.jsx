function CanchaCompleta() {
  return (
    <svg viewBox="0 0 600 320" width="100%" style={{ borderRadius: '8px', display: 'block' }}>
      <defs>
        <pattern id="wood" patternUnits="userSpaceOnUse" width="30" height="30">
          <rect width="30" height="30" fill="#b5651d"/>
          <line x1="0" y1="0" x2="30" y2="0" stroke="#a0522d" strokeWidth="0.5" opacity="0.5"/>
        </pattern>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Suelo */}
      <rect width="600" height="320" fill="url(#wood)" rx="8"/>
      {/* Overlay oscuro en bordes */}
      <rect width="600" height="320" fill="rgba(0,0,0,0.12)" rx="8"/>

      {/* Línea exterior */}
      <rect x="14" y="14" width="572" height="292" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="3" rx="2"/>

      {/* Línea central */}
      <line x1="300" y1="14" x2="300" y2="306" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>

      {/* Círculo central */}
      <circle cx="300" cy="160" r="50" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <circle cx="300" cy="160" r="4"  fill="rgba(255,255,255,0.9)"/>
      {/* Semicírculo central izq */}
      <path d="M300,110 A50,50 0 0,0 300,210" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="6,4"/>
      {/* Semicírculo central der */}
      <path d="M300,110 A50,50 0 0,1 300,210" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeDasharray="6,4"/>

      {/* ZONA IZQUIERDA */}
      <rect x="14" y="100" width="140" height="120" fill="rgba(249,115,22,0.08)" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      {/* Zona restringida izq */}
      <rect x="14" y="120" width="65" height="80" fill="rgba(249,115,22,0.12)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5"/>
      {/* Arco tiro libre izq */}
      <path d="M154,100 A70,70 0 0,1 154,220" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      {/* Tres puntos izq */}
      <path d="M14,46 L90,46" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <path d="M14,274 L90,274" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <path d="M90,46 A180,180 0 0,1 90,274" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      {/* Tablero izq */}
      <rect x="14" y="136" width="6" height="48" fill="rgba(255,255,255,0.7)" rx="1"/>
      {/* Aro izq */}
      <circle cx="36" cy="160" r="14" fill="none" stroke="rgba(249,115,22,0.9)" strokeWidth="2.5" filter="url(#glow)"/>
      <circle cx="36" cy="160" r="4"  fill="rgba(249,115,22,0.8)"/>

      {/* ZONA DERECHA */}
      <rect x="446" y="100" width="140" height="120" fill="rgba(59,130,246,0.08)" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <rect x="521" y="120" width="65" height="80" fill="rgba(59,130,246,0.12)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5"/>
      <path d="M446,100 A70,70 0 0,0 446,220" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <path d="M586,46 L510,46" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <path d="M586,274 L510,274" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <path d="M510,46 A180,180 0 0,0 510,274" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <rect x="580" y="136" width="6" height="48" fill="rgba(255,255,255,0.7)" rx="1"/>
      <circle cx="564" cy="160" r="14" fill="none" stroke="rgba(249,115,22,0.9)" strokeWidth="2.5" filter="url(#glow)"/>
      <circle cx="564" cy="160" r="4"  fill="rgba(249,115,22,0.8)"/>

      {/* Label */}
      <text x="300" y="165" textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize="13" fontWeight="800" letterSpacing="3">
        CANCHA COMPLETA
      </text>
    </svg>
  )
}

function Cancha3x3() {
  return (
    <svg viewBox="0 0 340 320" width="100%" style={{ borderRadius: '8px', display: 'block' }}>
      <defs>
        <pattern id="wood2" patternUnits="userSpaceOnUse" width="30" height="30">
          <rect width="30" height="30" fill="#b5651d"/>
          <line x1="0" y1="0" x2="30" y2="0" stroke="#a0522d" strokeWidth="0.5" opacity="0.5"/>
        </pattern>
        <filter id="glow2">
          <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
          <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      <rect width="340" height="320" fill="url(#wood2)" rx="8"/>
      <rect width="340" height="320" fill="rgba(0,0,0,0.12)" rx="8"/>

      {/* Línea exterior */}
      <rect x="14" y="14" width="312" height="292" fill="none" stroke="rgba(255,255,255,0.9)" strokeWidth="3" rx="2"/>
      {/* Línea de medio campo */}
      <line x1="170" y1="14" x2="170" y2="306" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeDasharray="10,6"/>

      {/* ZONA */}
      <rect x="14" y="100" width="150" height="120" fill="rgba(59,130,246,0.1)" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <rect x="14" y="120" width="70"  height="80"  fill="rgba(59,130,246,0.15)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5"/>
      {/* Arco tiro libre */}
      <path d="M164,100 A80,80 0 0,1 164,220" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      {/* Tres puntos */}
      <path d="M14,40 L80,40" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <path d="M14,280 L80,280" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      <path d="M80,40 A210,210 0 0,1 80,280" fill="none" stroke="rgba(255,255,255,0.85)" strokeWidth="2"/>
      {/* Tablero */}
      <rect x="14" y="136" width="6" height="48" fill="rgba(255,255,255,0.7)" rx="1"/>
      {/* Aro */}
      <circle cx="40" cy="160" r="16" fill="none" stroke="rgba(249,115,22,0.9)" strokeWidth="2.5" filter="url(#glow2)"/>
      <circle cx="40" cy="160" r="5"  fill="rgba(249,115,22,0.8)"/>

      {/* Label */}
      <text x="240" y="165" textAnchor="middle" fill="rgba(255,255,255,0.22)" fontSize="20" fontWeight="900" letterSpacing="2">
        3×3
      </text>
    </svg>
  )
}

function CourtSVG({ tipo }) {
  return tipo === 'completa' ? <CanchaCompleta /> : <Cancha3x3 />
}

export default CourtSVG
