"use client";
import type { ReactNode } from "react";
import { Check, Xmark } from "defeat-icons-react";
import { cn } from "@/lib/utils";
import { IconBox, R } from "./ui";

export function Row({
  icon,
  title,
  children,
  className,
  i = 0,
}: {
  icon: ReactNode;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
  i?: number;
}) {
  return (
    <R i={i} className={className}>
      <div className="panel flex h-full items-center gap-6 px-7 py-5">
        <IconBox>{icon}</IconBox>
        <div className="min-w-0">
          <div className="h-card">{title}</div>
          {children && <p className="p-small mt-1">{children}</p>}
        </div>
      </div>
    </R>
  );
}

export function Label({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("label", className)}>{children}</div>;
}

export function Bullet({
  children,
  kind = "pro",
}: {
  children: ReactNode;
  kind?: "pro" | "con";
}) {
  return (
    <li className="flex items-center gap-5">
      <span
        className={cn(
          "grid size-[46px] shrink-0 place-items-center rounded-full [&_svg]:size-[26px]",
          kind === "pro"
            ? "gloss text-white ring-2 ring-white/70 dark:ring-white/20"
            : "bg-foreground text-background",
        )}
      >
        {kind === "pro" ? <Check /> : <Xmark />}
      </span>
      <span className="p-body !leading-[1.25]">{children}</span>
    </li>
  );
}

export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>;
}

/** Simple two-column table drawn with divs so it scales with the stage. */
export function Table({
  head,
  rows,
  cols = "380px 1fr",
  i = 0,
  className,
  fill,
}: {
  fill?: boolean;
  head: [string, string];
  rows: [ReactNode, ReactNode][];
  cols?: string;
  i?: number;
  className?: string;
}) {
  return (
    <R i={i} className={className}>
      <div className={cn("panel overflow-hidden", fill && "flex h-full flex-col")}>
        <div
          className="grid bg-foreground px-8 py-5 text-background"
          style={{ gridTemplateColumns: cols }}
        >
          <span className="label !text-background/70">{head[0]}</span>
          <span className="label !text-background/70">{head[1]}</span>
        </div>
        {rows.map(([a, b], k) => (
          <div
            key={k}
            className={cn(
              "grid items-center gap-x-8 border-t px-8 py-5",
              fill && "flex-1",
            )}
            style={{ gridTemplateColumns: cols }}
          >
            <span className="text-[30px] leading-snug font-semibold">{a}</span>
            <span className="p-small">{b}</span>
          </div>
        ))}
      </div>
    </R>
  );
}

export function Img({
  src,
  alt,
  w,
  h,
  className,
  white,
  fit,
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  className?: string;
  white?: boolean;
  fit?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[22px] ring-1 ring-border",
        white && "bg-white p-3",
        fit && "flex items-center justify-center",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={w}
        height={h}
        className={cn(
          "block rounded-[14px]",
          fit ? "max-h-full w-auto max-w-full object-contain" : "h-auto w-full",
        )}
      />
    </div>
  );
}
