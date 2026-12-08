import { brand } from "@/content/site";
import { Mark } from "./Mark";

/** Mark plus wordmark, linking to the top of the page. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <a
      className={`group inline-flex items-center gap-[9px] text-2xl font-bold tracking-[-0.03em] ${className}`}
      href="#top"
      aria-label={`${brand.name} home`}
    >
      <span className="transition-transform duration-500 ease-soft group-hover:-rotate-12">
        <Mark size={30} />
      </span>
      <span>{brand.name.toLowerCase()}</span>
    </a>
  );
}
