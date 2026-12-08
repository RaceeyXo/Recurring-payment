import { type ReactNode } from "react";

export function AppWindow({
  children,
  title,
  label,
  className = "",
}: {
  children: ReactNode;
  title: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={`window ${className}`} role="img" aria-label={label}>
      <div className="window-bar">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="window-title">{title}</span>
        <span className="example">Example data</span>
      </div>
      <div className="window-body">{children}</div>
    </div>
  );
}
