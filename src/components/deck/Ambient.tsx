"use client";
import { Sparkle } from "./Ornaments";
import Streaks from "./Streaks";

/** msv.vn sign-in style ambient layer: drifting blurred red orbs, dot grain, twinkles, meteors. */
export default function Ambient({ dark }: { dark: boolean }) {
  const a = dark ? "oklch(0.5 0.22 22 / 0.42)" : "oklch(0.8 0.14 20 / 0.55)";
  const b = dark ? "oklch(0.4 0.18 15 / 0.38)" : "oklch(0.86 0.1 10 / 0.6)";
  const c = dark ? "oklch(0.45 0.2 30 / 0.3)" : "oklch(0.78 0.16 28 / 0.38)";
  const sparks: [string, string, number, number][] = [
    ["8%", "14%", 22, 0],
    ["88%", "22%", 16, 1.2],
    ["74%", "78%", 26, 0.6],
    ["16%", "72%", 14, 2],
    ["52%", "8%", 12, 1.7],
    ["94%", "58%", 18, 2.6],
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="orb orb-a" style={{ left: "-8%", top: "-18%", width: 760, height: 760, background: a }} />
      <div className="orb orb-b" style={{ right: "-10%", top: "10%", width: 680, height: 680, background: b }} />
      <div className="orb orb-c" style={{ left: "30%", bottom: "-30%", width: 820, height: 820, background: c }} />
      <Streaks dark={dark} />
      <div className="noise absolute inset-0" />
      {sparks.map(([l, t, s, d], k) => (
        <Sparkle
          key={k}
          className="star text-brand"
          style={{ left: l, top: t, width: s, height: s, ["--t" as string]: "3.4s", ["--dl" as string]: `${d}s` }}
        />
      ))}
      <span className="meteor" style={{ left: "82%", top: "-2%", animationDelay: "1s" }} />
      <span className="meteor" style={{ left: "96%", top: "30%", animationDelay: "4.5s", animationDuration: "8s" }} />
    </div>
  );
}
