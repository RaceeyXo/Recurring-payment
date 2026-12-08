import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { TwoTone } from "@/components/ui/TwoTone";

export function Tiles() {
  return (
    <section className="tiles ruled-bottom">
      <Reveal className="center-head">
        <TwoTone parts={c.tiles.title} />
      </Reveal>
      <div className="tiles-grid">
        {c.tiles.items.map((item, i) => (
          <Reveal key={item.strong} delay={(i % 2) * 90} className="tile">
            <span className={`tile-corner tone-${item.tone} v${i}`}>
              <Icon name={item.icon} size={30} />
            </span>
            <p>
              <b>{item.strong}</b> <span className="muted">{item.body}</span>
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
