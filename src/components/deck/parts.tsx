"use client";
import type { ReactNode } from "react";
import { Check, X } from "lucide-react";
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
      <div className="island flex h-full items-center gap-5 p-6">
        <IconBox>{icon}</IconBox>
        <div className="min-w-0">
          <div className="h-card !text-[27px]">{title}</div>
          {children && (
            <p className="p-small mt-1.5 !text-[21.5px]">{children}</p>
          )}{" "}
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
    <li className="flex gap-4">
      <span
        className={cn(
          "mt-[3px] inline-flex size-[30px] shrink-0 items-center justify-center rounded-full",
          kind === "pro"
            ? "bg-foreground text-background"
            : "bg-tint text-brand-deep ring-1 ring-tint-edge dark:text-[#ff8c91]",
        )}
      >
        {kind === "pro" ? (
          <Check className="size-[17px]" strokeWidth={2.6} />
        ) : (
          <X className="size-[17px]" strokeWidth={2.6} />
        )}{" "}
      </span>
      <span className="p-body !text-[23px] !leading-[1.4]">{children}</span>
    </li>
  );
}
export function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-foreground">{children}</strong>;
}
/** Simple two-column table drawn with divs so it scales with the stage. */ export function Table({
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
      <div
        className={cn("island overflow-hidden", fill && "flex h-full flex-col")}
      >
        <div
          className="grid bg-foreground px-7 py-4 text-background"
          style={{ gridTemplateColumns: cols }}
        >
          <span className="label !text-background/70">{head[0]}</span>
          <span className="label !text-background/70">{head[1]}</span>
        </div>
        {rows.map(([a, b], k) => (
          <div
            key={k}
            className={cn(
              "grid items-center gap-x-6 border-t px-7 py-[18px]",
              fill && "flex-1",
            )}
            style={{ gridTemplateColumns: cols }}
          >
            <span className="text-[22px] leading-snug font-semibold">{a}</span>
            <span className="p-small !text-[20.5px]">{b}</span>
          </div>
        ))}{" "}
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
}: {
  src: string;
  alt: string;
  w: number;
  h: number;
  className?: string;
  white?: boolean;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-[22px] ring-1 ring-border",
        white && "bg-white p-3",
        className,
      )}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}{" "}
      <img
        src={src}
        alt={alt}
        width={w}
        height={h}
        className="block h-auto w-full rounded-[14px]"
      />
    </div>
  );
}
