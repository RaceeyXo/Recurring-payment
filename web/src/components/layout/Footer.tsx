import * as c from "@/content/site";
import { Icon } from "@/components/ui/Icon";
import { Mark } from "@/components/ui/Mark";
import { externalLinkProps } from "@/lib/links";

export function Footer() {
  return (
    <footer className="footer">
      <span className="footer-shapes" aria-hidden="true">
        {Array.from({ length: 9 }, (_, i) => (
          <i key={i} className={`fs fs${i}`} />
        ))}
      </span>
      <div className="footer-grid">
        <a className="logo" href="#top" aria-label={`${c.brand.name} home`}>
          <Mark size={30} />
          <span>{c.brand.name.toLowerCase()}</span>
        </a>
        {c.footer.columns.map((column) => (
          <div key={column.title} className="footer-col">
            <h3>{column.title}</h3>
            {column.items.map((item) => (
              <a key={item.label} href={item.href} {...externalLinkProps(item.href)}>
                {item.label}
                {"external" in item && item.external && <span className="ext">↗</span>}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="footer-legal">
        <p>{c.footer.legal}</p>
        <a href={c.links.repo} target="_blank" rel="noreferrer" aria-label="GitHub repository">
          <Icon name="github" size={22} />
        </a>
      </div>
    </footer>
  );
}
