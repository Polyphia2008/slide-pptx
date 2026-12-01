"use client";
import { animate } from "animejs";
import { useEffect, useRef } from "react";

/** Timing (ms). The outgoing slide shrinks for EXIT_MS (see Deck.tsx), then the paper appears. */
export const EXIT_MS = 520;
const FLY_MS = 1250;
const PAPER_W = 307; // 1920 * 0.16
const PAPER_H = 173; // 1080 * 0.16

type Pt = [number, number];
const bez = (a: Pt, b: Pt, c: Pt, d: Pt, t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
    u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1],
  ];
};
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const outBack = (t: number) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
const inOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;
const inQuad = (t: number) => t * t;

/**
 * Slide transition overlay: the old slide has shrunk into a sheet of paper,
 * the sheet folds into a paper plane which then flies off along a curve (anime.js).
 */
export default function PaperPlane({ index, dir }: { index: number; dir: number }) {
  const root = useRef<HTMLDivElement>(null);
  const paper = useRef<HTMLDivElement>(null);
  const plane = useRef<HTMLDivElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const first = useRef(true);
  const running = useRef<ReturnType<typeof animate> | null>(null);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const $root = root.current;
    const $paper = paper.current;
    const $plane = plane.current;
    const $trail = trail.current;
    if (!$root || !$paper || !$plane || !$trail) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    running.current?.pause();
    const sx = dir >= 0 ? 1 : -1;
    const X = (x: number) => (sx > 0 ? x : 1920 - x);
    const P0: Pt = [X(960), 540];
    const P1: Pt = [X(1180), 880];
    const P2: Pt = [X(1250), 120];
    const P3: Pt = [X(2250), -260];
    const pts: Pt[] = Array.from({ length: 61 }, (_, i) => bez(P0, P1, P2, P3, i / 60));
    const ang = (t: number) => {
      const a = bez(P0, P1, P2, P3, Math.max(0, t - 0.01));
      const b = bez(P0, P1, P2, P3, Math.min(1, t + 0.01));
      return (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI;
    };

    $root.style.display = "block";
    $paper.style.opacity = "0";
    $plane.style.opacity = "0";
    $trail.setAttribute("d", "");

    const st = { t: 0 };
    const A = 0.14; // paper appears   (0 → A)
    const B = 0.3; // paper folds into plane (A → B)
    running.current = animate(st, {
      t: 1,
      duration: FLY_MS,
      delay: EXIT_MS - 60,
      ease: "linear",
      onUpdate: () => {
        const t = st.t;
        // 1) sheet of paper where the slide shrank to
        const pa = clamp(t / A);
        const fold = clamp((t - A) / (B - A));
        const paperOpacity = pa * (1 - fold);
        $paper.style.opacity = String(paperOpacity);
        $paper.style.transform = `translate(${P0[0] - PAPER_W / 2}px, ${P0[1] - PAPER_H / 2}px) rotate(${-14 * inOutSine(fold)}deg) scale(${(1 - 0.5 * inOutSine(fold)) * (0.94 + 0.06 * outBack(pa))}, ${1 - 0.78 * inOutSine(fold)})`;
        // 2) paper plane
        const pf = clamp((t - A * 0.9) / (B - A * 0.9));
        const fly = clamp((t - B) / (1 - B));
        const e = inQuad(inOutSine(fly) * 0.35 + fly * 0.65);
        const [px, py] = bez(P0, P1, P2, P3, e);
        const a = fly > 0 ? ang(e) : 0;
        const sc = 0.5 + 0.5 * outBack(pf) + 0.35 * Math.sin(Math.PI * fly) - 0.3 * fly;
        $plane.style.opacity = String(pf > 0 ? Math.min(1, pf * 1.6) : 0);
        $plane.style.transform = `translate(${px}px, ${py}px) rotate(${a}deg) scale(${sc}, ${sx * sc})`;
        // 3) dashed trail
        if (fly > 0) {
          const n = Math.max(1, Math.round(e * 60));
          const from = Math.max(0, n - 34);
          let d = "";
          for (let i = from; i <= n; i++) d += (i === from ? "M" : "L") + pts[i][0].toFixed(1) + " " + pts[i][1].toFixed(1);
          $trail.setAttribute("d", d);
          $trail.style.opacity = String(0.85 * (1 - clamp((fly - 0.8) / 0.2)));
        }
      },
      onComplete: () => {
        $root.style.display = "none";
      },
    });
    return () => {
      running.current?.pause();
    };
  }, [index, dir]);

  return (
    <div ref={root} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30" style={{ display: "none" }}>
      <svg viewBox="0 0 1920 1080" className="absolute inset-0 size-full overflow-visible">
        <path
          ref={trail}
          fill="none"
          className="stroke-brand"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="2 16"
        />
      </svg>
      <div
        ref={paper}
        className="absolute top-0 left-0 overflow-hidden rounded-[14px] bg-card ring-2 ring-brand/40"
        style={{ width: PAPER_W, height: PAPER_H, opacity: 0, boxShadow: "0 18px 40px -12px oklch(0.5 0.2 25 / 0.45)" }}
      >
        <div className="h-[26px] bg-brand" />
        <div className="mx-5 mt-4 h-3 w-1/2 rounded-full bg-foreground/80" />
        <div className="mx-5 mt-3 h-2.5 w-4/5 rounded-full bg-foreground/20" />
        <div className="mx-5 mt-2.5 h-2.5 w-3/5 rounded-full bg-foreground/20" />
        <div className="absolute right-0 bottom-0 size-[44px] bg-brand/15" style={{ clipPath: "polygon(100% 0, 100% 100%, 0 100%)" }} />
      </div>
      <div ref={plane} className="absolute top-0 left-0" style={{ opacity: 0, width: 0, height: 0 }}>
        <svg
          viewBox="0 0 180 120"
          width="190"
          height="127"
          className="absolute overflow-visible"
          style={{ left: -95, top: -63, filter: "drop-shadow(0 14px 14px oklch(0.45 0.2 25 / 0.35))" }}
        >
          {/* upper wing */}
          <path d="M6 54 L176 6 L74 66 Z" className="fill-card stroke-foreground/40" strokeWidth="2.5" strokeLinejoin="round" />
          {/* lower wing / body */}
          <path d="M74 66 L176 6 L90 112 Z" className="fill-brand stroke-brand-deep" strokeWidth="2.5" strokeLinejoin="round" />
          {/* centre keel */}
          <path d="M74 66 L90 112 L82 76 Z" className="fill-brand-deep" />
          <path d="M6 54 L74 66" className="stroke-foreground/25" strokeWidth="2" fill="none" />
        </svg>
      </div>
    </div>
  );
}
