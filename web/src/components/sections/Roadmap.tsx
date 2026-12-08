import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";

export function Roadmap() {
  return (
    <section className="roadmap" id="roadmap">
      <div className="roadmap-head">
        <h2>{c.roadmap.title}</h2>
        <Button href={c.roadmap.cta.href} size="sm">
          {c.roadmap.cta.label}
        </Button>
      </div>
      <div className="roadmap-grid">
        {c.roadmap.items.map((item, i) => (
          <Reveal key={item.tag} delay={i * 100}>
            <a className="post" href={c.roadmap.cta.href} target="_blank" rel="noreferrer">
              <span className="post-tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              <span className="post-meta">
                <i>{i + 2}</i>
                {item.count}
              </span>
              <span className={`post-art tone-${item.tone}`} aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
