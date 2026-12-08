"use client";

import { useEffect, useState } from "react";
import { buttonClass } from "@/components/ui/Button";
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
    <div
      className="fixed bottom-5 right-5 z-[60] w-[min(420px,calc(100vw-40px))] animate-toast rounded-[20px] bg-white px-6 py-[22px] text-[15px] text-[#5d6068] shadow-lift"
      role="status"
    >
      <p>{notice.text}</p>
      <div className="mt-3.5 flex gap-2.5">
        <button type="button" className={buttonClass({ variant: "accent", size: "sm" })} onClick={dismiss}>
          {notice.accept}
        </button>
        <a className={buttonClass({ variant: "outline", size: "sm" })} href={notice.more.href} onClick={dismiss}>
          {notice.more.label}
        </a>
      </div>
    </div>
  );
}
