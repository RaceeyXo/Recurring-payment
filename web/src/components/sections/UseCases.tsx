import { Reveal } from "@/components/motion/Reveal";
import { Blob } from "@/components/ui/Blob";
import { Carousel } from "@/components/ui/Carousel";
import { Icon } from "@/components/ui/Icon";
import { Frame, Section } from "@/components/ui/Layout";
import { heading } from "@/components/ui/Typography";
import { pill, useCases } from "@/content/site";

/** Carousel of use cases inside a dashed frame, followed by the "Built on" pill. */
export function UseCases() {
  return (
    <Section pad="pb-26 pt-6 max-tab:py-18">
      <Reveal className="mb-14 text-center">
        <h2 className={heading}>{useCases.title}</h2>
        <p className="text-[clamp(20px,2.3vw,28px)] tracking-[-0.02em] text-muted">{useCases.lede}</p>
      </Reveal>

      <Frame>
        <Carousel label="Use cases">
          {useCases.items.map((item, i) => (
            <article
              key={item.title}
              className={`tone-${item.tone} tone-surface group grid flex-none basis-[calc((100%-48px)/3.2)] snap-center justify-items-center gap-2 px-[26px] pb-[38px] pt-[34px] text-center transition-transform duration-[400ms] ease-soft hover:-translate-y-1.5 max-tab:basis-[78%]`}
            >
              <Blob variant={i} toned>
                <Icon name={item.icon} size={26} />
              </Blob>
              <h3 className="mt-2.5 text-[19px] font-medium">{item.title}</h3>
              <p className="text-muted">{item.body}</p>
            </article>
          ))}
        </Carousel>
      </Frame>

      <Reveal className="mt-18 grid place-items-center">
        <a
          className="inline-flex items-center gap-2 rounded-full bg-[#f3f3f1] px-4 py-[5px] text-[15px] text-muted transition-colors hover:bg-[#eaeae7]"
          href={pill.href}
          target="_blank"
          rel="noreferrer"
        >
          {pill.lead}
          <span className="size-[18px] animate-rotate rounded-full bg-[conic-gradient(from_40deg,#5b4bff,#19c39c,#f6b03c,#5b4bff)]" />
          <b className="font-semibold text-iris">{pill.name}</b>
        </a>
      </Reveal>
    </Section>
  );
}
