"use client";

import { useEffect, useId, useRef, useState } from "react";
import { brand, hero, links, nav } from "@/content/site";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Icon } from "@/components/ui/Icon";
import { Mark } from "@/components/ui/Mark";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menu) return;
    const close = (event: Event) => {
      if (event instanceof KeyboardEvent ? event.key === "Escape" : !menuRef.current?.contains(event.target as Node))
        setMenu(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menu]);

  useEffect(() => {
    if (!drawer) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [drawer]);

  return (
    <header className={scrolled ? "header is-scrolled" : "header"}>
      <a className="logo" href="#top" aria-label={`${brand.name} home`}>
        <Mark size={30} />
        <span>{brand.name.toLowerCase()}</span>
      </a>

      <nav className="nav" aria-label="Primary">
        {nav.items.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
        <div className="menu" ref={menuRef}>
          <button
            type="button"
            aria-expanded={menu}
            aria-controls={menuId}
            onClick={() => setMenu((value) => !value)}
          >
            {nav.menu.label}
            <Icon name="chevron" size={14} className={menu ? "chev is-open" : "chev"} />
          </button>
          {menu && (
            <div className="menu-panel" id={menuId}>
              {nav.menu.items.map((item) => (
                <a key={item.label} href={item.href} target="_blank" rel="noreferrer" onClick={() => setMenu(false)}>
                  <b>{item.label}</b>
                  <small>{item.note}</small>
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <div className="header-actions">
        <a className="btn btn-ghost" href={hero.primary.href} target="_blank" rel="noreferrer">
          <Icon name="code" size={16} />
          {hero.primary.label}
        </a>
        <a className="btn btn-ghost btn-icon" href={links.repo} target="_blank" rel="noreferrer" aria-label="GitHub repository">
          <Icon name="github" size={18} />
        </a>
        <button type="button" className="btn btn-ghost btn-icon burger" aria-label="Open menu" onClick={() => setDrawer(true)}>
          <Icon name="menu" size={18} />
        </button>
      </div>

      {drawer && (
        <div className="drawer-wrap" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="drawer-shade" aria-label="Close menu" onClick={() => setDrawer(false)} />
          <div className="drawer">
            <button type="button" className="btn btn-ghost btn-icon" aria-label="Close menu" onClick={() => setDrawer(false)}>
              <Icon name="close" size={18} />
            </button>
            {nav.items.map((item) => (
              <a key={item.href} href={item.href} onClick={() => setDrawer(false)}>
                {item.label}
              </a>
            ))}
            {nav.menu.items.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
                <ArrowChip />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
