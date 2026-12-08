import type { CSSProperties } from "react";
import { DustRing } from "@/components/canvas/DustRing";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { bigLede } from "@/components/ui/Typography";
import { band } from "@/content/site";
import { parallaxSpeed } from "@/lib/parallax";

// Position (%), size (px), kind and parallax speed (px) of each floating token.
const tokens = [
  { x: 9, y: 22, size: 60, kind: "coin", speed: 70 },
  { x: 24, y: 70, size: 44, kind: "gem", speed: -50 },
  { x: 40, y: 10, size: 38, kind: "ticket", speed: 40 },
  { x: 62, y: 78, size: 54, kind: "coin", speed: -80 },
  { x: 78, y: 16, size: 46, kind: "gem", speed: 90 },
  { x: 88, y: 58, size: 64, kind: "ticket", speed: -40 },
  { x: 52, y: 88, size: 30, kind: "gem", speed: 60 },
  { x: 14, y: 52, size: 28, kind: "coin", speed: -30 },
];

/** Full-width band: tokens drifting on a ring of dust around one statement. */
export function Band() {
  return (
    <section className="relative bg-linear-to-b from-white to-[#fbf7f3]">
      <Parallax className="relative grid h-[min(820px,92vh)] min-h-[560px] place-items-center">
        <DustRing />
        {tokens.map((token, i) => (
          <span
            key={i}
            aria-hidden="true"
            className={`token token-${token.kind} px`}
            style={
              {
                left: `${token.x}%`,
                top: `${token.y}%`,
                width: token.size,
                height: token.size,
                "--i": i,
                ...parallaxSpeed(token.speed),
              } as CSSProperties
            }
          />
        ))}
        <Reveal className="relative max-w-[540px] px-6 text-center">
          <h2 className="text-[27px] font-semibold tracking-[-0.03em]">{band.title}</h2>
          <p className={`${bigLede} mt-1.5`}>{band.body}</p>
        </Reveal>
      </Parallax>
    </section>
  );
}
