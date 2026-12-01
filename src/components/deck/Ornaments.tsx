"use client";
import { useId, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Chamfered (cut-corner) clip-path used by the nested gold frames. */
export const chamfer = (c: number) =>
  `polygon(${c}px 0px, calc(100% - ${c}px) 0px, 100% ${c}px, 100% calc(100% - ${c}px), calc(100% - ${c}px) 100%, ${c}px 100%, 0px calc(100% - ${c}px), 0px ${c}px)`;

const DIAMOND =
  "url(\"data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2214%22%20height%3D%2214%22%3E%3Cpath%20d%3D%22M7%200L14%207L7%2014L0%207Z%22%20fill%3D%22none%22%20stroke%3D%22%23fff%22%20stroke-width%3D%22.6%22%2F%3E%3C%2Fsvg%3E\")";

const spin = (s: number, rev = false): CSSProperties => ({
  animation: `${rev ? "spin-rev" : "spin-slow"} ${s}s linear infinite`,
});

/** Red gem facets (viewBox 0 0 64 64). */
function Facets({ id }: { id: string }) {
  const f = [
    ["M20 10H44L38 26H26Z", "#ffe8e8"],
    ["M20 10L26 26H15.5Z", "#ffb3b3"],
    ["M20 10L15.5 26H5Z", "#ff7a7a"],
    ["M44 10L38 26H48.5Z", "#ff9a9a"],
    ["M44 10L48.5 26H59Z", "#f25555"],
    ["M5 26H15.5L32 58Z", "#e03a3a"],
    ["M15.5 26H26L32 58Z", "#f05050"],
    ["M26 26H38L32 58Z", "#ff6b6b"],
    ["M38 26H48.5L32 58Z", "#d92d2d"],
    ["M48.5 26H59L32 58Z", "#a81f1f"],
  ];
  return (
    <>
      <defs>
        <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".55" />
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".28" />
        </linearGradient>
      </defs>
      {f.map(([d, c]) => (
        <path
          key={d}
          d={d}
          fill={c}
          stroke="#fff"
          strokeOpacity=".4"
          strokeWidth=".6"
          strokeLinejoin="round"
        />
      ))}
      <path d="M20 10H44L59 26L32 58L5 26Z" fill={`url(#${id}-shine)`} />
      <path d="M22 12H30L28.5 17H21Z" fill="#fff" opacity=".75" />
      <path
        d="M20 10H44L59 26L32 58L5 26Z"
        fill="none"
        stroke="#fff"
        strokeOpacity=".9"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </>
  );
}

function Shard({ t }: { t: string }) {
  return (
    <g transform={t}>
      <path
        d="M0 -6L4.5 0L0 6L-4.5 0Z"
        fill="#ffd0d0"
        stroke="#fff"
        strokeOpacity=".7"
        strokeWidth=".6"
      />
      <path
        d="M-4.5 0H4.5M0 -6L0 6"
        stroke="#fff"
        strokeOpacity=".35"
        strokeWidth=".4"
      />
    </g>
  );
}

const STAR = "M0 -9L1.2 -1.2L9 0L1.2 1.2L0 9L-1.2 1.2L-9 0L-1.2 -1.2Z";

/** Dashed rotating rings (amber) used behind the gem. */
function Rings({ className }: { className?: string }) {
  const marks = [0, 90, 180, 270];
  return (
    <svg
      viewBox="0 0 92 92"
      aria-hidden="true"
      className={cn("fill-none stroke-amber-200", className)}
    >
      <g style={{ transformBox: "view-box", transformOrigin: "center", ...spin(50) }}>
        <circle cx="46" cy="46" r="44" strokeOpacity=".55" strokeDasharray="1 3.4" strokeLinecap="round" />
        <circle cx="46" cy="46" r="38" strokeOpacity=".3" />
        {marks.map((r) => (
          <path
            key={r}
            d="M46 5.5l2.4 2.5L46 10.5L43.6 8z"
            transform={`rotate(${r} 46 46)`}
            className="fill-amber-300 stroke-none"
          />
        ))}
      </g>
      <g style={{ transformBox: "view-box", transformOrigin: "center", ...spin(32, true) }}>
        <circle cx="46" cy="46" r="31" strokeOpacity=".4" strokeDasharray="7 4" />
        {[45, 135, 225, 315].map((r) => (
          <circle
            key={r}
            cx="46"
            cy="15"
            r="1.2"
            transform={`rotate(${r} 46 46)`}
            className="fill-amber-200 stroke-none"
          />
        ))}
      </g>
    </svg>
  );
}

function Rays({ big }: { big?: boolean }) {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute block opacity-70"
        style={{
          ...(big
            ? { inset: "0" }
            : { top: -82, right: -72, width: 240, height: 240 }),
          background:
            "repeating-conic-gradient(oklch(0.78 0.18 40 / 0.5) 0deg, oklch(0.78 0.18 40 / 0.5) 4deg, transparent 4deg, transparent 14deg)",
          maskImage: "radial-gradient(circle, #000 12%, transparent 66%)",
          WebkitMaskImage: "radial-gradient(circle, #000 12%, transparent 66%)",
          ...spin(90),
        }}
      />
      <span
        aria-hidden="true"
        className="absolute block opacity-80"
        style={{
          ...(big
            ? { inset: "16%" }
            : { top: -42, right: -32, width: 160, height: 160 }),
          background:
            "repeating-conic-gradient(from 7deg, oklch(0.92 0.12 90 / 0.55) 0deg, oklch(0.92 0.12 90 / 0.55) 1.4deg, transparent 1.4deg, transparent 9deg)",
          maskImage: "radial-gradient(circle, #000 18%, transparent 70%)",
          WebkitMaskImage: "radial-gradient(circle, #000 18%, transparent 70%)",
          ...spin(60, true),
        }}
      />
    </>
  );
}

