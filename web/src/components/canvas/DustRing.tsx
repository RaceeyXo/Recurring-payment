"use client";

import { type Draw, useCanvas } from "@/components/canvas/useCanvas";

// Deterministic pseudo-random so the dust layout is identical on every visit.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

const dust = (() => {
  const random = seeded(7);
  const palette = ["#f6d64a", "#f6d64a", "#f6d64a", "#ff6b57", "#5b4bff", "#19c39c", "#59a5ff"];
  return Array.from({ length: 900 }, () => {
    const spread = (random() + random() + random()) / 3 - 0.5;
    return {
      angle: random() * Math.PI * 2,
      offset: spread * 0.42,
      size: random() < 0.06 ? 2.4 + random() * 2 : 0.7 + random() * 1.3,
      colour: palette[Math.floor(random() * palette.length)],
      speed: 0.02 + random() * 0.05,
      phase: random() * Math.PI * 2,
      star: random() < 0.05,
    };
  });
})();

const drawDust: Draw = (ctx, w, h, t) => {
  ctx.clearRect(0, 0, w, h);
  const cx = w / 2;
  const cy = h / 2;
  const rx = Math.min(w * 0.44, 640);
  const ry = Math.min(h * 0.4, 330);
  for (const p of dust) {
    const a = p.angle + t * p.speed;
    const k = 1 + p.offset;
    const x = cx + Math.cos(a) * rx * k;
    const y = cy + Math.sin(a) * ry * k + Math.sin(a * 3 + p.phase) * 8;
    ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + p.phase));
    ctx.fillStyle = p.colour;
    if (p.star) {
      const s = p.size * 2.2;
      ctx.beginPath();
      ctx.moveTo(x, y - s);
      ctx.quadraticCurveTo(x, y, x + s, y);
      ctx.quadraticCurveTo(x, y, x, y + s);
      ctx.quadraticCurveTo(x, y, x - s, y);
      ctx.quadraticCurveTo(x, y, x, y - s);
      ctx.fill();
    } else {
      ctx.fillRect(x, y, p.size, p.size);
    }
  }
  ctx.globalAlpha = 1;
};

export function DustRing() {
  const ref = useCanvas(drawDust);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 size-full" aria-hidden="true" />;
}
