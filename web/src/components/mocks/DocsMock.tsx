import { Mark } from "@/components/ui/Mark";

export function DocsMock() {
  const tones = ["peach", "green", "rose", "blue", "violet", "peach", "green", "rose", "blue"];
  return (
    <div className="docs-mock" aria-hidden="true">
      <div className="docs-brand">
        <Mark size={18} />
        <b>docs</b>
      </div>
      <div className="docs-body">
        <div className="docs-nav">
          {[38, 62, 34, 56, 40].map((w, i) => (
            <span key={i} className="skeleton" style={{ width: `${w}%` }} />
          ))}
        </div>
        <div className="docs-grid">
          {tones.map((tone, i) => (
            <span key={i} className={`swatch tone-${tone}`} />
          ))}
        </div>
      </div>
    </div>
  );
}
