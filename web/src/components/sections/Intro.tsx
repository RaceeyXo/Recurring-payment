import * as c from "@/content/site";
import { LineField } from "@/components/canvas/LineField";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Mascot } from "@/components/ui/Mascot";

export function Intro() {
  return (
    <section className="intro ruled-bottom" id="how">
      <LineField tone="light" />
      <Reveal className="intro-inner">
        <Mascot />
        <h2 className="display">{c.intro.title}</h2>
        <p className="lede">{c.intro.lede}</p>
        <div className="actions">
          <Button href={c.intro.secondary.href}>{c.intro.secondary.label}</Button>
          <Button href={c.intro.primary.href} variant="solid">
            {c.intro.primary.label}
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
