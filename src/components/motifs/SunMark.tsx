type SunMarkProps = {
  className?: string;
};

/** Compact sun-with-rays icon used as the brand mark (logo, bullets, small accents). */
export function SunMark({ className = "h-8 w-8" }: SunMarkProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <line x1="24" y1="2" x2="24" y2="9" />
        <line x1="24" y1="39" x2="24" y2="46" />
        <line x1="2" y1="24" x2="9" y2="24" />
        <line x1="39" y1="24" x2="46" y2="24" />
        <line x1="8.6" y1="8.6" x2="13.6" y2="13.6" />
        <line x1="34.4" y1="34.4" x2="39.4" y2="39.4" />
        <line x1="8.6" y1="39.4" x2="13.6" y2="34.4" />
        <line x1="34.4" y1="13.6" x2="39.4" y2="8.6" />
      </g>
      <circle cx="24" cy="24" r="10" fill="currentColor" />
    </svg>
  );
}
