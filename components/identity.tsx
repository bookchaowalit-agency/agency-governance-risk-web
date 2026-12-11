import { site } from '@/lib/site';

// Governance & Risk identity (DESIGN.md "Identity"): a boardroom seen from above.
// The mark is the board table with the chair's seat in amber; the hero exhibit shows
// the board above three lines of oversight, each feeding the control register. Decorative only.

export function BrandMark({ className = 'brand-mark' }: { className?: string }) {
  return (
    <svg className={`${className} gov-mark`} viewBox="0 0 44 44" width="44" height="44" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="42" height="42" rx="3" className="gov-mark-plate" />
      <rect x="12" y="15" width="20" height="14" rx="7" className="gov-mark-table" />
      <circle cx="22" cy="8.5" r="3" className="gov-mark-chair" />
      <circle cx="15" cy="35.5" r="2.4" className="gov-mark-seat" />
      <circle cx="22" cy="35.5" r="2.4" className="gov-mark-seat" />
      <circle cx="29" cy="35.5" r="2.4" className="gov-mark-seat" />
      <circle cx="6.5" cy="22" r="2.4" className="gov-mark-seat" />
      <circle cx="37.5" cy="22" r="2.4" className="gov-mark-seat" />
      <path d="M17 22h10" className="gov-mark-rule" />
    </svg>
  );
}

const lines = [
  { x: 24, title: 'LINE 1', role: 'OPERATE' },
  { x: 204, title: 'LINE 2', role: 'OVERSEE' },
  { x: 384, title: 'LINE 3', role: 'ASSURE' },
];

export function HeroArt() {
  const scope = site.scope.slice(0, 4);
  const seats = [130, 180, 230, 330, 380, 430];
  return (
    <div className="gov-art" aria-hidden="true">
      <svg viewBox="0 0 560 420" role="presentation" focusable="false">
        {/* Board table seen from above. */}
        <rect x="110" y="38" width="340" height="62" rx="31" className="gov-table" />
        {seats.map((x) => <circle key={`t${x}`} cx={x} cy="24" r="8" className="gov-seat" />)}
        {seats.map((x) => <circle key={`b${x}`} cx={x} cy="114" r="8" className="gov-seat" />)}
        <circle cx="94" cy="69" r="9" className="gov-chair" />
        <circle cx="466" cy="69" r="8" className="gov-seat" />
        <text x="280" y="74" className="gov-label gov-label-strong" textAnchor="middle">THE BOARD</text>

        {/* Reporting lines up to the board. */}
        {lines.map((line) => <path key={`r${line.x}`} d={`M${line.x + 76} 150 V128`} className="gov-report" />)}
        <path d="M100 150 H460" className="gov-bus" />

        {/* Three lines of oversight. */}
        {lines.map((line, index) => (
          <g key={line.title} transform={`translate(${line.x} 158)`}>
            <rect width="152" height="150" className={index === 1 ? 'gov-lane gov-lane-mid' : 'gov-lane'} />
            <rect width="152" height="30" className="gov-lane-head" />
            <text x="12" y="20" className="gov-label gov-label-head">{line.title}</text>
            <text x="140" y="20" className="gov-label gov-label-head" textAnchor="end">{line.role}</text>
            {[0, 1, 2, 3].map((row) => (
              <g key={row} transform={`translate(12 ${46 + row * 26})`}>
                <rect width="12" height="12" className="gov-box" />
                {row < 3 - index + 1 ? <path d="M2.5 6.5l3 3 5-6.5" className="gov-tick" /> : null}
                <rect x="20" y="4" width={row % 2 ? 70 : 96} height="4" className="gov-bar" />
              </g>
            ))}
          </g>
        ))}

        {/* The control register strip the three lines feed. */}
        <path d="M100 308 V326 M280 308 V326 M460 308 V326" className="gov-report" />
        <rect x="24" y="326" width="512" height="70" className="gov-register" />
        <text x="36" y="346" className="gov-label">CONTROL REGISTER · OWNER / EVIDENCE</text>
        {scope.map((label, index) => (
          <g key={label} transform={`translate(${36 + index * 126} 358)`}>
            <rect width="116" height="26" rx="2" className="gov-chip" />
            <text x="8" y="17" className="gov-label gov-chip-text">{label.length > 17 ? `${label.slice(0, 16)}…` : label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
