"use client";

import { useEffect, useRef } from "react";

const GLYPHS = [
  { text: "</>", className: "top-[18%] left-[8%] text-4xl", delay: "0s" },
  { text: "{ }", className: "top-[62%] left-[12%] text-3xl", delay: "-2s" },
  { text: "=>", className: "top-[24%] right-[9%] text-3xl", delay: "-4s" },
  { text: "( )", className: "top-[68%] right-[14%] text-4xl", delay: "-1s" },
];

/**
 * Hero background for the /developer page: a drifting grid and code glyphs that react to the cursor.
 * The grid shifts against the pointer and the glyphs drift with it (parallax), while a spotlight
 * brightens the grid lines under the cursor. Positions are eased every frame, so movement stays
 * smooth; the loop stops once everything settles. Mouse/trackpad only, and off with reduced motion.
 * Listens on its parent element, which must be positioned (it fills it with `absolute inset-0`).
 */
export function DevpageBackdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Target and current values: pointer position (0–1 across the host) and spotlight strength.
    let tx = 0.5;
    let ty = 0.5;
    let ts = 0;
    let x = 0.5;
    let y = 0.5;
    let s = 0;
    let raf = 0;

    const tick = () => {
      x += (tx - x) * 0.09;
      y += (ty - y) * 0.09;
      s += (ts - s) * 0.07;
      el.style.setProperty("--mx", `${(x * 100).toFixed(2)}%`);
      el.style.setProperty("--my", `${(y * 100).toFixed(2)}%`);
      el.style.setProperty("--px", ((x - 0.5) * 2).toFixed(4));
      el.style.setProperty("--py", ((y - 0.5) * 2).toFixed(4));
      el.style.setProperty("--spot", s.toFixed(3));
      const settled = Math.abs(tx - x) < 0.0005 && Math.abs(ty - y) < 0.0005 && Math.abs(ts - s) < 0.002;
      raf = settled ? 0 : requestAnimationFrame(tick);
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      tx = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
      ty = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
      ts = 1;
      kick();
    };
    const onLeave = () => {
      tx = 0.5;
      ty = 0.5;
      ts = 0;
      kick();
    };

    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0">
      <div className="devpage-parallax absolute inset-0" style={{ "--depth": "-16px" } as React.CSSProperties}>
        <div className="devpage-grid absolute inset-0" />
        <div className="devpage-grid devpage-grid--spot absolute inset-0" />
      </div>
      <div className="devpage-spotlight absolute inset-0" />
      <div
        className="devpage-parallax absolute inset-0 hidden font-mono text-[#8aa0b8] md:block"
        style={{ "--depth": "34px" } as React.CSSProperties}
      >
        {GLYPHS.map((g) => (
          <span key={g.text} className={`devpage-glyph ${g.className}`} style={{ "--d": g.delay } as React.CSSProperties}>
            {g.text}
          </span>
        ))}
      </div>
    </div>
  );
}
