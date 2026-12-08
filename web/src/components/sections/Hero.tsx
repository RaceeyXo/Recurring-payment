import { LineField } from "@/components/canvas/LineField";
import { HeroDevices } from "@/components/mocks/HeroDevices";
import { Parallax } from "@/components/motion/Parallax";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Icon } from "@/components/ui/Icon";
import { hugeHeading } from "@/components/ui/Typography";
import { hero } from "@/content/site";

/** Dark opening section: headline and actions on the left, devices on the right. */
export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden text-white">
      <LineField
        tone="dark"
        className="opacity-90 [mask-image:linear-gradient(to_bottom,transparent,#000_30%,#000_70%,transparent)]"
      />
      <Parallax className="relative mx-auto grid max-w-[1320px] grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] items-center gap-10 pb-24 pl-16 pt-18 max-nav:grid-cols-1 max-nav:px-6 max-nav:pb-0 max-nav:pt-12">
        <div>
          <h1 className={`${hugeHeading} text-[clamp(40px,5.7vw,84px)] leading-[0.98]`}>
            {hero.title.map((line) => (
              <span key={line} className="block nav:whitespace-nowrap">
                {line}
              </span>
            ))}
          </h1>
          <p className="mt-7 max-w-[30ch] text-[clamp(20px,2vw,27px)] leading-[1.22] tracking-[-0.02em]">
            {hero.lede}
          </p>
          <ActionGroup primary={hero.primary} secondary={hero.secondary} />
          <p className="mt-[22px] origin-left -rotate-2 font-hand text-2xl leading-[1.1] text-[#c9c3ff]">
            {hero.note}
          </p>
          <a
            className="group mt-11 inline-flex items-center gap-2 text-[15px] font-semibold text-white/90"
            href={hero.badge.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="animate-gradient rounded-full bg-[linear-gradient(90deg,#5b4bff,#ff6b57,#f6b03c,#5b4bff)] bg-[length:200%_100%] px-[9px] py-0.5 text-xs font-extrabold tracking-[0.04em] text-white">
              {hero.badge.tag}
            </span>
            {hero.badge.text}
            <Icon name="right" size={14} className="opacity-50 transition-transform duration-300 ease-soft group-hover:translate-x-1" />
          </a>
        </div>
        <HeroDevices />
      </Parallax>
    </section>
  );
}
