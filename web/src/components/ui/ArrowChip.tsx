/**
 * Small arrow chip used inside buttons and external links.
 * It nudges up and right when a parent with `group/link` is hovered.
 */
export function ArrowChip({ bare = false, className = "" }: { bare?: boolean; className?: string }) {
  return (
    <span
      className={`inline-grid size-4 place-items-center rounded-full transition-transform duration-300 ease-soft group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 ${
        bare ? "" : "bg-[rgb(127_127_140/0.18)]"
      } ${className}`}
      aria-hidden="true"
    >
      <svg
        width="8"
        height="8"
        viewBox="0 0 8 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M1.5 6.5 6.5 1.5M2.5 1.5h4v4" />
      </svg>
    </span>
  );
}
