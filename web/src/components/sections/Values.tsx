import { Reveal } from "@/components/motion/Reveal";
import { Section } from "@/components/ui/Layout";
import { Sticker } from "@/components/ui/Sticker";
import { values } from "@/content/site";

/** Three guarantees in columns separated by dashed rules. */
export function Values() {
  return (
    <Section
      label="What the contract guarantees"
      pad="pb-18 pt-22 max-tab:py-18"
      className="grid grid-cols-3 max-tab:grid-cols-1 max-tab:gap-10"
    >
      {values.map((value, i) => (
        <Reveal
          key={value.title}
          delay={i * 90}
          className="group border-l border-dashed border-line px-10 first:border-l-0 first:pl-0 max-tab:border-l-0 max-tab:px-0"
        >
          <Sticker icon={value.icon} tone={i} />
          <h3 className="mb-1.5 mt-[18px] text-[27px] font-semibold tracking-[-0.03em]">{value.title}</h3>
          <p className="text-[19px] leading-[1.42]">{value.body}</p>
        </Reveal>
      ))}
    </Section>
  );
}
