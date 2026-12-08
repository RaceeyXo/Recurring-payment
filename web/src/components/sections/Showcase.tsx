import { PhoneMerchant } from "@/components/mocks/PhoneMerchant";
import { PhoneSubscriber } from "@/components/mocks/PhoneSubscriber";
import { Reveal } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Layout";
import { showcase } from "@/content/site";

const tones = {
  rose: { stage: "bg-[linear-gradient(165deg,#f7d3ea_0%,#e99be4_55%,#cf6ee6_100%)]", icon: "text-[#f3a6e6]" },
  iris: { stage: "bg-[linear-gradient(165deg,#d6dcff_0%,#98a3ff_50%,#5d4eff_100%)]", icon: "text-[#a9b1ff]" },
};

const phone = "transition-transform duration-[600ms] ease-soft group-hover:-translate-y-3.5";

/** Two large cards, one per side of a subscription. They tilt toward the pointer. */
export function Showcase() {
  return (
    <Section
      label="Two sides of a subscription"
      pad="pb-24 pt-0"
      className="grid grid-cols-2 gap-6 max-tab:grid-cols-1"
    >
      {showcase.map((item, i) => {
        const tone = tones[item.tone];
        const isSubscriber = item.key === "subscriber";
        return (
          <Reveal key={item.key} delay={i * 120}>
            <Tilt max={4} className="group overflow-hidden rounded-[34px] bg-[#f4f1f6] shadow-soft">
              <div className={`relative grid h-[470px] justify-items-center overflow-hidden pt-11 ${tone.stage}`}>
                <span className="grain absolute inset-0 opacity-50 mix-blend-overlay" aria-hidden="true" />
                {isSubscriber ? <PhoneSubscriber className={phone} /> : <PhoneMerchant className={phone} />}
              </div>
              <div className="grid grid-cols-[auto_1fr_auto] items-center gap-3.5 py-3.5 pl-4 pr-[18px] max-tab:grid-cols-[auto_1fr]">
                <span className={`grid size-19 place-items-center rounded-[20px] bg-[#0c0c0e] ${tone.icon}`}>
                  <Icon name={isSubscriber ? "cap" : "arrows"} size={28} />
                </span>
                <div>
                  <h3 className="text-lg font-medium tracking-[0.08em]">{item.name}</h3>
                  <small className="block text-[11px] tracking-[0.1em] text-muted">{item.meta}</small>
                  <p className="text-[13px] leading-tight text-soft">{item.body}</p>
                </div>
                <Button href={item.cta.href} variant="solid" className="max-tab:col-span-2">
                  {item.cta.label}
                </Button>
              </div>
            </Tilt>
          </Reveal>
        );
      })}
    </Section>
  );
}
