/** The site mark: a rounded tile with two offset bars, read as an interval. */
export function Mark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <defs>
        <linearGradient id="mark-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b4bff" />
          <stop offset="0.550" stopColor="#8a5cff" />
          <stop offset="1" stopColor="#ff8a5c" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="url(#mark-g)" />
      <rect x="8" y="9.500" width="12" height="5" rx="2.500" fill="#fff" />
      <rect x="12" y="17.500" width="12" height="5" rx="2.500" fill="#fff" opacity="0.850" />
    </svg>
  );
}
