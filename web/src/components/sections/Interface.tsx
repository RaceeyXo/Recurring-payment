import { Reveal } from "@/components/motion/Reveal";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Layout";
import { bodyLarge, TwoTone } from "@/components/ui/Typography";
import { contractInterface } from "@/content/site";

const icon = "mb-3 text-[#6b6462]";

/** The contract's functions and errors as a list, ending in a link to the source. */
export function Interface() {
  const { title, items, more } = contractInterface;

  return (
    <Section id="interface" gutter="px-[clamp(32px,6vw,96px)]">
      <Reveal>
        <TwoTone parts={title} />
      </Reveal>
      <div className="mt-16 grid grid-cols-2 gap-x-16 gap-y-12 max-tab:grid-cols-1">
        {items.map((item, i) => (
          <Reveal key={item.strong} delay={(i % 2) * 90}>
            <Icon name={item.icon} size={28} className={icon} />
            <p className={bodyLarge}>
              <b className="font-mono tracking-[-0.02em]">{item.strong}</b>{" "}
              <span className="text-muted">{item.body}</span>
            </p>
          </Reveal>
        ))}
        <Reveal delay={90}>
          <a
            className="group/link relative -m-7 block rounded-[18px] bg-card p-7 transition duration-300 ease-soft hover:-translate-y-1 hover:bg-[#f0f0ec] max-tab:m-0"
            href={more.href}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="code" size={28} className={icon} />
            <ArrowChip className="absolute right-6 top-6 size-[22px]" />
            <p className={bodyLarge}>
              <b>{more.strong}</b> <span className="text-muted">{more.body}</span>
            </p>
          </a>
        </Reveal>
      </div>
    </Section>
  );
}
