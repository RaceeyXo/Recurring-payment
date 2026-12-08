import { Reveal } from "@/components/motion/Reveal";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Mark } from "@/components/ui/Mark";
import { hugeHeading } from "@/components/ui/Typography";
import { finale } from "@/content/site";

/** Dark closing call to action. */
export function Finale() {
  return (
    <section className="text-center text-white">
      <Reveal className="grid justify-items-center px-6 pb-30 pt-26">
        <span className="grid animate-bob drop-shadow-[0_18px_40px_rgb(91_75_255/0.5)]">
          <Mark size={80} />
        </span>
        <h2 className={`${hugeHeading} mt-[26px] text-[clamp(48px,7vw,92px)]`}>{finale.title}</h2>
        <p className="mt-[18px] text-[19px]">{finale.lede}</p>
        <ActionGroup primary={finale.primary} secondary={finale.secondary} />
      </Reveal>
    </section>
  );
}
