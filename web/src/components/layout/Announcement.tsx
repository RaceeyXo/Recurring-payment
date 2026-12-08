"use client";

import { useState } from "react";
import { announcement } from "@/content/site";
import { ArrowChip } from "@/components/ui/ArrowChip";
import { Icon } from "@/components/ui/Icon";

export function Announcement() {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  return (
    <div className="announce">
      <p>
        {announcement.text}{" "}
        <a href={announcement.href} target="_blank" rel="noreferrer">
          {announcement.cta}
          <ArrowChip />
        </a>
      </p>
      <button type="button" aria-label="Dismiss announcement" onClick={() => setOpen(false)}>
        <Icon name="close" size={14} />
      </button>
    </div>
  );
}
