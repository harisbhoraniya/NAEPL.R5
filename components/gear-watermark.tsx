type GearProps = { className?: string };

export function GearWatermark({ className = "" }: GearProps) {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      className={`gear-spin pointer-events-none text-primary ${className}`}
      fill="none"
      stroke="currentColor"
    >
      {/* teeth: thick dashed ring */}
      <circle cx="200" cy="200" r="160" strokeWidth="26" strokeDasharray="20 19.27" />
      {/* body rings */}
      <circle cx="200" cy="200" r="142" strokeWidth="6" />
      <circle cx="200" cy="200" r="110" strokeWidth="2" />
      <circle cx="200" cy="200" r="48" strokeWidth="6" />
      <circle cx="200" cy="200" r="18" strokeWidth="2" />
      {/* spokes */}
      {Array.from({ length: 6 }).map((_, i) => (
        <line
          key={i}
          x1="200"
          y1="152"
          x2="200"
          y2="90"
          strokeWidth="6"
          transform={`rotate(${i * 60} 200 200)`}
        />
      ))}
    </svg>
  );
}
