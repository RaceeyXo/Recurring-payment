// Shared text styles, so every section heading and lede matches.

export const heading = "text-[clamp(26px,2.7vw,34px)] font-semibold leading-[1.2] tracking-[-0.03em]";
export const hugeHeading = "font-bold leading-none tracking-[-0.045em]";
export const bigLede = "text-[clamp(20px,2.1vw,27px)] leading-[1.2] tracking-[-0.02em]";
export const bodyLarge = "text-lg leading-[1.4]";

/**
 * Heading whose first part is dark and the rest muted.
 * `block` puts the muted part on its own line; `narrow` also limits its width.
 */
export function TwoTone({
  parts,
  as: Tag = "h2",
  block = false,
  narrow = false,
}: {
  parts: readonly string[];
  as?: "h2" | "h3";
  block?: boolean;
  narrow?: boolean;
}) {
  return (
    <Tag className={heading}>
      <span className={block ? "block" : ""}>{parts[0]}</span>{" "}
      <span className={`text-muted ${block ? "block" : ""} ${narrow ? "mx-auto max-w-[22ch]" : ""}`}>
        {parts.slice(1).join(" ")}
      </span>
    </Tag>
  );
}
