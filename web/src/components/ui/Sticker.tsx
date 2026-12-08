import { Icon } from "./Icon";

const tones = ["bg-amber -rotate-6", "bg-coral rotate-[5deg]", "bg-mint -rotate-3"];

/** Tilted icon badge with a hard shadow. Straightens when a parent with `group` is hovered. */
export function Sticker({ icon, tone = 0 }: { icon: string; tone?: number }) {
  return (
    <span
      className={`inline-grid size-[46px] place-items-center rounded-[14px] border-2 border-fg text-white shadow-[3px_3px_0_#17181c] transition-transform duration-300 ease-soft group-hover:rotate-0 group-hover:scale-[1.08] ${tones[tone % tones.length]}`}
    >
      <Icon name={icon} size={22} />
    </span>
  );
}
