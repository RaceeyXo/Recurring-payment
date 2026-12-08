import { Reveal } from "@/components/motion/Reveal";
import { Blob } from "@/components/ui/Blob";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Frame, Section } from "@/components/ui/Layout";
import { heading } from "@/components/ui/Typography";
import { calls } from "@/content/site";

/** The three state-changing calls as tinted cards inside a dashed frame. */
export function Calls() {
  return (
    <Section>
      <Reveal className="mb-14 text-center">
        <h2 className={heading}>{calls.title}</h2>
      </Reveal>
      <Frame className="grid grid-cols-3 gap-[22px] max-tab:grid-cols-1">
        {calls.items.map((item, i) => (
          <Reveal
            key={item.title}
            delay={i * 100}
            className={`tone-${item.tone} tone-surface group relative overflow-hidden px-6 py-9 text-center`}
          >
            <span className="tone-lines" aria-hidden="true" />
            <div className="relative grid justify-items-center gap-2">
              <Blob variant={i + 1}>
                <Icon name={item.icon} size={26} />
              </Blob>
              <h3 className="mt-2.5 font-mono text-xl font-medium tracking-[-0.02em]">{item.title}()</h3>
              <p className="mb-3 max-w-[24ch] text-muted">{item.body}</p>
              <Button href={item.cta.href} size="sm">
                {item.cta.label}
              </Button>
            </div>
          </Reveal>
        ))}
      </Frame>
    </Section>
  );
}
