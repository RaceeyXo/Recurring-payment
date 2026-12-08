import { LineField } from "@/components/canvas/LineField";
import { Reveal } from "@/components/motion/Reveal";
import { Blob } from "@/components/ui/Blob";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Frame, Section } from "@/components/ui/Layout";
import { Mark } from "@/components/ui/Mark";
import { orbit } from "@/content/site";

const label = "rounded-lg bg-[#f3f3f1] px-[9px] py-px text-[13px] not-italic text-muted";
const centred = "absolute grid -translate-x-1/2 -translate-y-1/2 justify-items-center gap-1";

/** Text on the left, a diagram of calls orbiting the contract on the right. */
export function Orbit() {
  const count = orbit.nodes.length;

  return (
    <Section>
      <Frame className="grid grid-cols-2 gap-10 max-nav:grid-cols-1">
        <Reveal className="relative grid min-h-[440px] content-center justify-items-center gap-2.5 border-r border-dashed border-line p-6 text-center max-nav:border-0">
          <LineField />
          <h2 className="relative max-w-[14ch] text-[28px] font-semibold leading-[1.15] tracking-[-0.03em]">
            {orbit.title}
          </h2>
          <p className="relative mb-2 max-w-[28ch] text-[19px] text-muted">{orbit.lede}</p>
          <Button href={orbit.cta.href} size="sm" className="relative">
            {orbit.cta.label}
          </Button>
        </Reveal>

        <Reveal className="relative min-h-[440px] border-l border-dashed border-line max-nav:border-0" delay={120}>
          <span className="orbit-ring" aria-hidden="true" />
          <span className="orbit-ring orbit-ring-inner" aria-hidden="true" />
          <span className={`${centred} left-1/2 top-1/2`}>
            <Blob variant={1}>
              <Mark size={26} />
            </Blob>
            <em className={label}>{orbit.center}</em>
          </span>
          {orbit.nodes.map((node, i) => {
            // Spread the nodes evenly around a circle, starting at the top.
            const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
            return (
              <span
                key={node.label}
                className={`${centred} group animate-float hover:text-iris`}
                style={{
                  left: `${50 + Math.cos(angle) * 40}%`,
                  top: `${50 + Math.sin(angle) * 40}%`,
                  animationDelay: `${-i}s`,
                }}
              >
                <Blob variant={i}>
                  <Icon name={node.icon} size={22} />
                </Blob>
                <em className={`${label} font-mono tracking-[-0.02em]`}>{node.label}</em>
              </span>
            );
          })}
        </Reveal>
      </Frame>
    </Section>
  );
}
