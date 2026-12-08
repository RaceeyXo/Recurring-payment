"use client";

import { useEffect, useRef } from "react";
import { brand } from "@/content/site";

/** A round face on a clock-like body. Its pupils follow the pointer and it blinks. */
export function Mascot({ className = "" }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const move = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = svg.getBoundingClientRect();
        const dx = event.clientX - (rect.left + rect.width / 2);
        const dy = event.clientY - (rect.top + rect.height / 2);
        const distance = Math.hypot(dx, dy) || 1;
        const reach = Math.min(1, distance / 260);
        svg.style.setProperty("--ex", `${((dx / distance) * 3.2 * reach).toFixed(2)}px`);
        svg.style.setProperty("--ey", `${((dy / distance) * 2.4 * reach).toFixed(2)}px`);
      });
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <svg
      ref={ref}
      className={`w-[150px] animate-bob ${className}`}
      viewBox="0 0 150 104"
      role="img"
      aria-label={`${brand.name} mascot`}
    >
      <path
        className="mascot-body"
        d="M75 6c15 0 24 9 29 17 4-2 9-3 14-3 17 0 28 13 28 29 0 27-33 49-71 49S4 76 4 49c0-16 11-29 28-29 5 0 10 1 14 3 5-8 14-17 29-17Z"
      />
      <g className="mascot-hands">
        <path d="M75 20v12" />
        <path d="M75 20l7 6" />
      </g>
      <g className="mascot-eyes">
        <ellipse cx="57" cy="60" rx="9" ry="10" />
        <ellipse cx="93" cy="60" rx="9" ry="10" />
        <circle className="mascot-pupil" cx="57" cy="61" r="4" />
        <circle className="mascot-pupil" cx="93" cy="61" r="4" />
      </g>
      <path className="mascot-smile" d="M64 79c5 5 17 5 22 0" />
    </svg>
  );
}
