import * as c from "@/content/site";
import { Marquee } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";
import { parallaxSpeed } from "@/lib/parallax";

/** Dark interlude between the two white sheets: stars, drifting shapes, ticker. */
export function Interlude() {
  return (
    <section className="interlude" aria-label="Contract functions, errors and events">
      <Parallax className="interlude-inner">
        <span className="stars px" style={parallaxSpeed(40)} aria-hidden="true" />
        <span className="stars stars-b px" style={parallaxSpeed(-60)} aria-hidden="true" />
        <span className="shape ring px" style={parallaxSpeed(120)} aria-hidden="true" />
        <span className="shape burst px" style={parallaxSpeed(-90)} aria-hidden="true" />
        <span className="shape bar px" style={parallaxSpeed(70)} aria-hidden="true" />
        <Marquee items={c.marquee} />
      </Parallax>
    </section>
  );
}
