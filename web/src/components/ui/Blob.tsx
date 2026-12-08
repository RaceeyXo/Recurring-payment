import type { ReactNode } from "react";

const shapes = [
  "M36 4c9 0 14 5 18 9s10 9 10 19-5 15-10 20-9 8-18 8-13-3-18-8S8 42 8 32s5-15 10-19S27 4 36 4Z",
  "M36 5c6 0 9 4 14 5s11 3 12 10-2 10-2 15 3 10-1 16-10 5-15 7-8 6-15 4-8-7-13-10-9-5-9-12 4-9 5-14 1-11 7-15 11-6 17-6Z",
  "M36 4c5 0 8 4 12 6s10 2 12 8-1 9-1 14 4 9 1 15-9 6-13 8-7 7-13 6-8-5-12-8-10-4-11-10 2-9 2-14-3-10 0-15 9-5 13-7 5-3 10-3Z",
];

/**
 * Wobbly white badge behind an icon. `variant` picks one of three outlines.
 * The outline turns slightly when a parent with `group` is hovered.
 * With `toned`, the icon takes the accent of the nearest `tone-*` class.
 */
export function Blob({
  variant = 0,
  toned = false,
  children,
}: {
  variant?: number;
  toned?: boolean;
  children: ReactNode;
}) {
  return (
    <span className="relative inline-grid h-[70px] w-[78px] flex-none place-items-center">
      <svg
        viewBox="0 0 72 64"
        aria-hidden="true"
        className="absolute inset-0 size-full fill-white stroke-line stroke-1 drop-shadow-[0_4px_10px_rgb(11_16_32/0.06)] transition-transform duration-[600ms] ease-soft group-hover:rotate-[18deg] group-hover:scale-[1.06]"
      >
        <path d={shapes[variant % shapes.length]} />
      </svg>
      <span className={`relative grid ${toned ? "text-(--tc)" : "text-[#5d6068]"}`}>{children}</span>
    </span>
  );
}
