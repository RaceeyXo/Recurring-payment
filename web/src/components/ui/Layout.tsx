import type { ReactNode } from "react";

/** White rounded panel that sits on the dark page frame. */
export function Sheet({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative z-1 mx-1 overflow-hidden rounded-[30px] bg-paper ${className}`}>
      {children}
    </div>
  );
}

/**
 * Standard section inside a sheet: centred, max width, default padding.
 * `pad` and `gutter` replace the default vertical and horizontal padding.
 * `rule` draws a dashed line along the top or bottom edge.
 */
export function Section({
  children,
  id,
  label,
  className = "",
  pad = "py-26 max-tab:py-18",
  gutter = "px-8 max-tab:px-5",
  rule,
}: {
  children: ReactNode;
  id?: string;
  label?: string;
  className?: string;
  pad?: string;
  gutter?: string;
  rule?: "top" | "bottom";
}) {
  return (
    <section id={id} aria-label={label} className={`relative mx-auto max-w-[1180px] ${pad} ${gutter} ${className}`}>
      {children}
      {rule && (
        <span
          aria-hidden="true"
          className={`absolute inset-x-8 border-t border-dashed border-line ${rule === "top" ? "top-0" : "bottom-0"}`}
        />
      )}
    </section>
  );
}

/** Dashed "blueprint" frame (see `.frame` in globals.css). */
export function Frame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`frame ${className}`}>{children}</div>;
}
