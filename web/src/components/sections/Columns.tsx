import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Layout";
import { bodyLarge, TwoTone } from "@/components/ui/Typography";
import { columns } from "@/content/site";

/** Three short points under a left-aligned heading. */
export function Columns() {
  return (
    <Section gutter="px-[clamp(32px,6vw,96px)]" rule="bottom">
      <Reveal>
        <TwoTone parts={columns.title} block />
      </Reveal>
      <div className="mt-16 grid grid-cols-3 gap-x-16 gap-y-12 max-tab:grid-cols-1">
        {columns.items.map((item, i) => (
          <Reveal key={item.strong} delay={i * 90}>
            <Icon name={item.icon} size={28} className="mb-3 text-[#6b6462]" />
            <p className={bodyLarge}>
              <b>{item.strong}</b> <span className="text-muted">{item.body}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
