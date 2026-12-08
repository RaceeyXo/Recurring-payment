import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Blob } from "@/components/ui/Blob";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Layout";
import { TwoTone } from "@/components/ui/Typography";
import { stats } from "@/content/site";

/** Three figures that count up when scrolled into view. */
export function Stats() {
  return (
    <Section pad="pb-26 pt-10 max-tab:py-18" rule="bottom">
      <Reveal className="mb-14 text-center">
        <TwoTone parts={[stats.title, stats.lede]} block narrow />
      </Reveal>
      <div className="flex justify-center gap-[clamp(40px,9vw,130px)] text-center max-tab:flex-col max-tab:gap-10">
        {stats.items.map((item, i) => (
          <Reveal key={item.label} delay={i * 110} className="group grid justify-items-center gap-0.5">
            <Blob variant={i}>
              <Icon name={item.icon} size={24} />
            </Blob>
            <strong className="mt-5 text-[44px] font-bold leading-[1.1] tracking-[-0.04em]">
              <CountUp value={item.value} />
              {item.suffix}
            </strong>
            <span className="max-w-[16ch] text-muted">{item.label}</span>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
