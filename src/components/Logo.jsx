// The Go Surf Girl symbol: sun rising over the horizon, with two swell lines.
// Rays and waves are grouped so CSS can animate them (see .logo-rays / .logo-waves).
export default function Logo({ stroke = 'currentColor', strokeWidth = 2.4, label, className }) {
  const a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true }
  return (
    <svg
      className={className}
      viewBox="8 14 104 60"
      fill="none"
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      {...a11y}
    >
      <path className="logo-rays" d="M79.9 34.5 L85.1 31.5 M73.2 27.2 L76.6 22.2 M60 23 L60 17 M46.8 27.2 L43.4 22.2 M40.1 34.5 L34.9 31.5" />
      <path d="M42 46 A18 18 0 0 1 78 46" />
      <path d="M10 46 H110" />
      <g className="logo-waves">
        <path d="M30 58 C 40 54, 50 62, 60 58 S 80 54, 90 58" />
        <path d="M44 69 C 50 66, 56 72, 62 69 S 72 66, 76 69" />
      </g>
    </svg>
  )
}
