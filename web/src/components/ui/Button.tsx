import type { ReactNode } from "react";
import { externalLinkProps } from "@/lib/links";
import { ArrowChip } from "./ArrowChip";
import { Icon } from "./Icon";

type Variant = "outline" | "solid" | "primary" | "accent" | "ghost";
type Size = "md" | "sm";

const base =
  "group/link inline-flex items-center justify-center gap-2 whitespace-nowrap border font-semibold transition duration-200 active:scale-[0.97]";

const variants: Record<Variant, string> = {
  outline:
    "border-line bg-white text-fg shadow-[0_1px_2px_rgb(11_16_32/0.04)] hover:border-[#b9bcc6] hover:shadow-soft",
  solid: "border-transparent bg-[#0c0c0e] text-white hover:bg-[#26262b]",
  primary: "border-transparent bg-iris text-white hover:bg-iris-dark",
  accent: "border-transparent bg-mint text-[#04261e] hover:bg-[#14ad8a]",
  ghost: "border-white/12 bg-white/6 text-white hover:bg-white/13",
};

const sizes: Record<Size, { box: string; pad: string; square: string }> = {
  md: { box: "h-11 rounded-xl text-[15px]", pad: "px-[18px]", square: "w-11" },
  sm: { box: "h-9 rounded-[10px] text-sm", pad: "px-3.5", square: "w-9" },
};

/** Class string for anything that should look like a button (links, real buttons). */
export function buttonClass({
  variant = "outline",
  size = "md",
  iconOnly = false,
  className = "",
}: {
  variant?: Variant;
  size?: Size;
  iconOnly?: boolean;
  className?: string;
} = {}) {
  const s = sizes[size];
  return `${base} ${variants[variant]} ${s.box} ${iconOnly ? s.square : s.pad} ${className}`;
}

/** A link styled as a button. External links open in a new tab and get an arrow chip. */
export function Button({
  href,
  children,
  variant,
  size,
  icon,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  icon?: string;
  className?: string;
}) {
  return (
    <a className={buttonClass({ variant, size, className })} href={href} {...externalLinkProps(href)}>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {href.startsWith("http") && <ArrowChip />}
    </a>
  );
}
