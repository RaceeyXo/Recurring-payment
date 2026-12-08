import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Blob } from "@/components/ui/Blob";
import { Carousel } from "@/components/ui/Carousel";
import { Icon } from "@/components/ui/Icon";

export function UseCases() {
  return (
    <section className="usecases">
      <Reveal className="center-head">
        <h2>{c.useCases.title}</h2>
        <p className="muted big">{c.useCases.lede}</p>
      </Reveal>
      <div className="frame">
        <Carousel label="Use cases">
          {c.useCases.items.map((item, i) => (
            <article key={item.title} className={`case tone-${item.tone}`}>
              <Blob variant={i}>
                <Icon name={item.icon} size={26} />
              </Blob>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </article>
          ))}
        </Carousel>
      </div>
      <Reveal className="pill-row">
        <a className="pill" href={c.pill.href} target="_blank" rel="noreferrer">
          {c.pill.lead}
          <span className="pill-dot" />
          <b>{c.pill.name}</b>
        </a>
      </Reveal>
    </section>
  );
}
