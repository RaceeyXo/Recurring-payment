/** Heading whose first part is dark and the rest muted. */
export function TwoTone({ parts, as: Tag = "h2", block = false }: { parts: readonly string[]; as?: "h2" | "h3"; block?: boolean }) {
  return (
    <Tag className={block ? "two-tone is-block" : "two-tone"}>
      <span>{parts[0]}</span> <span className="muted">{parts.slice(1).join(" ")}</span>
    </Tag>
  );
}
