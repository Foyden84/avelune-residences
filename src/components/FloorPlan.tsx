/** A simple placeholder floor plan, laid out from the residence's room counts. Not a real plan. */
export default function FloorPlan({ bedrooms, bathrooms, name }: { bedrooms: number; bathrooms: number; name: string }) {
  const W = 600;
  const H = 360;
  const bedW = (W - 40) / bedrooms;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`Placeholder floor plan for ${name}: living and dining, kitchen, terrace, ${bedrooms} bedrooms and ${bathrooms} bathrooms.`}
      className="h-auto w-full text-navy"
    >
      <defs>
        <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" strokeOpacity="0.12" strokeWidth="2" />
        </pattern>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        {/* Outer wall */}
        <rect x="20" y="20" width={W - 40} height={H - 90} />
        {/* Terrace */}
        <rect x="20" y={H - 62} width={W - 40} height="42" fill="url(#hatch)" strokeDasharray="4 4" />
        {/* Living / kitchen split */}
        <line x1="20" y1="150" x2={W - 20} y2="150" />
        <line x1="390" y1="150" x2="390" y2={H - 70} />
        {/* Bedrooms along the top */}
        {Array.from({ length: bedrooms - 1 }, (_, i) => (
          <line key={i} x1={20 + bedW * (i + 1)} y1="20" x2={20 + bedW * (i + 1)} y2="150" />
        ))}
        {/* Arched openings to terrace */}
        {[110, 230, 350, 470].map((x) => (
          <path key={x} d={`M${x - 22} ${H - 70} a22 22 0 0 1 44 0`} strokeOpacity="0.6" />
        ))}
      </g>
      <g fill="currentColor" fontFamily="var(--font-manrope), sans-serif" fontSize="11" letterSpacing="1.2" textAnchor="middle">
        {Array.from({ length: bedrooms }, (_, i) => (
          <text key={i} x={20 + bedW * i + bedW / 2} y="90">
            {i === 0 ? "PRIMARY SUITE" : `BEDROOM ${i + 1}`}
          </text>
        ))}
        <text x="205" y="215">LIVING · DINING</text>
        <text x="490" y="215">KITCHEN</text>
        <text x={W / 2} y={H - 36}>TERRACE</text>
      </g>
    </svg>
  );
}
