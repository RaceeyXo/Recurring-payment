import { links } from "@/content/site";
import { Button, buttonClass } from "./Button";
import { Icon } from "./Icon";

type Action = { label: string; href: string };

/** Primary action, GitHub icon and secondary action inside a dashed box. For dark backgrounds. */
export function ActionGroup({ primary, secondary }: { primary: Action; secondary: Action }) {
  return (
    <div className="mt-[34px] inline-flex flex-wrap gap-2 rounded-[20px] border border-dashed border-white/20 p-2">
      <Button href={primary.href} variant="primary" icon="code">
        {primary.label}
      </Button>
      <a
        className={buttonClass({ variant: "ghost", iconOnly: true })}
        href={links.repo}
        target="_blank"
        rel="noreferrer"
        aria-label="GitHub repository"
      >
        <Icon name="github" size={18} />
      </a>
      <Button href={secondary.href} variant="ghost">
        {secondary.label}
      </Button>
    </div>
  );
}
