import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { Mark } from "@/components/ui/Mark";

/**
 * Desktop app window with traffic-light dots and a title.
 * `chrome` sets width, corner radius and shadow; `bodyClassName` sets the body height.
 */
export function AppWindow({
  children,
  title,
  label,
  chrome = "rounded-2xl shadow-lift",
  bodyClassName = "min-h-[380px]",
}: {
  children: ReactNode;
  title: string;
  label: string;
  chrome?: string;
  bodyClassName?: string;
}) {
  return (
    <div role="img" aria-label={label} className={`overflow-hidden bg-[#eef0f5] text-[13px] text-fg ${chrome}`}>
      <div className="flex h-[38px] items-center gap-3 px-3.5">
        <span className="flex gap-1.5">
          <i className="size-2.5 rounded-full bg-[#f0605a]" />
          <i className="size-2.5 rounded-full bg-[#f5bd3d]" />
          <i className="size-2.5 rounded-full bg-[#5dc755]" />
        </span>
        <span className="font-bold">{title}</span>
        <span className="ml-auto text-[10px] text-[#a3a6b0]">Example data</span>
      </div>
      <div className={`flex gap-1.5 px-1.5 pb-1.5 ${bodyClassName}`}>{children}</div>
    </div>
  );
}

const panes = {
  main: "flex-[1.5] gap-3.5 bg-white",
  wide: "flex-1 gap-3.5 bg-white *:max-w-[440px]",
  side: "flex-[0.8] gap-1 bg-[#fafbfd]",
};

/** White panel inside a window body. */
export function Pane({ children, variant = "main" }: { children: ReactNode; variant?: keyof typeof panes }) {
  return <div className={`flex flex-col rounded-xl p-5 ${panes[variant]}`}>{children}</div>;
}

/** Small caption above a large figure. */
export function PaneFigure({ caption, children, mono = false }: { caption: string; children: ReactNode; mono?: boolean }) {
  return (
    <div>
      <small className="text-muted">{caption}</small>
      <strong className={`block text-3xl leading-[1.1] tracking-[-0.03em] ${mono ? "font-mono" : ""}`}>
        {children}
      </strong>
    </div>
  );
}

/** Narrow icon rail on the left edge of a window. */
export function Rail() {
  return (
    <div className="flex w-[46px] flex-col items-center gap-3 pt-2.5">
      <Mark size={22} />
      {["clock", "wallet", "grid", "search"].map((name, i) => (
        <span
          key={name}
          className={`grid size-[30px] place-items-center rounded-[9px] ${
            i === 0 ? "bg-white text-iris" : "text-[#8d91a0]"
          }`}
        >
          <Icon name={name} size={16} />
        </span>
      ))}
    </div>
  );
}
