import { type ReactNode } from "react";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Icon } from "@/components/ui/Icon";
import { externalLinkProps } from "@/lib/links";

export function Button({
  href,
  children,
  variant = "outline",
  icon,
  size,
}: {
  href: string;
  children: ReactNode;
  variant?: "outline" | "solid" | "primary" | "accent" | "ghost";
  icon?: string;
  size?: "sm";
}) {
  return (
    <a className={`btn btn-${variant}${size ? ` btn-${size}` : ""}`} href={href} {...externalLinkProps(href)}>
      {icon && <Icon name={icon} size={16} />}
      {children}
      {href.startsWith("http") && <ArrowChip />}
    </a>
  );
}