function Corner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 22 22"
      aria-hidden="true"
      className={cn("absolute fill-none stroke-amber-300/80", className)}
    >
      <path d="M4 20V10.9L10.9 4H20" strokeWidth="1" strokeLinejoin="round" />
      <path d="M7.5 20V12.3L12.3 7.5H20" strokeWidth=".6" strokeOpacity=".5" strokeLinejoin="round" />
      <circle cx="4" cy="20" r="1.1" className="fill-amber-300 stroke-none" />
      <circle cx="20" cy="4" r="1.1" className="fill-amber-300 stroke-none" />
    </svg>
  );
}

/** Slanted amber tag (like the "Số dư" label in the reference card). */
export function GemTag({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center bg-linear-to-r from-amber-200 to-amber-400 font-semibold tracking-wide text-amber-950",
        className,
      )}
      style={{ clipPath: "polygon(8px 0px, 100% 0px, calc(100% - 8px) 100%, 0px 100%)" }}
    >
      {children}
    </span>
  );
}

/** The decorative cluster: rays + rings + glowing gem + sparkles (anchored top-right). */
function Cluster({ id, scale }: { id: string; scale: number }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 right-0 -z-10"
      style={{
        width: 136,
        height: 104,
        transform: `scale(${scale})`,
        transformOrigin: "top right",
      }}
    >
      <Rays />
      <Rings className="absolute top-[-8px] right-[2px] size-[92px]" />
      <svg viewBox="0 0 136 104" className="absolute top-0 right-0 h-[104px] w-[136px]">
        <defs>
          <radialGradient id={`${id}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#ff6b6b" stopOpacity=".7" />
            <stop offset=".55" stopColor="#e03131" stopOpacity=".22" />
            <stop offset="1" stopColor="#e03131" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="88" cy="38" r="52" fill={`url(#${id}-glow)`} />
        {[
          [24, 40, 1.1, 0.55],
          [56, 12, 0.9, 0.8],
          [46, 54, 1.2, 0.45],
          [112, 8, 1, 0.7],
          [124, 38, 1.3, 0.6],
          [108, 84, 0.9, 0.5],
          [70, 90, 1.1, 0.4],
          [88, 4, 0.8, 0.75],
        ].map(([x, y, r, o]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r={r} fill="#fde68a" opacity={o} />
        ))}
        <Shard t="translate(34 46) rotate(18) scale(0.9)" />
        <Shard t="translate(128 80) rotate(-24) scale(1.1)" />
        <Shard t="translate(118 7) rotate(12) scale(0.7)" />
        <ellipse cx="88" cy="66" rx="20" ry="3" fill="#ff6b6b" opacity=".28" />
        <g transform="translate(60 8) scale(.875)">
          <Facets id={id} />
        </g>
        <g transform="translate(72 21)">
          <path
            d={STAR}
            fill="#fff"
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: "twinkle 3.4s ease-in-out infinite",
            }}
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Chamfered gold-red card with spinning rays, sheen, ring, gem and sparkles.
 * Inspired by the "balance card" reference; amber is only a small accent here.
 */
export function GemCard({
  className,
  bodyClassName,
  children,
  tag,
  c = 24,
  scale = 1.7,
}: {
  className?: string;
  bodyClassName?: string;
  children?: ReactNode;
  tag?: ReactNode;
  c?: number;
  scale?: number;
}) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div
      className={cn(
        "drop-shadow-[0_8px_18px_oklch(0.5_0.2_25/0.28)] dark:drop-shadow-[0_8px_18px_oklch(0_0_0/0.45)]",
        className,
      )}
    >
      <div
        className="h-full p-px"
        style={{
          clipPath: chamfer(c),
          background:
            "linear-gradient(135deg, oklch(0.9 0.12 85), oklch(0.62 0.235 24) 40%, oklch(0.36 0.1 24) 70%, oklch(0.88 0.12 85))",
        }}
      >
        <div
          className="h-full p-[3px]"
          style={{ clipPath: chamfer(c * 0.97), background: "oklch(0.1 0.02 20)" }}
        >
          <div
            className="h-full p-px"
            style={{
              clipPath: chamfer(c * 0.82),
              background:
                "linear-gradient(135deg, oklch(0.85 0.12 85 / 0.7), oklch(0.62 0.2 24 / 0.25) 55%, oklch(0.85 0.12 85 / 0.5))",
            }}
          >
            <div
              className={cn(
                "relative isolate flex h-full flex-col justify-between gap-3 overflow-hidden text-white",
                bodyClassName,
              )}
              style={{
                clipPath: chamfer(c * 0.77),
                background:
                  "radial-gradient(70% 90% at 80% 25%, oklch(0.46 0.2 24 / 0.5), transparent 70%), radial-gradient(120% 100% at 0% 100%, oklch(0.08 0.02 20 / 0.9), transparent 60%), radial-gradient(130% 100% at 100% 0%, oklch(0.34 0.14 22) 0%, oklch(0.19 0.06 20) 50%, oklch(0.11 0.02 20) 100%)",
              }}
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 -z-10 block opacity-[0.12]"
                style={{
                  backgroundImage: DIAMOND,
                  maskImage: "linear-gradient(to left, #000, transparent 85%)",
                  WebkitMaskImage: "linear-gradient(to left, #000, transparent 85%)",
                }}
              />
              <Cluster id={id} scale={scale} />
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 -z-10 block w-1/3"
                style={{ animation: "sheen 7s ease-in-out infinite" }}
              >
                <span
                  className="block h-full w-full bg-linear-to-r from-transparent via-white/15 to-transparent"
                  style={{ transform: "skewX(-20deg)" }}
                />
              </span>
              <Corner className="top-0 left-0 size-[34px]" />
              <Corner className="top-0 right-0 size-[34px] -scale-x-100" />
              <Corner className="bottom-0 left-0 size-[34px] -scale-y-100" />
              <Corner className="right-0 bottom-0 size-[34px] -scale-100" />
              {tag && <GemTag className="h-[34px] px-5 text-[18px]">{tag}</GemTag>}
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Large standalone gem with rotating rays and rings (closing slide). */
export function GemHero({ className }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative drop-shadow-[0_18px_40px_oklch(0.5_0.2_25/0.35)] dark:drop-shadow-[0_18px_40px_oklch(0_0_0/0.55)]",
        className,
      )}
    >
      <div
        className="absolute inset-[-8%] rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle, oklch(0.62 0.235 24 / 0.55) 0%, oklch(0.62 0.235 24 / 0.16) 45%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0">
        <Rays big />
      </div>
      <Rings className="absolute inset-[4%] size-[92%]" />
      <svg viewBox="0 0 64 64" className="absolute inset-[22%] size-[56%]">
        <Facets id={id} />
      </svg>
      <svg viewBox="-60 -60 120 120" className="absolute inset-0 size-full">
        <g transform="translate(-3 -14) scale(1.4)">
          <path
            d={STAR}
            fill="#fff"
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: "twinkle 3.4s ease-in-out infinite",
            }}
          />
        </g>
        {[
          [-48, -30, 0.9],
          [44, -44, 0.7],
          [50, 28, 1.1],
          [-40, 40, 0.8],
        ].map(([x, y, s], k) => (
          <path
            key={k}
            d="M0 -6L4.5 0L0 6L-4.5 0Z"
            fill="#ffd0d0"
            stroke="#fff"
            strokeOpacity=".7"
            strokeWidth=".6"
            transform={`translate(${x} ${y}) rotate(${k * 17}) scale(${s})`}
            style={{ animation: `twinkle ${3 + k * 0.5}s ease-in-out ${k * 0.4}s infinite` }}
          />
        ))}
      </svg>
    </div>
  );
}

/** Four-point sparkle used in the ambient background. */
export function Sparkle({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("absolute", className)} style={style}>
      <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
    </svg>
  );
}
