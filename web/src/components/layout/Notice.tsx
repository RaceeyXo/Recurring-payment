"use client";

import { useEffect, useState } from "react";
import { notice } from "@/content/site";

/** Corner toast. Stays dismissed for the rest of the browser session. */
export function Notice() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem("notice-dismissed")) return;
    const timer = window.setTimeout(() => setOpen(true), 1400);
    return () => window.clearTimeout(timer);
  }, []);
  if (!open) return null;
  const dismiss = () => {
    sessionStorage.setItem("notice-dismissed", "1");
    setOpen(false);
  };
  return (
    <div className="notice" role="status">
      <p>{notice.text}</p>
      <div>
        <button type="button" className="btn btn-accent btn-sm" onClick={dismiss}>
          {notice.accept}
        </button>
        <a className="btn btn-outline btn-sm" href={notice.more.href} onClick={dismiss}>
          {notice.more.label}
        </a>
      </div>
    </div>
  );
}
