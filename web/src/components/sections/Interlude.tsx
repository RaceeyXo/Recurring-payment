import { Marquee } from "@/components/motion/Marquee";
import { Parallax } from "@/components/motion/Parallax";
import { marquee } from "@/content/site";
import { parallaxSpeed } from "@/lib/parallax";

/** Dark break between the two white sheets: stars, drifting shapes and a ticker. */
export function Interlude() {
  return (
    <section className="relative -my-[30px] overflow-hidden" aria-label="Contract functions, errors and events">
      <Parallax className="relative grid h-[520px] items-center max-tab:h-[380px]">
        <span className="stars px" style={parallaxSpeed(40)} aria-hidden="true" />
        <span className="stars stars-far px" style={parallaxSpeed(-60)} aria-hidden="true" />
        <span className="shape shape-ring px" style={parallaxSpeed(120)} aria-hidden="true" />
        <span className="shape shape-burst px" style={parallaxSpeed(-90)} aria-hidden="true" />
        <span className="shape shape-bar px" style={parallaxSpeed(70)} aria-hidden="true" />
        <Marquee items={marquee} />
      </Parallax>
    </section>
  );
}
