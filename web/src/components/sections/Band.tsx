import { type CSSProperties } from "react";
import * as c from "@/content/site";
import { DustRing } from "@/components/canvas/DustRing";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { parallaxSpeed } from "@/lib/parallax";

/** Floating tokens on a ring of dust, drifting at different parallax speeds. */
export function Band() {
  const tokens = [
    { x: 9, y: 22, s: 60, kind: "coin", v: 70 },
    { x: 24, y: 70, s: 44, kind: "gem", v: -50 },
    { x: 40, y: 10, s: 38, kind: "ticket", v: 40 },
    { x: 62, y: 78, s: 54, kind: "coin", v: -80 },
    { x: 78, y: 16, s: 46, kind: "gem", v: 90 },
    { x: 88, y: 58, s: 64, kind: "ticket", v: -40 },
    { x: 52, y: 88, s: 30, kind: "gem", v: 60 },
    { x: 14, y: 52, s: 28, kind: "coin", v: -30 },
  ];
  return (
    <section className="band">
      <Parallax className="band-inner">
        <DustRing />
        {tokens.map((token, i) => (
          <span
            key={i}
            className={`token px ${token.kind}`}
            style={{ left: `${token.x}%`, top: `${token.y}%`, width: token.s, height: token.s, ...parallaxSpeed(token.v), "--i": i } as CSSProperties}
            aria-hidden="true"
          />
        ))}
        <Reveal className="band-copy">
          <h2>{c.band.title}</h2>
          <p>{c.band.body}</p>
        </Reveal>
      </Parallax>
    </section>
  );
}
