"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

export function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({
        start: el.scrollLeft < 8,
        end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const step = (direction: 1 | -1) => {
    const el = track.current;
    const card = el?.firstElementChild as HTMLElement | null;
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.offsetWidth + 24), behavior: "smooth" });
  };

  return (
    <div className="carousel">
      <button type="button" className="carousel-btn prev" aria-label="Previous" disabled={edge.start} onClick={() => step(-1)}>
        <Icon name="left" size={18} />
      </button>
      <div className="carousel-track" ref={track} role="group" aria-label={label} tabIndex={0}>
        {children}
      </div>
      <button type="button" className="carousel-btn next" aria-label="Next" disabled={edge.end} onClick={() => step(1)}>
        <Icon name="right" size={18} />
      </button>
    </div>
  );
}
