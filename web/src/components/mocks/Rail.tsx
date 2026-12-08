import { Icon } from "@/components/ui/Icon";
import { Mark } from "@/components/ui/Mark";

export function Rail() {
  return (
    <div className="rail">
      <Mark size={22} />
      {["clock", "wallet", "grid", "search"].map((name, i) => (
        <span key={name} className={i === 0 ? "rail-item is-on" : "rail-item"}>
          <Icon name={name} size={16} />
        </span>
      ))}
    </div>
  );
}
