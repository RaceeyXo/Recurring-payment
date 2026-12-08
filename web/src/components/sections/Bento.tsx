import { DocsMock } from "@/components/mocks/DocsMock";
import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { bodyLarge, TwoTone } from "@/components/ui/Typography";
import { bento } from "@/content/site";

const card = "group/card flex flex-col items-start gap-4 overflow-hidden rounded-[18px] bg-card px-8 pt-8";

/** Two cards: a docs sketch and the build commands in a terminal. */
export function Bento() {
  return (
    <Section rule="bottom">
      <Reveal className="mb-14 text-center">
        <TwoTone parts={bento.title} />
      </Reveal>
      <div className="mx-auto grid max-w-[990px] grid-cols-2 gap-8 max-tab:grid-cols-1">
        <Reveal className={`${card} pb-8`}>
          <DocsMock />
          <p className={bodyLarge}>
            <b>{bento.docs.strong}</b> <span className="text-muted">{bento.docs.body}</span>
          </p>
          <Button href={bento.docs.cta.href} size="sm">
            {bento.docs.cta.label}
          </Button>
        </Reveal>

        <Reveal className={card} delay={110}>
          <p className={bodyLarge}>
            <b>{bento.code.strong}</b> <span className="text-muted">{bento.code.body}</span>
          </p>
          <Button href={bento.code.cta.href} size="sm">
            {bento.code.cta.label}
          </Button>
          <pre
            aria-label="Build and test commands"
            className="relative -mr-8 ml-2 mt-auto self-stretch overflow-hidden rounded-tl-2xl bg-[#14151a] px-7 pb-11 pt-[26px] font-mono text-sm text-[#e9e9ee]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_80%_120%,rgb(91_75_255/0.5),transparent_55%)]"
            />
            <code className="relative grid gap-2.5 font-[inherit]">
              {bento.code.lines.map((line) => (
                <span key={line}>
                  <i className="not-italic text-mint">$</i> {line}
                </span>
              ))}
            </code>
          </pre>
        </Reveal>
      </div>
    </Section>
  );
}
