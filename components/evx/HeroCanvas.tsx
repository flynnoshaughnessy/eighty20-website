"use client";

import { useEffect, useRef } from "react";

/**
 * Hero animation: scattered squares assemble into the EVX symbol over ~7s, then stop.
 * LOCKED: the draw function is the approved original, unchanged. Reduced motion draws the final frame.
 */
export function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;
    const reduce = matchMedia("(prefers-reduced-motion:reduce)");
    c.setTransform(1, 0, 0, 1, 0, 0);
    c.scale(2, 2);
    const start = performance.now();
    let last = 0;
    let frame = 0;

    /* eslint-disable prefer-const -- original drawing code kept verbatim */
    function draw(now: number) {
      if (!c) return;
      let t = reduce.matches ? 7 : Math.min(7, (now - start) / 1000);
      if (t < 7) frame = requestAnimationFrame(draw);
      if (t < 7 && now - last < 32) return;
      last = now;
      c.clearRect(0, 0, 700, 610);
      const a = Math.pow(1 - Math.min(1, t / 5.4), 3);
      for (let j = 0; j < 37; j++)
        for (let i = 0; i < 37; i++) {
          const u = i - 18, v = j - 18, r = Math.hypot(u, v), phi = Math.atan2(v, u), s = Math.sin(i * 312.2 + j * 146.7) * 9876, n = s - Math.floor(s);
          let p = i >= 9 && i < 28 && j >= 9 && j < 28, q = p && ((j < 13 && i < 22) || (i < 13 && j < 22)), z = p && ((i >= 24 && j >= 15) || (j >= 24 && i >= 15)), mid = Math.abs(u) < 4 && Math.abs(v) < 4, mark = q || z || mid;
          if (p && !mark) continue;
          if (!mark && (n < 0.13 + (r - 11) * 0.049 || r > 22)) continue;
          let spread = mark ? 0.82 * a : 0.14 + 0.7 * a, angle = phi + spread * (n - 0.55) * 1.8, dist = r * 13 * (1 + spread * (1.5 * n - 0.37)), x = 370 + dist * Math.cos(angle), y = 304 + dist * Math.sin(angle);
          if (!mark && x < 153 && y > 122 && y < 498) continue;
          let size = mark ? 12.5 - a * 9 : 1.7 + n * n * 8.8;
          if (!mark && Math.max(Math.abs(x - 370), Math.abs(y - 304)) < 139) continue;
          c.fillStyle = mid ? "#75E5F7" : q ? "#00BFDF" : z ? "#00EAF3" : ["#00BFDF", "#00EAF3", "#75E5F7"][i % 3];
          c.globalAlpha = mark ? 1 - a * 0.65 : Math.min(1, (23 - r) / 10) * (0.22 + n * 0.6);
          c.fillRect(x - size / 2, y - size / 2, size, size);
        }
      c.globalAlpha = 1;
      if (t > 5.4) {
        c.globalAlpha = Math.min(1, (t - 5.4) / 1.6);
        c.save();
        c.translate(246.5, 180.5);
        c.scale(13, 13);
        c.fillStyle = "#00BFDF";
        c.fillRect(0, 0, 13, 4);
        c.fillRect(0, 0, 4, 13);
        c.fillStyle = "#00EAF3";
        c.fillRect(15, 6, 4, 13);
        c.fillRect(6, 15, 13, 4);
        c.fillStyle = "#75E5F7";
        c.fillRect(6, 6, 7, 7);
        c.restore();
      }
    }
    /* eslint-enable prefer-const */

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, []);

  return <canvas ref={ref} width={1400} height={1220} aria-hidden="true" />;
}
