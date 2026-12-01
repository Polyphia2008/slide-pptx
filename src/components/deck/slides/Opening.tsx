"use client";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight } from "defeat-icons-react";
import { animate, stagger, splitText } from "animejs";
import { GemCard } from "../Ornaments";
import { cn } from "@/lib/utils";
import { EASE, Num, R, useDeck } from "../ui";
/* ───────────────────────── 01 · Cover ───────────────────────── */ function Mask({
  i,
  children,
}: {
  i: number;
  children: ReactNode;
}) {
  return (
    <span className="-my-[0.16em] block overflow-hidden py-[0.16em]">
      <motion.span
        className="block"
        initial={{ y: "115%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: EASE }}
      >
        {children}{" "}
      </motion.span>
    </span>
  );
}
export function Cover() {
  return (
    <section className="absolute inset-0 flex flex-col justify-between px-[100px] pt-[80px] pb-[60px]">
      <R i={0}>
        <div className="eyebrow">
          <span className="dot" /> Tiểu luận Tin học · Nhóm 7 · Chủ đề 14
        </div>
      </R>
      <div>
        <h1 className="font-display text-[168px] leading-[0.98] font-semibold tracking-[-0.055em]">
          <Mask i={0}>Chuyển đổi</Mask>
          <Mask i={1}>
            hệ thống{" "}
            <span className="relative inline-block text-foreground/35">
              cũ
              <motion.span
                className="absolute top-1/2 left-[-2%] h-[9px] w-[104%] origin-left rounded-full bg-brand"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.7, delay: 1.25, ease: EASE }}
              />
            </span>
          </Mask>
          <Mask i={2}>
            sang <span className="text-brand">mới.</span>
          </Mask>
        </h1>
      </div>
      <div className="flex items-end justify-between">
        <R i={7}>
          <p className="font-display max-w-[1100px] text-[38px] leading-[1.25] font-medium tracking-tight">
            Trực tiếp · Song song · Từng giai đoạn · Thí điểm
          </p>
          <div className="mt-8 flex items-center gap-4 text-[26px] text-muted-foreground">
            Nhấn
            <kbd className="rounded-lg bg-card px-4 py-1.5 font-mono text-[24px] text-foreground ring-1 ring-border">
              →
            </kbd>
            để bắt đầu
          </div>
        </R>
        <R i={8}>
          <GemCard className="h-[250px] w-[640px]" bodyClassName="px-8 pt-6 pb-7" tag="Nhóm trưởng">
            <div>
              <div className="font-display text-[50px] leading-tight font-semibold tracking-tight">
                Trần Lê Phú Quý
              </div>
              <div className="mt-1 font-mono text-[28px] tracking-widest text-amber-200">
                26722791
              </div>
            </div>
          </GemCard>
        </R>
      </div>
    </section>
  );
}
/* ───────────────────────── 02 · Members (SVG orbit) ───────────────────────── */ const LEADER =
  { name: "Trần Lê Phú Quý", id: "26722791" };
