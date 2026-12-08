import type { ReactNode } from "react";

/** Phone frame. `label` describes the screen for screen readers. */
export function Phone({
  children,
  label,
  className = "",
}: {
  children: ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={`relative w-[264px] rounded-[44px] bg-[#0c0c0e] p-[9px] shadow-[0_0_0_2px_#3a3c46,0_30px_60px_rgb(11_16_32/0.35)] ${className}`}
    >
      <div className="absolute left-1/2 top-[18px] z-1 h-[22px] w-[78px] -translate-x-1/2 rounded-full bg-[#0c0c0e]" />
      <div className="flex h-[520px] flex-col gap-2 overflow-hidden rounded-[36px] bg-[#f4f5f8] px-3 pb-3 pt-4 text-xs text-fg">
        {children}
      </div>
    </div>
  );
}

export function PhoneStatusBar({ time, pill }: { time: string; pill: string }) {
  return (
    <div className="flex items-center justify-between px-2 pb-3.5 font-semibold">
      <span>{time}</span>
      <span className="rounded-full bg-[#e6e8ee] px-[9px] py-0.5 text-[10px]">{pill}</span>
    </div>
  );
}

export function PhoneCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`grid gap-[9px] rounded-2xl bg-white p-3 shadow-[0_1px_3px_rgb(11_16_32/0.05)] ${className}`}>
      {children}
    </div>
  );
}

/** Avatar with a name and a one-line caption. */
export function PhoneParty({ avatar, name, caption }: { avatar: ReactNode; name: string; caption: string }) {
  return (
    <div className="flex items-center gap-[9px]">
      {avatar}
      <div>
        <b>{name}</b>
        <small className="block text-[10px] font-normal text-muted">{caption}</small>
      </div>
    </div>
  );
}

export function PhoneAmount({ value, unit, caption }: { value: string; unit: string; caption: string }) {
  return (
    <div className="text-[34px] font-bold leading-none tracking-[-0.04em]">
      {value} <em className="text-[13px] not-italic tracking-normal text-muted">{unit}</em>
      <small className="mt-[5px] block text-[10px] font-normal tracking-normal text-muted">{caption}</small>
    </div>
  );
}

export function PhoneLine({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex justify-between text-[#5d6068]">
      <span>{label}</span>
      <b className="text-fg">{children}</b>
    </div>
  );
}

export function PhoneButton({ children, pulse = false }: { children: ReactNode; pulse?: boolean }) {
  return (
    <div
      className={`mt-auto rounded-[14px] bg-iris p-[11px] text-center font-semibold text-white ${
        pulse ? "animate-halo font-mono" : ""
      }`}
    >
      {children}
    </div>
  );
}

export function PhoneFootnote() {
  return <div className="text-center text-[10px] text-[#a3a6b0]">Example data</div>;
}
