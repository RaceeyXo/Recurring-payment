import { type ReactNode } from "react";

/** Wobbly blob outline behind icons. `variant` picks one of three shapes. */
export function Blob({ variant = 0, children }: { variant?: number; children: ReactNode }) {
  const shapes = [
    "M36 4c9 0 14 5 18 9s10 9 10 19-5 15-10 20-9 8-18 8-13-3-18-8S8 42 8 32s5-15 10-19S27 4 36 4Z",
    "M36 5c6 0 9 4 14 5s11 3 12 10-2 10-2 15 3 10-1 16-10 5-15 7-8 6-15 4-8-7-13-10-9-5-9-12 4-9 5-14 1-11 7-15 11-6 17-6Z",
    "M36 4c5 0 8 4 12 6s10 2 12 8-1 9-1 14 4 9 1 15-9 6-13 8-7 7-13 6-8-5-12-8-10-4-11-10 2-9 2-14-3-10 0-15 9-5 13-7 5-3 10-3Z",
  ];
  return (
    <span className="blob">
      <svg viewBox="0 0 72 64" aria-hidden="true">
        <path d={shapes[variant % shapes.length]} />
      </svg>
      <span className="blob-icon">{children}</span>
    </span>
  );
}
