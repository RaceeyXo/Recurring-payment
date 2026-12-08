import * as c from "@/content/site";
import { CountUp } from "@/components/motion/CountUp";
import { Reveal } from "@/components/motion/Reveal";
import { Blob } from "@/components/ui/Blob";
import { Icon } from "@/components/ui/Icon";
import { TwoTone } from "@/components/ui/TwoTone";

export function Stats() {
  return (
    <section className="stats ruled-bottom">
      <Reveal className="center-head">
        <TwoTone parts={[c.stats.title, c.stats.lede]} block />
      </Reveal>
      <div className="stats-row">
        {c.stats.items.map((item, i) => (
          <Reveal key={item.label} delay={i * 110} className="stat">
            <Blob variant={i}>
              <Icon name={item.icon} size={24} />
            </Blob>
            <strong>
              <CountUp value={item.value} />
              {item.suffix}
            </strong>
            <span>{item.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
