import * as c from "@/content/site";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function ActionGroup({ primary, secondary }: { primary: { label: string; href: string }; secondary: { label: string; href: string } }) {
  return (
    <div className="group">
      <Button href={primary.href} variant="primary" icon="code">
        {primary.label}
      </Button>
      <a className="btn btn-ghost btn-icon" href={c.links.repo} target="_blank" rel="noreferrer" aria-label="GitHub repository">
        <Icon name="github" size={18} />
      </a>
      <Button href={secondary.href} variant="ghost">
        {secondary.label}
      </Button>
    </div>
  );
}
