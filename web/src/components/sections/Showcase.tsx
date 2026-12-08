import * as c from "@/content/site";
import { PhoneMerchant } from "@/components/mocks/PhoneMerchant";
import { PhoneSubscriber } from "@/components/mocks/PhoneSubscriber";
import { Reveal } from "@/components/motion/Reveal";
import { Tilt } from "@/components/motion/Tilt";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function Showcase() {
  return (
    <section className="showcase" aria-label="Two sides of a subscription">
      {c.showcase.map((item, i) => (
        <Reveal key={item.key} delay={i * 120}>
          <Tilt className={`show tone-${item.tone}`} max={4}>
            <div className="show-stage">
              <span className="grain" aria-hidden="true" />
              {item.key === "subscriber" ? <PhoneSubscriber /> : <PhoneMerchant />}
            </div>
            <div className="show-foot">
              <span className="show-icon">
                <Icon name={item.key === "subscriber" ? "cap" : "arrows"} size={28} />
              </span>
              <div>
                <h3>{item.name}</h3>
                <small>{item.meta}</small>
                <p>{item.body}</p>
              </div>
              <Button href={item.cta.href} variant="solid">
                {item.cta.label}
              </Button>
            </div>
          </Tilt>
        </Reveal>
      ))}
    </section>
  );
}
