import { Mark } from "@/components/ui/Mark";
import { Skeleton } from "./parts";

const tones = ["peach", "green", "rose", "blue", "violet", "peach", "green", "rose", "blue"];

/** Faded sketch of a docs page. Tiles shift when a parent with `group/card` is hovered. */
export function DocsMock() {
  return (
    <div
      aria-hidden="true"
      className="w-full rounded-t-[14px] border border-b-0 border-[#e6e6e3] bg-white px-6 pt-6 [mask-image:linear-gradient(#000_60%,transparent)]"
    >
      <div className="mb-6 flex items-center gap-1.5">
        <Mark size={18} />
        <b>docs</b>
      </div>
      <div className="grid grid-cols-[1fr_2.4fr] gap-[22px]">
        <div className="grid content-start gap-3.5">
          {["38%", "62%", "34%", "56%", "40%"].map((width, i) => (
            <Skeleton key={i} width={width} />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2">
          {tones.map((tone, i) => (
            <span
              key={i}
              className={`tone-${tone} tone-swatch h-[54px] rounded-lg transition-transform duration-300 ease-soft group-hover/card:odd:-translate-y-[3px] group-hover/card:even:translate-y-[3px]`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
