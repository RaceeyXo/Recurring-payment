import { type ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Feature({
  tone,
  icon,
  tag,
  title,
  lede,
  cards,
  children,
  action,
}: {
  tone: "amber" | "violet" | "teal";
  icon: string;
  tag: string;
  title: readonly string[];
  lede: string;
  cards?: readonly { title: string; body: string }[];
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="feature">
      <Reveal className="feature-copy">
        <span className={`tag tag-${tone}`}>
          <Icon name={icon} size={15} />
          {tag}
        </span>
        <h2 className="huge">
          {title.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>
        <p className="feature-lede">{lede}</p>
        {cards?.map((card) => (
          <div className="dashed-card" key={card.title}>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </div>
        ))}
        {action}
      </Reveal>
      <Reveal className="feature-visual" delay={120}>
        {children}
      </Reveal>
    </section>
  );
}
