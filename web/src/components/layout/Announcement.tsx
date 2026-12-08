"use client";

import { useState } from "react";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Icon } from "@/components/ui/Icon";
import { announcement } from "@/content/site";

/** Dismissible bar above the header. */
export function Announcement() {
  const [open, setOpen] = useState(true);
  if (!open) return null;

  return (
    <div className="relative flex justify-center bg-iris px-12 py-[9px] text-center text-[15px] font-semibold text-white">
      <p>
        {announcement.text}{" "}
        <a
          className="group/link ml-1.5 inline-flex items-center gap-1.5 rounded-full border border-white/60 px-2.5 py-px transition-colors hover:bg-white/15"
          href={announcement.href}
          target="_blank"
          rel="noreferrer"
        >
          {announcement.cta}
          <ArrowChip bare />
        </a>
      </p>
      <button
        type="button"
        className="absolute right-3.5 top-1/2 grid size-[26px] -translate-y-1/2 place-items-center rounded-full opacity-80 hover:bg-white/20 hover:opacity-100"
        aria-label="Dismiss announcement"
        onClick={() => setOpen(false)}
      >
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
