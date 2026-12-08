import * as c from "@/content/site";
import { DocsMock } from "@/components/mocks/DocsMock";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { TwoTone } from "@/components/ui/TwoTone";

export function Bento() {
  return (
    <section className="bento ruled-bottom">
      <Reveal className="center-head">
        <TwoTone parts={c.bento.title} />
      </Reveal>
      <div className="bento-grid">
        <Reveal className="bento-card">
          <DocsMock />
          <p>
            <b>{c.bento.docs.strong}</b> <span className="muted">{c.bento.docs.body}</span>
          </p>
          <Button href={c.bento.docs.cta.href} size="sm">
            {c.bento.docs.cta.label}
          </Button>
        </Reveal>
        <Reveal className="bento-card" delay={110}>
          <p>
            <b>{c.bento.code.strong}</b> <span className="muted">{c.bento.code.body}</span>
          </p>
          <Button href={c.bento.code.cta.href} size="sm">
            {c.bento.code.cta.label}
          </Button>
          <pre className="terminal" aria-label="Build and test commands">
            <span className="terminal-pattern" aria-hidden="true" />
            <code>
              {c.bento.code.lines.map((line) => (
                <span key={line}>
                  <i>$</i> {line}
                </span>
              ))}
            </code>
          </pre>
        </Reveal>
      </div>
    </section>
  );
}
