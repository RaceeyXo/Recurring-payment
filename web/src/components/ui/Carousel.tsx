"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "./Icon";

const arrow =
  "absolute top-1/2 z-2 grid size-[38px] -translate-y-1/2 place-items-center rounded-full border border-line bg-white shadow-soft transition duration-200 hover:scale-110 disabled:pointer-events-none disabled:opacity-30";

/** Horizontal scroll-snap strip with previous and next buttons. Children are the cards. */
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
    <div className="relative">
      <button
        type="button"
        className={`${arrow} left-3.5`}
        aria-label="Previous"
        disabled={edge.start}
        onClick={() => step(-1)}
      >
        <Icon name="left" size={18} />
      </button>
      <div
        ref={track}
        role="group"
        aria-label={label}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-6 overflow-x-auto pb-0.5 [scrollbar-width:none] [mask-image:linear-gradient(90deg,transparent,#000_4%,#000_96%,transparent)] [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </div>
      <button
        type="button"
        className={`${arrow} right-3.5`}
        aria-label="Next"
        disabled={edge.end}
        onClick={() => step(1)}
      >
        <Icon name="right" size={18} />
      </button>
    </div>
  );
}
