"use client";
import { useEffect, useRef } from "react";

type Bundle = {
  n: number; // number of hairlines
  base: number; // vertical centre (0..1)
  a1: number;
  k1: number;
  p1: number;
  s1: number;
  a2: number;
  k2: number;
  p2: number;
  s2: number;
  w0: number; // min spread (fraction of height)
  w1: number; // extra spread
  kw: number;
  pw: number;
  sw: number;
  alpha: number;
};

const BUNDLES: Bundle[] = [
  { n: 54, base: 0.52, a1: 0.2, k1: 3.1, p1: 0.4, s1: 0.16, a2: 0.07, k2: 7.2, p2: 1.7, s2: 0.23, w0: 0.012, w1: 0.17, kw: 4.4, pw: 0.8, sw: 0.2, alpha: 0.55 },
  { n: 40, base: 0.6, a1: 0.17, k1: 2.6, p1: 2.4, s1: 0.13, a2: 0.06, k2: 6.1, p2: 0.3, s2: 0.2, w0: 0.01, w1: 0.12, kw: 3.7, pw: 2.6, sw: 0.17, alpha: 0.4 },
];

/**
 * msv.vn sign-in style "vầng nét gạch": bundles of hairline curves that fan out and
 * pinch together like silk ribbons, with a soft blurred glow underneath.
 */
export default function Streaks({ dark }: { dark: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const darkRef = useRef(dark);
  useEffect(() => {
    darkRef.current = dark;
  }, [dark]);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    const fit = () => {
      const k = Math.min(window.devicePixelRatio || 1, 1.5) * 0.8;
      W = Math.max(2, Math.round(cv.clientWidth * k));
      H = Math.max(2, Math.round(cv.clientHeight * k));
      cv.width = W;
      cv.height = H;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(cv);

    const draw = (t: number) => {
      const isDark = darkRef.current;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = isDark ? "lighter" : "source-over";
      const rgb = isDark ? "255,66,78" : "206,38,58";
      const STEPS = 56;
      BUNDLES.forEach((b, bi) => {
        const cx: number[] = [];
        const cy: number[] = [];
        const sp: number[] = [];
        for (let i = 0; i <= STEPS; i++) {
          const s = i / STEPS;
          cx.push(s * W * 1.12 - W * 0.06);
          cy.push(
            H *
              (b.base +
                b.a1 * Math.sin(s * b.k1 + b.p1 + t * b.s1) +
                b.a2 * Math.sin(s * b.k2 + b.p2 + t * b.s2)),
          );
          const env = 0.5 + 0.5 * Math.sin(s * b.kw + b.pw + t * b.sw);
          sp.push(H * (b.w0 + b.w1 * env * env));
        }
        const g = ctx.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, `rgba(${rgb},0)`);
        g.addColorStop(0.2, `rgba(${rgb},1)`);
        g.addColorStop(0.7, `rgba(${rgb},1)`);
        g.addColorStop(1, `rgba(${rgb},0.15)`);

        // soft glow under the bundle
        ctx.save();
        ctx.filter = `blur(${Math.round(W / 55)}px)`;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.strokeStyle = `rgba(${rgb},${isDark ? 0.2 : 0.14})`;
        ctx.lineWidth = H * 0.07;
        ctx.beginPath();
        for (let i = 0; i <= STEPS; i++) i ? ctx.lineTo(cx[i], cy[i]) : ctx.moveTo(cx[i], cy[i]);
        ctx.stroke();
        ctx.restore();

        // hairlines
        ctx.strokeStyle = g;
        ctx.lineWidth = Math.max(0.7, H / 900);
        for (let l = 0; l < b.n; l++) {
          const u = (l / (b.n - 1)) * 2 - 1;
          ctx.globalAlpha = b.alpha * (0.3 + 0.7 * (1 - Math.pow(Math.abs(u), 1.6))) * (isDark ? 0.95 : 0.8);
          ctx.beginPath();
          for (let i = 0; i <= STEPS; i++) {
            const s = i / STEPS;
            const wob = 1 + 0.12 * Math.sin(s * 5 + l * 0.21 + t * 0.35 + bi);
            const y = cy[i] + u * sp[i] * wob;
            i ? ctx.lineTo(cx[i], y) : ctx.moveTo(cx[i], y);
          }
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      });
    };

    let raf = 0;
    const t0 = performance.now();
    const loop = (now: number) => {
      draw((now - t0) / 1000);
      raf = requestAnimationFrame(loop);
    };
    if (reduce) draw(2);
    else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 size-full"
      style={{ opacity: dark ? 0.9 : 0.85 }}
    />
  );
}
