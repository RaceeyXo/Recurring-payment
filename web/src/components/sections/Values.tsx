import * as c from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";

export function Values() {
  return (
    <section className="values" aria-label="What the contract guarantees">
      {c.values.map((value, i) => (
        <Reveal key={value.title} delay={i * 90} className="value">
          <span className={`sticker s${i}`}>
            <Icon name={value.icon} size={22} />
          </span>
          <h3>{value.title}</h3>
          <p>{value.body}</p>
        </Reveal>
      ))}
    </section>
  );
}
