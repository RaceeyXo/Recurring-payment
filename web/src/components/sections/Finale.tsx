import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Mark } from "@/components/ui/Mark";

export function Finale() {
  return (
    <section className="finale">
      <Reveal className="finale-inner">
        <span className="finale-mark">
          <Mark size={80} />
        </span>
        <h2>{c.finale.title}</h2>
        <p>{c.finale.lede}</p>
        <ActionGroup primary={c.finale.primary} secondary={c.finale.secondary} />
      </Reveal>
    </section>
  );
}
