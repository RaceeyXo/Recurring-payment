import { Reveal } from "@/components/motion/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Layout";
import { heading } from "@/components/ui/Typography";
import { roadmap } from "@/content/site";

const bar =
  "flex-1 origin-bottom rounded-t-[10px] bg-[color-mix(in_srgb,var(--tc)_55%,#fff)] transition-transform duration-500 ease-soft";

/** One card per upcoming milestone, each linking to the roadmap. */
export function Roadmap() {
  return (
    <Section id="roadmap" pad="pb-26 pt-10 max-tab:py-18">
      <div className="mb-[26px] flex items-center justify-between">
        <h2 className={heading}>{roadmap.title}</h2>
        <Button href={roadmap.cta.href} size="sm">
          {roadmap.cta.label}
        </Button>
      </div>
      <div className="grid grid-cols-3 gap-[22px] max-tab:grid-cols-1">
        {roadmap.items.map((item, i) => (
          <Reveal key={item.tag} delay={i * 100} className="grid">
            <a
              className={`tone-${item.tone} group flex flex-col gap-2.5 overflow-hidden rounded-[22px] border border-[#ececea] bg-white px-[18px] pt-[18px] shadow-soft transition duration-[350ms] ease-soft hover:-translate-y-1.5 hover:shadow-lift`}
              href={roadmap.cta.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="self-start rounded-full border border-line px-[9px] py-px text-[13px] font-medium">
                {item.tag}
              </span>
              <h3 className="text-xl font-semibold leading-tight tracking-[-0.02em]">{item.title}</h3>
              <p className="text-[15px] text-soft">{item.body}</p>
              <span className="flex items-center gap-2 text-[15px] text-muted">
                <i className="grid size-5 place-items-center rounded-full bg-iris text-[11px] font-bold not-italic text-white">
                  {i + 2}
                </i>
                {item.count}
              </span>
              <span
                aria-hidden="true"
                className="-mx-[18px] mt-auto flex h-[120px] items-end gap-2.5 bg-linear-to-br from-(--t1) to-(--t2) px-[18px]"
              >
                <span className={`${bar} h-[40%] group-hover:scale-y-150`} />
                <span className={`${bar} h-[66%] group-hover:scale-y-125`} />
                <span className={`${bar} h-[88%]`} />
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
