import { Reveal } from "@/components/motion/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Section } from "@/components/ui/Layout";
import { Sticker } from "@/components/ui/Sticker";
import { bigLede, hugeHeading } from "@/components/ui/Typography";
import { limits } from "@/content/site";

/** Known limitations: heading on the left, accordion on the right. */
export function Limits() {
  return (
    <Section
      id="limits"
      rule="top"
      className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-16 max-nav:grid-cols-1"
    >
      <Reveal className="group">
        <Sticker icon="alert" tone={1} />
        <h2 className={`${hugeHeading} mt-[22px] text-[clamp(36px,4.2vw,56px)]`}>{limits.title}</h2>
        <p className={`${bigLede} mt-3.5 max-w-[24ch]`}>{limits.lede}</p>
      </Reveal>
      <Reveal delay={100}>
        <Accordion items={limits.items} />
      </Reveal>
    </Section>
  );
}
