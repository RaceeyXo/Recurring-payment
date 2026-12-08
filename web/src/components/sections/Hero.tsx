import * as c from "@/content/site";
import { LineField } from "@/components/canvas/LineField";
import { HeroDevices } from "@/components/mocks/HeroDevices";
import { Parallax } from "@/components/motion/Parallax";
import { ActionGroup } from "@/components/ui/ActionGroup";
import { Icon } from "@/components/ui/Icon";

export function Hero() {
  return (
    <section className="hero" id="top">
      <LineField tone="dark" />
      <Parallax className="hero-inner">
        <div className="hero-copy">
          <h1>
            {c.hero.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="hero-lede">{c.hero.lede}</p>
          <ActionGroup primary={c.hero.primary} secondary={c.hero.secondary} />
          <p className="hero-note">
            <span className="hand">{c.hero.note}</span>
          </p>
          <a className="release" href={c.hero.badge.href} target="_blank" rel="noreferrer">
            <span className="release-tag">{c.hero.badge.tag}</span>
            {c.hero.badge.text}
            <Icon name="right" size={14} />
          </a>
        </div>
        <HeroDevices />
      </Parallax>
    </section>
  );
}
