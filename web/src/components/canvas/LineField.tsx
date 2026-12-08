"use client";

import { type Draw, useCanvas } from "@/components/canvas/useCanvas";

const lineColours = {
  light: ["#f3a6c8", "#b9a7ff", "#8fd9c0", "#f5c78e", "#9cc3ff"],
  dark: ["#6d5cff", "#2fd3ac", "#ff7aa8", "#f6b03c", "#59a5ff"],
};

function makeLineField(tone: "light" | "dark"): Draw {
  const colours = lineColours[tone];
  const alpha = tone === "light" ? 0.5 : 0.34;
  return (ctx, w, h, t) => {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    const count = Math.max(14, Math.round(w / 46));
    for (let i = 0; i < count; i++) {
      const u = i / (count - 1);
      const sway = Math.sin(t * 0.35 + i * 0.6) * 26;
      const startX = -w * 0.15 + u * w * 1.25;
      const gradient = ctx.createLinearGradient(startX, h, startX + w * 0.5, 0);
      const colour = colours[i % colours.length];
      gradient.addColorStop(0, `${colour}00`);
      gradient.addColorStop(0.45, colour);
      gradient.addColorStop(1, `${colour}00`);
      ctx.strokeStyle = gradient;
      ctx.globalAlpha = alpha * (0.45 + 0.55 * Math.sin(t * 0.5 + i) ** 2);
      ctx.beginPath();
      ctx.moveTo(startX, h + 20);
      ctx.bezierCurveTo(
        startX + w * 0.12 + sway,
        h * 0.62,
        startX + w * 0.2 - sway,
        h * 0.3,
        startX + w * 0.52 + sway * 0.5,
        -20,
      );
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  };
}

const lightField = makeLineField("light");

const darkField = makeLineField("dark");

export function LineField({
  tone = "light",
  className = "",
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  const ref = useCanvas(tone === "light" ? lightField : darkField);
  return (
    <canvas
      ref={ref}
      className={`pointer-events-none absolute inset-0 size-full ${className}`}
      aria-hidden="true"
    />
  );
}
