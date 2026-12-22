interface EditorialMotifProps {
  variant?: 'divider' | 'arc' | 'frame-corner';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Restrained architectural line-art graphics inspired by optical geometry
 * and print registration marks (no generic camera icons).
 */
export default function EditorialMotif({
  variant = 'divider',
  tone = 'light',
  className = '',
}: EditorialMotifProps) {
  const strokeMain = tone === 'dark' ? '#E5AD43' : '#C99632';
  const strokeSub = tone === 'dark' ? '#4A4C54' : '#DCD2BF';

  if (variant === 'arc') {
    return (
      <svg
        viewBox="0 0 360 360"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <circle cx="240" cy="180" r="155" stroke={strokeSub} strokeWidth="0.8" />
        <circle cx="240" cy="180" r="115" stroke={strokeMain} strokeWidth="0.9" strokeOpacity="0.65" />
        <circle cx="240" cy="180" r="74" stroke={strokeSub} strokeWidth="0.7" strokeDasharray="4 6" />
        <line x1="60" y1="180" x2="360" y2="180" stroke={strokeSub} strokeWidth="0.7" />
        <line x1="240" y1="10" x2="240" y2="350" stroke={strokeSub} strokeWidth="0.7" />
      </svg>
    );
  }

  return (
    <div
      aria-hidden="true"
      className={`flex items-center gap-4 w-full ${className}`}
    >
      <span className="h-px flex-1" style={{ backgroundColor: strokeSub }} />
      <svg
        width="38"
        height="14"
        viewBox="0 0 38 14"
        fill="none"
        className="shrink-0"
      >
        <line x1="0" y1="7" x2="11" y2="7" stroke={strokeMain} strokeWidth="1.2" />
        <rect
          x="19"
          y="2.2"
          width="6.8"
          height="6.8"
          transform="rotate(45 19 2.2)"
          stroke={strokeMain}
          strokeWidth="1.1"
        />
        <line x1="27" y1="7" x2="38" y2="7" stroke={strokeMain} strokeWidth="1.2" />
      </svg>
      <span className="h-px flex-1" style={{ backgroundColor: strokeSub }} />
    </div>
  );
}
