import { type ReactNode } from "react";

export function Phone({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="phone" role="img" aria-label={label}>
      <div className="phone-island" />
      <div className="phone-screen">{children}</div>
    </div>
  );
}
