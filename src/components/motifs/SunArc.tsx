type SunArcProps = {
  className?: string;
  rays?: number;
};

/**
 * The site's recurring visual signature: a sunrise arc fanned by rays.
 * Colored entirely via `currentColor` (text-* utility) so it adapts to any background.
 */
export function SunArc({ className = "h-40 w-auto", rays = 14 }: SunArcProps) {
  const cx = 100;
  const cy = 100;
  const rayInner = 64;

  const lines = Array.from({ length: rays }, (_, i) => {
    const t = i / (rays - 1);
    const angle = Math.PI * t;
    const outer = i % 2 === 0 ? 98 : 84;
    const x1 = cx + rayInner * Math.cos(angle);
    const y1 = cy - rayInner * Math.sin(angle);
    const x2 = cx + outer * Math.cos(angle);
    const y2 = cy - outer * Math.sin(angle);
    return { x1, y1, x2, y2, key: i };
  });

  return (
    <svg viewBox="0 0 200 108" className={className} aria-hidden="true" fill="none">
      <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
        {lines.map((l) => (
          <line key={l.key} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
        ))}
      </g>
      <path
        d={`M ${cx - 60} ${cy} A 60 60 0 0 1 ${cx + 60} ${cy}`}
        stroke="currentColor"
        strokeWidth="3"
      />
    </svg>
  );
}
