import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Layout";
import { bodyLarge, TwoTone } from "@/components/ui/Typography";
import { tiles } from "@/content/site";

// Each tile's corner badge has a slightly different organic outline.
const corners = [
  "rounded-[0_0_62%_22%/0_0_48%_30%]",
  "rounded-[0_0_50%_50%/0_0_60%_40%]",
  "rounded-[0_12%_70%_40%/0_20%_50%_60%]",
  "rounded-[0_30%_50%_60%/0_30%_60%_40%]",
];

/** Two-by-two grid of guarantees, each with a tinted corner badge. */
export function Tiles() {
  return (
    <Section rule="bottom">
      <Reveal className="mb-14 text-center">
        <TwoTone parts={tiles.title} />
      </Reveal>
      <div className="mx-auto grid max-w-[990px] grid-cols-2 gap-x-8 gap-y-[18px] max-tab:grid-cols-1">
        {tiles.items.map((item, i) => (
          <Reveal
            key={item.strong}
            delay={(i % 2) * 90}
            className="group flex min-h-[148px] items-center gap-11 overflow-hidden rounded-[18px] bg-card pr-8 max-tab:gap-[22px]"
          >
            <span
              className={`tone-${item.tone} grid h-[104px] w-[108px] flex-none place-items-center self-start bg-linear-to-br from-(--t1) to-(--t2) pb-3.5 pr-3.5 text-(--tc) shadow-[0_0_0_6px_#fff] transition-transform duration-500 ease-soft group-hover:-rotate-[4deg] group-hover:scale-110 ${corners[i % corners.length]}`}
            >
              <Icon name={item.icon} size={30} />
            </span>
            <p className={bodyLarge}>
              <b>{item.strong}</b> <span className="text-muted">{item.body}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
