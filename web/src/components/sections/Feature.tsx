import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { bigLede, bodyLarge, hugeHeading } from "@/components/ui/Typography";

const tagTones = {
  amber: "border-[#f6d79a] bg-[#fff6e5] text-[#b9720f]",
  violet: "border-[#d3c4ff] bg-[#f3eeff] text-[#6a3fe6]",
  teal: "border-[#a9ddd7] bg-[#e8f7f5] text-[#127a72]",
};

/** Width, radius and shadow for an app window that runs off the right edge of a feature. */
export const bleedWindow = "w-[800px] rounded-l-2xl shadow-lift max-tab:w-[640px]";

/**
 * Shared layout for the three feature sections: a tag, a huge headline, a lede
 * and optional dashed cards on the left; a visual that bleeds off the right edge.
 */
export function Feature({
  tone,
  icon,
  tag,
  title,
  lede,
  cards,
  action,
  children,
}: {
  tone: keyof typeof tagTones;
  icon: string;
  tag: string;
  title: readonly string[];
  lede: string;
  cards?: readonly { title: string; body: string }[];
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="group/feature relative grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-14 py-24 pl-[max(32px,calc((100vw-1180px)/2))] max-nav:grid-cols-1 max-nav:pl-8 max-tab:py-18 max-tab:pl-5">
      <Reveal className="max-tab:pr-5">
        <span
          className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[15px] font-medium ${tagTones[tone]}`}
        >
          <Icon name={icon} size={15} />
          {tag}
        </span>
        <h2 className={`${hugeHeading} mt-[18px] text-[clamp(40px,5vw,68px)]`}>
          {title.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </h2>
        <p className={`${bigLede} mb-[34px] mt-3.5 max-w-[24ch]`}>{lede}</p>
        {cards?.map((card) => (
          <div
            key={card.title}
            className="mt-3.5 max-w-[520px] rounded-[18px] border border-dashed border-[#c9ccd6] px-[18px] py-4 transition duration-300 ease-soft hover:translate-x-1.5 hover:border-iris hover:bg-white"
          >
            <h3 className="text-[19px] font-semibold">{card.title}</h3>
            <p className={bodyLarge}>{card.body}</p>
          </div>
        ))}
        {action && <div className="mt-2.5">{action}</div>}
      </Reveal>
      <Reveal className="min-w-0" delay={120}>
        {children}
      </Reveal>
    </section>
  );
}
