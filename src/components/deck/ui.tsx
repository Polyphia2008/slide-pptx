"use client";
import { motion } from "motion/react";
import { createContext, useContext, type ReactNode } from "react";
import { cn } from "@/lib/utils";
type Ctx = { index: number; goTo: (i: number) => void };
export const DeckCtx = createContext<Ctx>({ index: 0, goTo: () => {} });
export const useDeck = () => useContext(DeckCtx);
export const EASE = [0.22, 1, 0.36, 1] as const;
/** Staggered reveal used by every slide. `i` is the order in the sequence. */ export function R({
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
      transition={{ duration: 0.65, delay: 0.1 + i * 0.07, ease: EASE }}
    >
      {children}{" "}
    </motion.div>
  );
}
export function Hl({ children }: { children: ReactNode }) {
  return <span className="text-brand">{children}</span>;
}
/** Standard slide scaffold: eyebrow + title + body, authored on a 1920x1080 stage. */ export function Frame({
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
    <section className="absolute inset-0 flex flex-col px-[110px] pt-[72px] pb-[56px]">
      <R i={0}>
        <div className="eyebrow">
          <span className="dot" /> {section}{" "}
        </div>
      </R>
      <R i={1}>
        <h2 className="title">{title}</h2>
      </R>
      <div className={cn("mt-8 min-h-0 flex-1", className)}>{children}</div>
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
  return (
    <div className={cn("island", tint && "island-tint", className)}>
      {children}
    </div>
  );
}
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
        "inline-flex size-[46px] shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-[19px] font-medium text-background",
        className,
      )}
    >
      {n}{" "}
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
        "inline-flex size-[52px] shrink-0 items-center justify-center rounded-2xl bg-tint text-brand-deep ring-1 ring-tint-edge [&_svg]:size-[26px] dark:text-[#ff8c91]",
        className,
      )}
    >
      {children}{" "}
    </span>
  );
}
