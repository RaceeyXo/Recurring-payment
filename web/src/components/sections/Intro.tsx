import { LineField } from "@/components/canvas/LineField";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { Mascot } from "@/components/ui/Mascot";
import { intro } from "@/content/site";

/** Centred introduction with the mascot over a light line field. */
export function Intro() {
  return (
    <Section id="how" pad="pb-30 pt-20" rule="bottom" className="text-center">
      <LineField className="[mask-image:radial-gradient(ellipse_60%_70%_at_50%_60%,#000_30%,transparent_78%)]" />
      <Reveal className="relative">
        <Mascot className="mx-auto mb-[26px]" />
        <h2 className="text-[clamp(34px,4.2vw,52px)] font-bold leading-[1.08] tracking-[-0.04em]">{intro.title}</h2>
        <p className="mt-3.5 text-[clamp(18px,1.8vw,22px)] tracking-[-0.02em] text-muted">{intro.lede}</p>
        <div className="mt-7 flex flex-wrap justify-center gap-3.5">
          <Button href={intro.secondary.href}>{intro.secondary.label}</Button>
          <Button href={intro.primary.href} variant="solid">
            {intro.primary.label}
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
