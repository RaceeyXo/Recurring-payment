"use client";

import { useId, useState } from "react";

/** One-at-a-time accordion. The first row starts open. */
export function Accordion({ items }: { items: readonly { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-dashed border-line first:border-t">
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-6 px-1 py-5 text-left text-[19px] font-semibold tracking-[-0.02em]"
                aria-expanded={isOpen}
                aria-controls={`${base}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.q}
                <span className="acc-icon" data-open={isOpen} aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`${base}-${i}`}
              role="region"
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-[400ms] ease-soft ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`max-w-[62ch] px-1 pb-[22px] text-soft transition-opacity duration-300 ${
                    isOpen ? "opacity-100 delay-100" : "opacity-0"
                  }`}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
