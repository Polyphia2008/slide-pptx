"use client";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "motion/react";
import {
  ChevronLeft,
  ChevronMinimizeDiagonal,
  ChevronRight,
  FullScreen,
  Grid,
  Moon,
  Sun,
  Xmark,
} from "defeat-icons-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { SLIDES } from "./slides";
import { DeckCtx, EASE } from "./ui";
import Ambient from "./Ambient";
import PaperPlane, { EXIT_MS } from "./PaperPlane";
const Backdrop = dynamic(() => import("./Backdrop"), { ssr: false });
const SWEEP_MASK =
  "linear-gradient(#000 40%, #0000 60%) 0 100% / 100% 300% no-repeat";
const SWEEP = {
  enter: (d: number) => ({
    opacity: 0,
    filter: "blur(10px)",
    y: 34 * d,
    maskPosition: "0% 100%",
    WebkitMaskPosition: "0% 100%",
  }),
  center: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    maskPosition: "0% 0%",
    WebkitMaskPosition: "0% 0%",
    transition: { duration: 0.6, ease: EASE },
  },
  /* old slide shrinks into a sheet of paper (it becomes the paper plane, see PaperPlane.tsx) */
  exit: (d: number) => ({
    scale: 0.16,
    rotate: -7 * d,
    opacity: [1, 1, 0],
    filter: "blur(0px)",
    transition: {
      duration: EXIT_MS / 1000,
      ease: [0.6, 0, 0.8, 0.4] as const,
      opacity: { duration: EXIT_MS / 1000, times: [0, 0.9, 1] },
    },
  }),
};
const W = 1920;
const H = 1080;
const BAR = 76;
export default function Deck() {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const [scale, setScale] = useState(0);
  const [dark, setDark] = useState(false);
  const [full, setFull] = useState(false);
  const [overview, setOverview] = useState(false);
  const ready = useRef(false);
  const total = SLIDES.length;
  const goTo = useCallback(
    (n: number) => {
      setIndex((cur) => {
        const next = Math.max(0, Math.min(total - 1, n));
        if (next !== cur) setDir(next > cur ? 1 : -1);
        return next;
      });
    },
    [total],
  );
  useEffect(() => {
    const m = window.location.hash.match(/#\/(\d+)/);
    if (m) setIndex(Math.max(0, Math.min(total - 1, Number(m[1]) - 1)));
    setDark(document.documentElement.classList.contains("dark"));
    ready.current = true;
  }, [total]);
  useEffect(() => {
    if (!ready.current) return;
    history.replaceState(null, "", `#/${index + 1}`);
  }, [index]);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    try {
      localStorage.setItem("deck-theme", dark ? "dark" : "light");
    } catch {}
  }, [dark]);
  useEffect(() => {
    const fit = () =>
      setScale(Math.min(window.innerWidth / W, (window.innerHeight - BAR) / H));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  useEffect(() => {
    const onFs = () => setFull(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);
  const toggleFull = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen?.();
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      /* video modal owns the keyboard while open */
      if (document.querySelector("[data-video-modal]")) return;
      switch (e.key) {
        case "ArrowRight":
        case "ArrowDown":
        case "PageDown":
        case " ":
        case "Enter":
          if (overview) return;
          e.preventDefault();
          goTo(index + 1);
          break;
        case "ArrowLeft":
        case "ArrowUp":
        case "PageUp":
        case "Backspace":
          if (overview) return;
          e.preventDefault();
          goTo(index - 1);
          break;
        case "Home":
          goTo(0);
          break;
        case "End":
          goTo(total - 1);
          break;
        case "f":
        case "F":
          toggleFull();
          break;
        case "o":
        case "O":
          setOverview((v) => !v);
          break;
        case "t":
        case "T":
          setDark((v) => !v);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, total, goTo, overview, toggleFull]);
  const Slide = SLIDES[index].Component;
  return (
    <TooltipProvider delayDuration={150}>
      <DeckCtx.Provider value={{ index, goTo }}>
        <main className="fixed inset-0 overflow-hidden bg-background">
          <Ambient dark={dark} />
          <Backdrop index={index} total={total} dark={dark} />
          {/* soft veil keeps text readable above the 3D layer */}{" "}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                index === 0
                  ? "radial-gradient(ellipse at 30% 50%, color-mix(in oklab, var(--background) 70%, transparent) 0%, color-mix(in oklab, var(--background) 8%, transparent) 75%)"
                  : "radial-gradient(ellipse at 50% 40%, color-mix(in oklab, var(--background) 52%, transparent) 0%, color-mix(in oklab, var(--background) 30%, transparent) 100%)",
            }}
          />
          <div
            className="absolute inset-x-0 top-0 flex items-center justify-center"
            style={{ bottom: BAR }}
          >
            <div
              id="stage"
              className="relative shrink-0 overflow-hidden"
              style={{
                width: W,
                height: H,
                transform: `scale(${scale})`,
                opacity: scale ? 1 : 0,
                flex: "none",
              }}
            >
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <motion.div
                  key={index}
                  custom={dir}
                  className="absolute inset-0"
                  variants={SWEEP}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  style={{
                    WebkitMask: SWEEP_MASK,
                    mask: SWEEP_MASK,
                  }}
                >
                  <Slide />
                </motion.div>
              </AnimatePresence>
              <PaperPlane index={index} dir={dir} />
              <AnimatePresence initial={false}>
                <motion.div
                  key={`band-${index}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20"
                  initial={{ opacity: 1 }}
                  animate={{ opacity: 0 }}
                  transition={{ duration: 0.01, delay: 0.9 }}
                >
                  <motion.span
                    className="absolute inset-x-0 block h-[220px]"
                    style={{
                      background:
                        "linear-gradient(180deg, transparent, color-mix(in oklab, var(--brand) 22%, transparent) 50%, transparent)",
                    }}
                    initial={{ y: dir > 0 ? 1180 : -300 }}
                    animate={{ y: dir > 0 ? -300 : 1180 }}
                    transition={{ duration: 0.75, ease: EASE, delay: 0.1 }}
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          {/* controls */}{" "}
          <nav
            aria-label="Điều khiển slide"
            className="absolute inset-x-0 bottom-0 flex items-center gap-5 px-6"
            style={{ height: BAR }}
          >
            <div className="flex w-[260px] items-baseline gap-2 font-mono text-[13px] tracking-wider whitespace-nowrap text-muted-foreground">
              <span className="text-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>/ {String(total).padStart(2, "0")}</span>
              <span className="hidden truncate text-[12px] uppercase xl:inline">
                {SLIDES[index].title}
              </span>
            </div>
            <Progress
              value={((index + 1) / total) * 100}
              className="flex-1"
              aria-label="Tiến độ"
            />
            <div className="flex w-[260px] items-center justify-end gap-1">
              <Tip label="Slide trước (←)">
                <Button
                  aria-label="Slide trước"
                  onClick={() => goTo(index - 1)}
                  disabled={index === 0}
                >
                  <ChevronLeft />
                </Button>
              </Tip>
              <Tip label="Slide sau (→)">
                <Button
                  variant="default"
                  aria-label="Slide sau"
                  onClick={() => goTo(index + 1)}
                  disabled={index === total - 1}
                >
                  <ChevronRight />
                </Button>
              </Tip>
              <Tip label="Tổng quan (O)">
                <Button
                  aria-label="Tổng quan"
                  onClick={() => setOverview(true)}
                >
                  <Grid />
                </Button>
              </Tip>
              <Tip label="Sáng / tối (T)">
                <Button
                  aria-label="Đổi giao diện"
                  onClick={() => setDark((v) => !v)}
                >
                  {dark ? <Sun /> : <Moon />}{" "}
                </Button>
              </Tip>
              <Tip label="Toàn màn hình (F)">
                <Button aria-label="Toàn màn hình" onClick={toggleFull}>
                  {full ? <ChevronMinimizeDiagonal /> : <FullScreen />}{" "}
                </Button>
              </Tip>
            </div>
          </nav>
          <Dialog open={overview} onOpenChange={setOverview}>
            <DialogContent>
              <div className="mb-6 flex items-start justify-between">
                <div>
                  <DialogTitle className="font-display text-3xl font-semibold tracking-tight">
                    Tất cả slide
                  </DialogTitle>
                  <DialogDescription className="mt-1 text-sm text-muted-foreground">
                    Chọn một slide để chuyển tới.{" "}
                  </DialogDescription>
                </div>
                <DialogClose asChild>
                  <Button aria-label="Đóng">
                    <Xmark />
                  </Button>
                </DialogClose>
              </div>
              <div className="grid min-h-0 flex-1 grid-cols-2 gap-3 overflow-y-auto pr-1 md:grid-cols-3 lg:grid-cols-4">
                {SLIDES.map((s, i) => (
                  <button
                    key={s.title}
                    onClick={() => {
                      goTo(i);
                      setOverview(false);
                    }}
                    className={
                      "group flex flex-col items-start gap-3 rounded-2xl p-5 text-left ring-1 transition-colors " +
                      (i === index
                        ? "bg-tint ring-tint-edge"
                        : "bg-muted/60 ring-border hover:bg-muted")
                    }
                  >
                    <span className="font-mono text-xs tracking-widest text-muted-foreground">
                      {String(i + 1).padStart(2, "0")} · {s.group}{" "}
                    </span>
                    <span className="font-display text-lg leading-snug font-medium">
                      {s.title}
                    </span>
                  </button>
                ))}{" "}
              </div>
            </DialogContent>
          </Dialog>
        </main>
      </DeckCtx.Provider>
    </TooltipProvider>
  );
}
function Tip({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipContent side="top">{label}</TooltipContent>
    </Tooltip>
  );
}
