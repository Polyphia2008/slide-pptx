"use client";
import { motion } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Ctx = { index: number; goTo: (i: number) => void };
export const DeckCtx = createContext<Ctx>({ index: 0, goTo: () => {} });
export const useDeck = () => useContext(DeckCtx);
export const EASE = [0.22, 1, 0.36, 1] as const;

/** Staggered reveal used by every slide. `i` is the order in the sequence. */
export function R({
  i = 0,
  className,
  children,
  y = 24,
  x = 0,
}: {
  i?: number;
  className?: string;
  children: ReactNode;
  y?: number;
  x?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.65, delay: 0.25 + i * 0.07, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function Hl({ children }: { children: ReactNode }) {
  return <span className="text-brand">{children}</span>;
}

/** Standard slide scaffold: eyebrow + title + body, authored on a 1920x1080 stage. */
export function Frame({
  section,
  title,
  children,
  className,
}: {
  section: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className="absolute inset-0 flex flex-col px-[100px] pt-[56px] pb-[44px]">
      <R i={0}>
        <div className="eyebrow">
          <span className="dot" /> {section}
        </div>
      </R>
      <R i={1}>
        <h2 className="title">{title}</h2>
      </R>
      <div className={cn("mt-7 min-h-0 flex-1", className)}>{children}</div>
    </section>
  );
}

export function Island({
  className,
  children,
  tint,
}: {
  className?: string;
  children: ReactNode;
  tint?: boolean;
}) {
  return <div className={cn(tint ? "panel-tint rounded-[22px]" : "panel", className)}>{children}</div>;
}

/** Glossy red numbered badge (defeat.vn). */
export function Num({
  n,
  className,
}: {
  n: number | string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "gloss grid size-[58px] shrink-0 place-items-center rounded-full font-display text-[28px] font-semibold text-white ring-2 ring-white/70 dark:ring-white/20",
        className,
      )}
    >
      {n}
    </span>
  );
}

export function IconBox({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "panel-tint inline-flex size-[80px] shrink-0 items-center justify-center rounded-[22px] text-brand-deep [&_svg]:size-[42px] dark:text-[#ff8c91]",
        className,
      )}
    >
      {children}
    </span>
  );
}
