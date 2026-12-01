"use client";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { EASE } from "./ui";

const COLORS = ["#ff4d6d", "#f22135", "#ff7b7f", "#ff8fa3", "#e72023", "#ff5c8a"];
const HEART =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

type Float = {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  sway: number;
  rise: number;
  dur: number;
  rot: number;
};

const LABELS = ["", "Cần cố gắng hơn", "Tạm ổn", "Khá tốt", "Rất tốt", "Xuất sắc! Cảm ơn bạn"];
const MAX_ACTIVE = 70;

export function HeartIcon({
  className,
  fill = "currentColor",
  stroke,
  style,
}: {
  className?: string;
  fill?: string;
  stroke?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d={HEART} fill={fill} stroke={stroke} strokeWidth={stroke ? 1.6 : 0} strokeLinejoin="round" />
      {fill !== "none" && <ellipse cx="7.6" cy="7.4" rx="2.1" ry="1.3" transform="rotate(-35 7.6 7.4)" fill="#fff" opacity="0.45" />}
    </svg>
  );
}

/** Live-stream style "thả tim" + 1-5 heart rating for the closing slide. */
export default function HeartRating({ className }: { className?: string }) {
  const layer = useRef<HTMLDivElement>(null);
  const big = useRef<HTMLButtonElement>(null);
  const idRef = useRef(0);
  const timers = useRef<number[]>([]);
  const [hearts, setHearts] = useState<Float[]>([]);
  const [count, setCount] = useState(0);
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [bump, setBump] = useState(0);

  const spawn = useCallback((origin: HTMLElement | null, n: number) => {
    const L = layer.current;
    if (!L) return;
    const lr = L.getBoundingClientRect();
    const s = lr.width / (L.offsetWidth || 1) || 1;
    const or = origin?.getBoundingClientRect();
    const ox = or ? (or.left + or.width / 2 - lr.left) / s : L.offsetWidth / 2;
    const oy = or ? (or.top + or.height / 2 - lr.top) / s : L.offsetHeight / 2;
    for (let k = 0; k < n; k++) {
      const t = window.setTimeout(() => {
        const h: Float = {
          id: ++idRef.current,
          x: ox + (Math.random() - 0.5) * 36,
          y: oy,
          size: 34 + Math.random() * 40,
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          sway: (Math.random() < 0.5 ? -1 : 1) * (30 + Math.random() * 70),
          rise: 420 + Math.random() * 280,
          dur: 2.4 + Math.random() * 1.4,
          rot: (Math.random() - 0.5) * 50,
        };
        setHearts((a) => [...a.slice(-(MAX_ACTIVE - 1)), h]);
      }, k * 90);
      timers.current.push(t);
    }
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => spawn(big.current, 5), 1300);
    const list = timers.current;
    return () => {
      window.clearTimeout(t);
      list.forEach(window.clearTimeout);
    };
  }, [spawn]);

  const like = () => {
    setCount((c) => c + 1);
    setBump((b) => b + 1);
    spawn(big.current, 4);
  };
  const rate = (n: number, el: HTMLElement) => {
    setRating(n);
    setCount((c) => c + n);
    setBump((b) => b + 1);
    spawn(el, n + 1);
  };
  const shown = hover || rating;

  return (
    <div className={cn("panel-tint relative flex items-center gap-7 rounded-[26px] px-7 py-6", className)}>
      {/* floating hearts layer (no clipping, ignores pointer) */}
      <div ref={layer} aria-hidden="true" className="pointer-events-none absolute inset-0 z-30">
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            className="absolute block will-change-transform"
            style={{ left: h.x - h.size / 2, top: h.y - h.size / 2, width: h.size, height: h.size }}
            initial={{ opacity: 0, scale: 0.2, x: 0, y: 0 }}
            animate={{
              opacity: [0, 1, 1, 0],
              scale: [0.2, 1.15, 1, 0.9],
              y: [0, -h.rise * 0.45, -h.rise],
              x: [0, h.sway, -h.sway * 0.6],
              rotate: [0, h.rot, -h.rot],
            }}
            transition={{ duration: h.dur, ease: "easeOut" }}
            onAnimationComplete={() => setHearts((a) => a.filter((x) => x.id !== h.id))}
          >
            <HeartIcon className="size-full drop-shadow-[0_4px_8px_rgba(231,32,35,0.35)]" fill={h.color} />
          </motion.span>
        ))}
      </div>

      <div className="relative shrink-0">
        <span className="absolute inset-0 rounded-full bg-brand/50" style={{ animation: "pulse-ring 2.2s ease-out infinite" }} />
        <motion.button
          ref={big}
          type="button"
          aria-label="Thả tim cho Nhóm 7"
          onClick={like}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.86 }}
          className="gloss relative grid size-[128px] place-items-center rounded-full text-white ring-4 ring-white/70 outline-none focus-visible:ring-brand dark:ring-white/25"
        >
          <motion.span
            key={bump}
            className="block size-[64px]"
            initial={{ scale: bump ? 0.6 : 1 }}
            animate={{ scale: [bump ? 0.6 : 1, 1.25, 1] }}
            transition={{ duration: 0.45, ease: EASE }}
          >
            <HeartIcon className="size-full drop-shadow-md" fill="#fff" />
          </motion.span>
        </motion.button>
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <span className="label !text-[19px]">Chấm điểm cho Nhóm 7</span>
          <span className="chip chip-brand !py-1.5 !text-[20px]" aria-live="polite">
            <HeartIcon className="size-[20px]" fill="currentColor" />
            <motion.span key={count} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.25 }}>
              {count}
            </motion.span>
          </span>
        </div>
        <div className="mt-3 flex items-center gap-2" role="radiogroup" aria-label="Chấm điểm từ 1 đến 5 trái tim" onMouseLeave={() => setHover(0)}>
          {[1, 2, 3, 4, 5].map((n) => (
            <motion.button
              key={n}
              type="button"
              role="radio"
              aria-checked={rating === n}
              aria-label={`${n} trái tim`}
              onMouseEnter={() => setHover(n)}
              onFocus={() => setHover(n)}
              onBlur={() => setHover(0)}
              onClick={(e) => rate(n, e.currentTarget)}
              whileHover={{ scale: 1.18, rotate: -6 }}
              whileTap={{ scale: 0.82 }}
              className="size-[62px] rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <HeartIcon
                className={cn("size-full transition-all duration-200", n <= shown ? "text-brand drop-shadow-[0_3px_6px_rgba(231,32,35,0.4)]" : "text-foreground/25")}
                fill={n <= shown ? "#f22135" : "none"}
                stroke={n <= shown ? undefined : "currentColor"}
              />
            </motion.button>
          ))}
        </div>
        <p className="mt-2 h-[34px] text-[26px] leading-tight font-medium text-foreground/75">
          {shown ? LABELS[shown] : "Chạm để thả tim và chấm điểm"}
        </p>
      </div>
    </div>
  );
}