const MEMBERS = [
  { name: "Lê Huy Quang", id: "26721341" },
  { name: "Nguyễn Ngọc Quí", id: "26715171" },
  { name: "Quách Ngọc Như Quỳnh", id: "26719421" },
  { name: "Huỳnh Lê Hữu Tài", id: "26720071" },
  { name: "Trần Hữu Tài", id: "26721361" },
  { name: "La Hoài Tấn", id: "26722431" },
  { name: "Ngô Thị Bảo Thi", id: "26723511" },
  { name: "Nguyễn Chất Thiện", id: "26715361" },
  { name: "Ngô Thị Thoa", id: "26714371" },
];
const SIZE = 900;
const C = SIZE / 2;
const RINGS = [
  { r: 175, speed: 0.16, start: 0.4 },
  { r: 285, speed: -0.11, start: 1.1 },
  { r: 395, speed: 0.075, start: 2.2 },
];
function Orbit({
  active,
  onHover,
}: {
  active: number;
  onHover: (i: number | null) => void;
}) {
  const nodes = useRef<(SVGGElement | null)[]>([]);
  const label = useRef<SVGGElement | null>(null);
  const activeRef = useRef(active);
  const pausedRef = useRef(false);
  activeRef.current = active;
  const stars = useMemo(() => {
    let s = 11;
    const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    return Array.from({ length: 46 }, () => ({
      x: r() * SIZE,
      y: r() * SIZE,
      r: 0.8 + r() * 1.8,
      t: 2.2 + r() * 3.2,
      d: r() * 4,
    }));
  }, []);
  const labelW = useMemo(
    () => MEMBERS[active].name.length * 15.5 + 56,
    [active],
  );
  const labelWRef = useRef(labelW);
  labelWRef.current = labelW;
  useEffect(() => {
    const angles = MEMBERS.map(
      (_, i) => RINGS[Math.floor(i / 3)].start + ((i % 3) * Math.PI * 2) / 3,
    );
    let factor = 1;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      factor += ((pausedRef.current ? 0 : 1) - factor) * Math.min(1, dt * 6);
      MEMBERS.forEach((_, i) => {
        const ring = RINGS[Math.floor(i / 3)];
        angles[i] += ring.speed * dt * factor;
        const x = C + Math.cos(angles[i]) * ring.r;
        const y = C + Math.sin(angles[i]) * ring.r;
        nodes.current[i]?.setAttribute("transform", `translate(${x} ${y})`);
        if (i === activeRef.current && label.current) {
          const w = labelWRef.current;
          const lx = Math.max(w / 2 + 8, Math.min(SIZE - w / 2 - 8, x));
          const ly = y < 130 ? y + 72 : y - 72;
          label.current.setAttribute("transform", `translate(${lx} ${ly})`);
        }
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      className="size-full"
      role="img"
      aria-label="Quỹ đạo các thành viên nhóm 7"
    >
      {stars.map((s, i) => (
        <circle
          key={i}
          className="star fill-foreground"
          cx={s.x}
          cy={s.y}
          r={s.r}
          style={{
            ["--t" as string]: `${s.t}s`,
            ["--dl" as string]: `${s.d}s`,
          }}
        />
      ))}{" "}
      {RINGS.map((ring, i) => (
        <circle
          key={ring.r}
          cx={C}
          cy={C}
          r={ring.r}
          fill="none"
          className="stroke-foreground/20"
          strokeWidth={1.4}
          strokeDasharray={i === 1 ? "3 9" : "none"}
        />
      ))}{" "}
      <circle
        cx={C}
        cy={C}
        r={RINGS[2].r + 52}
        fill="none"
        className="stroke-foreground/10"
        strokeWidth={1}
        strokeDasharray="2 10"
      />
      {/* leader */}{" "}
      <circle
        className="pulse-ring fill-brand"
        cx={C}
        cy={C}
        r={70}
        opacity={0.4}
      />
      <circle
        className="pulse-ring fill-brand"
        cx={C}
        cy={C}
        r={70}
        opacity={0.4}
        style={{ animationDelay: "1.3s" }}
      />
      <circle cx={C} cy={C} r={84} className="fill-brand" />
      <circle
        cx={C}
        cy={C}
        r={96}
        fill="none"
        className="stroke-brand/40"
        strokeWidth={1.5}
      />
      <text
        x={C}
        y={C - 2}
        textAnchor="middle"
        className="fill-white font-display text-[42px] font-semibold"
      >
        Quý{" "}
      </text>
      <text
        x={C}
        y={C + 28}
        textAnchor="middle"
        className="fill-white/85 font-mono text-[16px] tracking-[0.14em] uppercase"
      >
        Nhóm trưởng{" "}
      </text>
      {/* members */}{" "}
      {MEMBERS.map((m, i) => {
        const on = i === active;
        return (
          <g
            key={m.id}
            ref={(el) => {
              nodes.current[i] = el;
            }}
            onMouseEnter={() => onHover(i)}
            onMouseLeave={() => onHover(null)}
            className="cursor-pointer"
          >
            {on && <circle r={52} className="fill-brand/15" />}{" "}
            <circle
              r={on ? 38 : 32}
              className={on ? "fill-brand" : "fill-card stroke-foreground/30"}
              strokeWidth={1.6}
            />
            <text
              y={7}
              textAnchor="middle"
              className={cn(
                "font-mono text-[25px] font-medium",
                on ? "fill-white" : "fill-foreground",
              )}
            >
              {String(i + 1).padStart(2, "0")}{" "}
            </text>
          </g>
        );
      })}{" "}
      <g ref={label} pointerEvents="none">
        <rect
          x={-labelW / 2}
          y={-27}
          width={labelW}
          height={54}
          rx={27}
          className="fill-foreground"
        />
        <text
          y={9}
          textAnchor="middle"
          className="fill-background font-sans text-[25px] font-medium"
        >
          {MEMBERS[active].name}{" "}
        </text>
      </g>
    </svg>
  );
}
export function Members() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const hoverRef = useRef<number | null>(null);
  hoverRef.current = hover;
  useEffect(() => {
    const t = setInterval(() => {
      if (hoverRef.current === null) setActive((a) => (a + 1) % MEMBERS.length);
    }, 2600);
    return () => clearInterval(t);
  }, []);
  const shown = hover ?? active;
  const titleRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = titleRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const split = splitText(el, { words: false, chars: true });
    const anim = animate(split.chars, {
      y: [
        { to: "-3.5rem", ease: "outExpo", duration: 600 },
        { to: 0, ease: "outBounce", duration: 800, delay: 100 },
      ],
      rotate: { from: "-1turn", delay: 0 },
      delay: stagger(50),
      ease: "inOutCirc",
      loopDelay: 1000,
      loop: true,
    });
    return () => {
      anim.revert();
      split.revert();
    };
  }, []);
  return (
    <section className="absolute inset-0 flex items-center px-[100px]">
      <div className="z-10 w-[780px]">
        <R i={0}>
          <div className="eyebrow">
            <span className="dot" /> Mở đầu · Thành viên
          </div>
        </R>
        <R i={1}>
          <h2 ref={titleRef} className="title !text-[110px]">
            Nhóm <span className="text-brand">7</span>
          </h2>
        </R>
        <R i={3} className="mt-6">
          <div className="gloss flex items-center gap-5 rounded-[22px] px-7 py-4 text-white ring-2 ring-white/60 dark:ring-white/20">
            <div className="flex-1">
              <div className="font-mono text-[18px] tracking-[0.14em] text-white/80 uppercase">
                Nhóm trưởng
              </div>
              <div className="font-display text-[40px] leading-tight font-semibold tracking-tight">
                {LEADER.name}
              </div>
            </div>
            <span className="font-mono text-[26px] text-white/90">{LEADER.id}</span>
          </div>
        </R>
        <ul className="mt-4 flex flex-col gap-[4px]" onMouseLeave={() => setHover(null)}>
          {MEMBERS.map((m, i) => (
            <R key={m.id} i={4 + i * 0.6} y={14}>
              <li
                onMouseEnter={() => setHover(i)}
                className={cn(
                  "flex cursor-default items-center gap-5 rounded-2xl px-6 py-[7px] transition-colors",
                  shown === i ? "panel-tint" : "hover:bg-muted/70",
                )}
              >
                <span
                  className={cn(
                    "w-11 font-mono text-[25px]",
                    shown === i ? "text-brand" : "text-muted-foreground",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 text-[32px] font-medium tracking-tight">{m.name}</span>
                <span className="font-mono text-[24px] text-muted-foreground">{m.id}</span>
              </li>
            </R>
          ))}
        </ul>
      </div>
      <motion.div
        className="absolute top-1/2 right-[40px] aspect-square h-[960px] -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.92, rotate: -8 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
      >
        <Orbit active={shown} onHover={setHover} />
      </motion.div>
    </section>
  );
}
/* ───────────────────────── 03 · Agenda ───────────────────────── */
const AGENDA = [
  { n: 1, t: "Tổng quan chuyển đổi", s: ["Khái niệm, lý do", "Mục tiêu, khó khăn"], to: 3 },
  { n: 2, t: "Chuyển đổi trực tiếp", s: ["Tắt cũ, bật mới", "Ưu, nhược, rủi ro"], to: 5 },
  { n: 3, t: "Chuyển đổi song song", s: ["Cơ chế vận hành", "Ưu, nhược điểm"], to: 7 },
  { n: 4, t: "Chuyển đổi từng giai đoạn", s: ["Quy trình 6 bước", "Ví dụ siêu thị"], to: 8 },
  { n: 5, t: "Chuyển đổi thí điểm", s: ["Chọn nơi thử nghiệm", "Phát hiện, sửa lỗi"], to: 11 },
  { n: 6, t: "Di chuyển dữ liệu", s: ["Quy trình ETL", "Vấn đề, kiểm tra"], to: 13 },
  { n: 7, t: "Rủi ro, kiểm thử, dự phòng", s: ["Kiểm thử", "Sao lưu, đào tạo"], to: 15 },
];
export function Agenda() {
  const { goTo } = useDeck();
  return (
    <section className="absolute inset-0 flex flex-col px-[100px] pt-[56px] pb-[44px]">
      <R i={0}>
        <div className="eyebrow">
          <span className="dot" /> Mục lục
        </div>
      </R>
      <R i={1}>
        <h2 className="title">Nội dung bài thuyết trình</h2>
      </R>
      <div className="mt-8 grid min-h-0 flex-1 grid-cols-12 grid-rows-2 gap-6">
        {AGENDA.map((a, k) => (
          <R key={a.n} i={2 + k} className={cn("h-full", k < 3 ? "col-span-4" : "col-span-3")}>
            <button
              onClick={() => goTo(a.to)}
              className="panel-tint group flex h-full w-full flex-col items-start justify-between rounded-[22px] p-8 text-left transition-transform duration-300 hover:-translate-y-1.5"
            >
              <div className="flex w-full items-center justify-between">
                <Num n={a.n} />
                <span className="grid size-[56px] place-items-center rounded-full bg-card/80 text-foreground ring-1 ring-border transition-colors group-hover:bg-brand group-hover:text-white [&_svg]:size-[30px]">
                  <ArrowUpRight />
                </span>
              </div>
              <div>
                <div className={cn("font-display leading-[1.1] font-semibold tracking-tight", k < 3 ? "text-[44px]" : "text-[38px]")}>
                  {a.t}
                </div>
                <ul className="mt-4 space-y-1">
                  {a.s.map((x) => (
                    <li key={x} className="flex items-center gap-3 text-[27px] text-foreground/70">
                      <span className="size-2.5 rounded-full bg-brand" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            </button>
          </R>
        ))}
      </div>
    </section>
  );
}
