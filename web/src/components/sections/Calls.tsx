import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Blob } from "@/components/ui/Blob";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Calls() {
  return (
    <section className="calls">
      <Reveal className="center-head">
        <h2>{c.calls.title}</h2>
      </Reveal>
      <div className="frame frame-cards">
        {c.calls.items.map((item, i) => (
          <Reveal key={item.title} delay={i * 100} className={`call tone-${item.tone}`}>
            <span className="call-lines" aria-hidden="true" />
            <Blob variant={i + 1}>
              <Icon name={item.icon} size={26} />
            </Blob>
            <h3 className="mono">{item.title}()</h3>
            <p>{item.body}</p>
            <Button href={item.cta.href} size="sm">
              {item.cta.label}
            </Button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
