// A small train facing right. Decoration only.
function Train({ className = '' }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 330 58" className={className}>
      {[0, 108].map((x) => (
        <g key={x} transform={`translate(${x})`}>
          <path fill="#2b0f1b" d="M98 36h14v5H98Z" />
          <rect width="102" height="44" y="4" rx="6" fill="#fff" />
          <path fill="#7d3049" d="M0 30h102v12a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z" />
          <path fill="#e0b25c" d="M0 28h102v4H0Z" />
          {[10, 31, 52, 73].map((left) => (
            <rect key={left} x={left} y="12" width="15" height="11" rx="2" fill="#1f5f4b" />
          ))}
          <g fill="#2b0f1b">
            <circle cx="18" cy="50" r="7" />
            <circle cx="36" cy="50" r="7" />
            <circle cx="66" cy="50" r="7" />
            <circle cx="84" cy="50" r="7" />
          </g>
        </g>
      ))}
      <g transform="translate(216)">
        <path fill="#fff" d="M6 4h66c18 0 34 14 40 32v6a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6V10a6 6 0 0 1 6-6Z" />
        <path fill="#7d3049" d="M0 30h109l3 8v4a6 6 0 0 1-6 6H6a6 6 0 0 1-6-6Z" />
        <path fill="#e0b25c" d="M0 28h108l2 4H0Z" />
        <path fill="#1f5f4b" d="M70 11c12 1 22 6 28 13H70Z" />
        <path stroke="#a9c6b9" strokeWidth="3" d="M12 13h44M12 19h44" />
        <circle cx="106" cy="37" r="3" fill="#fff" />
        <g fill="#2b0f1b">
          <circle cx="20" cy="50" r="7" />
          <circle cx="38" cy="50" r="7" />
          <circle cx="76" cy="50" r="7" />
          <circle cx="94" cy="50" r="7" />
        </g>
      </g>
    </svg>
  )
}

export default Train
