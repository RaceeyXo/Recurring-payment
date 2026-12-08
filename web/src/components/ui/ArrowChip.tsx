/** Small arrow chip used inside buttons and external links. */
export function ArrowChip() {
  return (
    <span className="chip-arrow" aria-hidden="true">
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none" stroke="currentColor" strokeWidth="1.400" strokeLinecap="round" strokeLinejoin="round">
        <path d="M1.500 6.500 6.500 1.500M2.500 1.500h4v4" />
      </svg>
    </span>
  );
}
