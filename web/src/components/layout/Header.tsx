"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/ui/Logo";
import { hero, links, nav } from "@/content/site";

const navLink =
  "inline-flex items-center gap-1 rounded-[9px] px-2.5 py-[7px] text-white/80 transition-colors hover:bg-white/8 hover:text-white aria-expanded:bg-white/8 aria-expanded:text-white";

/** Sticky header with a docs dropdown on desktop and a slide-in drawer on small screens. */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  // Solid background once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the dropdown on outside click or Escape.
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: Event) => {
      const escape = event instanceof KeyboardEvent && event.key === "Escape";
      const outside = !(event instanceof KeyboardEvent) && !menuRef.current?.contains(event.target as Node);
      if (escape || outside) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [menuOpen]);

  // Lock page scroll while the drawer is open; Escape closes it.
  useEffect(() => {
    if (!drawerOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setDrawerOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [drawerOpen]);

  return (
    <header
      className={`sticky top-0 z-50 flex h-16 items-center gap-7 border-b px-6 text-white transition-[background-color,border-color] duration-300 ${
        scrolled ? "border-white/10 bg-ink/90 backdrop-blur-lg backdrop-saturate-150" : "border-transparent"
      }`}
    >
      <Logo />

      <nav className="mr-auto flex items-center gap-1 text-[15px] font-semibold max-nav:hidden" aria-label="Primary">
        {nav.items.map((item) => (
          <a key={item.href} className={navLink} href={item.href}>
            {item.label}
          </a>
        ))}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            className={navLink}
            aria-expanded={menuOpen}
            aria-controls={menuId}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {nav.menu.label}
            <Icon
              name="chevron"
              size={14}
              className={`transition-transform duration-300 ease-soft ${menuOpen ? "rotate-180" : ""}`}
            />
          </button>
          {menuOpen && (
            <div
              id={menuId}
              className="absolute left-0 top-[calc(100%+10px)] grid w-70 origin-top-left animate-pop gap-0.5 rounded-2xl bg-white p-2 text-fg shadow-lift"
            >
              {nav.menu.items.map((item) => (
                <a
                  key={item.label}
                  className="grid rounded-[10px] px-3 py-2.5 transition-colors hover:bg-card"
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setMenuOpen(false)}
                >
                  <b>{item.label}</b>
                  <small className="font-normal text-muted">{item.note}</small>
                </a>
              ))}
            </div>
          )}
        </div>
      </nav>

      <div className="ml-auto flex gap-2">
        <a
          className={buttonClass({ variant: "ghost", size: "sm", className: "max-nav:hidden" })}
          href={hero.primary.href}
          target="_blank"
          rel="noreferrer"
        >
          <Icon name="code" size={16} />
          {hero.primary.label}
        </a>
        <a
          className={buttonClass({ variant: "ghost", size: "sm", iconOnly: true })}
          href={links.repo}
          target="_blank"
          rel="noreferrer"
          aria-label="GitHub repository"
        >
          <Icon name="github" size={18} />
        </a>
        <button
          type="button"
          className={buttonClass({ variant: "ghost", size: "sm", iconOnly: true, className: "nav:hidden" })}
          aria-label="Open menu"
          onClick={() => setDrawerOpen(true)}
        >
          <Icon name="menu" size={18} />
        </button>
      </div>

      {drawerOpen && (
        <div className="fixed inset-0 z-[80]" role="dialog" aria-modal="true" aria-label="Menu">
          <button
            type="button"
            className="absolute inset-0 size-full animate-fade-in bg-ink/60 backdrop-blur-xs"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 right-0 flex w-[min(340px,86vw)] animate-slide-in flex-col gap-1 border-l border-ink-line bg-ink-2 p-[18px]">
            <button
              type="button"
              className={buttonClass({ variant: "ghost", size: "sm", iconOnly: true, className: "mb-2 self-end" })}
              aria-label="Close menu"
              onClick={() => setDrawerOpen(false)}
            >
              <Icon name="close" size={18} />
            </button>
            {nav.items.map((item) => (
              <a
                key={item.href}
                className="rounded-[10px] px-2.5 py-3 text-lg font-semibold hover:bg-white/7"
                href={item.href}
                onClick={() => setDrawerOpen(false)}
              >
                {item.label}
              </a>
            ))}
            {nav.menu.items.map((item) => (
              <a
                key={item.label}
                className="group/link flex items-center gap-2 rounded-[10px] px-2.5 py-3 text-lg font-semibold hover:bg-white/7"
                href={item.href}
                target="_blank"
                rel="noreferrer"
              >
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
