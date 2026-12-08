import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Icon } from "@/components/ui/Icon";
import { TwoTone } from "@/components/ui/TwoTone";

export function Interface() {
  return (
    <section className="interface" id="interface">
      <Reveal>
        <TwoTone parts={c.contractInterface.title} />
      </Reveal>
      <div className="interface-grid">
        {c.contractInterface.items.map((item, i) => (
          <Reveal key={item.strong} delay={(i % 2) * 90} className="prim">
            <Icon name={item.icon} size={28} className="col-icon" />
            <p>
              <b className="mono">{item.strong}</b> <span className="muted">{item.body}</span>
            </p>
          </Reveal>
        ))}
        <Reveal delay={90}>
          <a className="prim prim-link" href={c.contractInterface.more.href} target="_blank" rel="noreferrer">
            <Icon name="code" size={28} className="col-icon" />
            <ArrowChip />
            <p>
              <b>{c.contractInterface.more.strong}</b> <span className="muted">{c.contractInterface.more.body}</span>
            </p>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
