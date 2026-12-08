import { type CSSProperties } from "react";
import * as c from "@/content/site";
import { LineField } from "@/components/canvas/LineField";
import { Reveal } from "@/components/motion/Reveal";
import { Blob } from "@/components/ui/Blob";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Mark } from "@/components/ui/Mark";

export function Orbit() {
  const count = c.orbit.nodes.length;
  return (
    <section className="orbit-section">
      <div className="frame frame-split">
        <Reveal className="orbit-copy">
          <LineField tone="light" />
          <h2>{c.orbit.title}</h2>
          <p className="muted">{c.orbit.lede}</p>
          <Button href={c.orbit.cta.href} size="sm">
            {c.orbit.cta.label}
          </Button>
        </Reveal>
        <Reveal className="orbit" delay={120}>
          <span className="orbit-ring" aria-hidden="true" />
          <span className="orbit-ring inner" aria-hidden="true" />
          <span className="orbit-core">
            <Blob variant={1}>
              <Mark size={26} />
            </Blob>
            <em>{c.orbit.center}</em>
          </span>
          {c.orbit.nodes.map((node, i) => {
            const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
            return (
              <span
                key={node.label}
                className="orbit-node"
                style={
                  {
                    left: `${50 + Math.cos(angle) * 40}%`,
                    top: `${50 + Math.sin(angle) * 40}%`,
                    "--i": i,
                  } as CSSProperties
                }
              >
                <Blob variant={i}>
                  <Icon name={node.icon} size={22} />
                </Blob>
                <em className="mono">{node.label}</em>
              </span>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
