import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { TwoTone } from "@/components/ui/TwoTone";

export function Columns() {
  return (
    <section className="columns ruled-bottom">
      <Reveal>
        <TwoTone parts={c.columns.title} block />
      </Reveal>
      <div className="columns-grid">
        {c.columns.items.map((item, i) => (
          <Reveal key={item.strong} delay={i * 90}>
            <Icon name={item.icon} size={28} className="col-icon" />
            <p>
              <b>{item.strong}</b> <span className="muted">{item.body}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
