// Small pieces shared by the mock-ups. Every figure shown in a mock-up is example data.

export type StateTone = "ok" | "due" | "miss" | "next";

export const stateText: Record<StateTone, string> = {
  ok: "text-[#129a73]",
  due: "text-iris",
  miss: "text-[#b0b3bd]",
  next: "text-muted",
};

const avatarTones = {
  warm: "bg-linear-to-br from-coral to-amber",
  cool: "bg-linear-to-br from-iris to-mint",
};

export function Avatar({ letter, tone = "warm" }: { letter: string; tone?: keyof typeof avatarTones }) {
  return (
    <span
      className={`inline-grid size-[30px] flex-none place-items-center rounded-full text-xs font-bold text-white ${avatarTones[tone]}`}
    >
      {letter}
    </span>
  );
}

/** Loading-bar placeholder; `width` is a CSS width such as "64%". */
export function Skeleton({ width }: { width: string }) {
  return <span className="skeleton" style={{ width }} />;
}

const chipTones: Record<string, string> = {
  created: "bg-[#e4e0ff] text-[#4a3bd0]",
  charged: "bg-[#dcf5ec] text-[#0f7f5f]",
  canceled: "bg-[#ffe3df] text-[#c0392b]",
  due: "bg-iris text-white",
};

/** Fixed-width label used in log rows. */
export function LogChip({ label, tone = label }: { label: string; tone?: string }) {
  return (
    <span
      className={`min-w-[68px] rounded-[7px] px-2 py-0.5 text-center text-[11px] font-bold ${chipTones[tone] ?? "bg-[#eceef3]"}`}
    >
      {label}
    </span>
  );
}

export function LogList({ rows }: { rows: readonly { chip: string; tone?: string; text: string }[] }) {
  return (
    <ul className="grid gap-2.5">
      {rows.map((row, i) => (
        <li key={i} className="flex items-center gap-2.5 text-xs">
          <LogChip label={row.chip} tone={row.tone} />
          <span className="font-mono tracking-[-0.02em]">{row.text}</span>
        </li>
      ))}
    </ul>
  );
}
