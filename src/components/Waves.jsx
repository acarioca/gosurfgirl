// Layered, endlessly rolling waves. Each path is exactly two periods wide,
// so sliding it left by 50% loops seamlessly.
const PATH = 'M0 40 C 240 80, 480 80, 720 40 S 1200 0, 1440 40 S 1920 80, 2160 40 S 2640 0, 2880 40 V120 H0 Z'

export default function Waves({ className = '', colors = ['var(--blue-light)', 'var(--blue)', 'var(--sand)'] }) {
  return (
    <div className={`waves ${className}`.trim()} aria-hidden="true">
      {colors.map((color, i) => (
        <svg key={i} className={`wave wave-${i}`} viewBox="0 0 2880 120" preserveAspectRatio="none">
          <path d={PATH} style={{ fill: color }} />
        </svg>
      ))}
    </div>
  )
}
