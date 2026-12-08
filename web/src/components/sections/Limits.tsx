import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Icon } from "@/components/ui/Icon";

export function Limits() {
  return (
    <section className="limits ruled-top" id="limits">
      <Reveal className="limits-head">
        <span className="sticker s1 limits-sticker">
          <Icon name="alert" size={24} />
        </span>
        <h2 className="huge">{c.limits.title}</h2>
        <p className="feature-lede">{c.limits.lede}</p>
      </Reveal>
      <Reveal delay={100}>
        <Accordion items={c.limits.items} />
      </Reveal>
    </section>
  );
}
