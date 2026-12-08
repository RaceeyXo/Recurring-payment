import type { CSSProperties } from "react";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { footer, links } from "@/content/site";
import { externalLinkProps } from "@/lib/links";

// Position and outline of each faint background shape. `line` draws a dashed rule instead.
const shapes = [
  "left-[2%] top-[30%] size-[130px] rounded-full",
  "left-[18%] top-[8%] size-[110px] rounded-[46%_54%_60%_40%]",
  "left-[34%] top-[46%] h-[100px] w-[120px] -rotate-[18deg] rounded-[28px]",
  "left-[50%] top-[14%] h-[120px] w-24 rounded-[50%_50%_46%_54%/60%_60%_40%_40%]",
  "left-[64%] top-[52%] size-[110px] rotate-[16deg] rounded-[30px]",
  "left-[78%] top-[6%] size-[150px] rounded-full border-dashed",
  "left-[90%] top-[48%] size-[120px] rounded-[60%_40%_50%_50%]",
  "footer-shape-line left-[10%] top-[68%] w-[60%] -rotate-[4deg]",
  "footer-shape-line left-[40%] top-[30%] w-1/2 rotate-[7deg]",
];

const cell = "px-[22px] pb-10 pt-[26px]";

export function Footer() {
  return (
    <footer className="relative overflow-hidden text-white">
      <span aria-hidden="true">
        {shapes.map((shape, i) => (
          <i key={i} className={`footer-shape ${shape}`} style={{ "--i": i } as CSSProperties} />
        ))}
      </span>

      <div className="relative grid grid-cols-[1.2fr_repeat(4,1fr)] border-y border-dashed border-ink-line max-tab:grid-cols-2">
        <div className={`${cell} max-tab:col-span-2`}>
          <Logo />
        </div>
        {footer.columns.map((column) => (
          <div
            key={column.title}
            className={`${cell} grid content-start gap-2 border-l border-dashed border-ink-line max-tab:even:border-l-0`}
          >
            <h3 className="mb-2 text-[13px] font-medium text-[#717a94]">{column.title}</h3>
            {column.items.map((item) => (
              <a
                key={item.label}
                className="w-fit bg-[linear-gradient(currentColor,currentColor)] bg-[length:0_1px] bg-[position:0_100%] bg-no-repeat text-[15px] font-semibold transition-[background-size] duration-300 ease-soft hover:bg-[length:100%_1px]"
                href={item.href}
                {...externalLinkProps(item.href)}
              >
                {item.label}
                {"external" in item && item.external && <span className="ml-1 text-xs opacity-70">↗</span>}
              </a>
            ))}
          </div>
        ))}
      </div>

      <div className="relative flex items-end justify-between gap-8 px-6 pb-[30px] pt-[26px] text-[13px] text-[#a1abbd] max-tab:flex-col max-tab:items-start">
        <p className="max-w-[96ch]">{footer.legal}</p>
        <a className="hover:text-white" href={links.repo} target="_blank" rel="noreferrer" aria-label="GitHub repository">
          <Icon name="github" size={22} />
        </a>
      </div>
    </footer>
  );
}
