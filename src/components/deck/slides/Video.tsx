"use client";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  Expand,
  FullScreen,
  Gauge,
  Laptop,
  MediaPause,
  MediaPlay,
  VolumeDown,
  VolumeUp,
  VolumeXmark,
  Workflow,
  Xmark,
} from "defeat-icons-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Frame, Hl, IconBox, R } from "../ui";
import { Label } from "../parts";

const SRC = "/videos/intro.mp4";
const POSTER = "/videos/intro-poster.jpg";

const POINTS = [
  { icon: <Laptop />, t: "Ứng dụng cũ viết lại", s: "Discord chuyển app máy tính sang Rust" },
  { icon: <Gauge />, t: "Kết quả thấy ngay", s: "Mở nhanh hơn hẳn, hai máy cùng khởi động từ trạng thái tắt" },
  { icon: <Workflow />, t: "Liên hệ bài học", s: "Chuyển đổi hệ thống cũ sang mới mang lại lợi ích thực tế" },
];

const fmt = (s: number) => {
  if (!Number.isFinite(s)) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

function CtrlBtn({
  label,
  onClick,
  children,
  className,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        "grid size-11 shrink-0 place-items-center rounded-full text-white/90 transition-colors outline-none hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-white/70 [&_svg]:size-[24px]",
        className,
      )}
    >
      {children}
    </button>
  );
}

/** Modal player: centered, dimmed + blurred surroundings, own controls (play, seek, volume). */
function VideoModal({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <DialogPrimitive.Content
          data-video-modal
          aria-describedby={undefined}
          className="fixed inset-0 z-[90] grid place-items-center p-4 outline-none"
          onPointerDownOutside={() => onOpenChange(false)}
        >
          <DialogPrimitive.Title className="sr-only">Video mở bài: chuyển đổi hệ thống thực tế</DialogPrimitive.Title>
          <Player onClose={() => onOpenChange(false)} />
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}

function Player({ onClose }: { onClose: () => void }) {
  const wrap = useRef<HTMLDivElement>(null);
  const vid = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [vol, setVol] = useState(1);
  const [muted, setMuted] = useState(false);

  const toggle = useCallback(() => {
    const v = vid.current;
    if (!v) return;
    if (v.paused) void v.play();
    else v.pause();
  }, []);
  const setVolume = useCallback((n: number) => {
    const v = vid.current;
    const x = Math.max(0, Math.min(1, n));
    setVol(x);
    setMuted(x === 0);
    if (v) {
      v.volume = x;
      v.muted = x === 0;
    }
  }, []);
  const toggleMute = useCallback(() => {
    const v = vid.current;
    if (!v) return;
    const next = !(v.muted || v.volume === 0);
    if (!next && v.volume === 0) setVolume(0.6);
    v.muted = next;
    setMuted(next);
  }, [setVolume]);
  const seek = useCallback((t: number) => {
    const v = vid.current;
    if (v) v.currentTime = Math.max(0, Math.min(v.duration || 0, t));
  }, []);
  const fullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void wrap.current?.requestFullscreen?.();
  }, []);

  useEffect(() => {
    const v = vid.current;
    if (v) void v.play().catch(() => {});
    wrap.current?.focus();
  }, []);

  const onKey = (e: React.KeyboardEvent) => {
    const v = vid.current;
    if (!v) return;
    switch (e.key) {
      case " ":
      case "k":
      case "K":
        e.preventDefault();
        toggle();
        break;
      case "ArrowRight":
        e.preventDefault();
        seek(v.currentTime + 5);
        break;
      case "ArrowLeft":
        e.preventDefault();
        seek(v.currentTime - 5);
        break;
      case "ArrowUp":
        e.preventDefault();
        setVolume(v.volume + 0.1);
        break;
      case "ArrowDown":
        e.preventDefault();
        setVolume(v.volume - 0.1);
        break;
      case "m":
      case "M":
        toggleMute();
        break;
      case "f":
      case "F":
        fullscreen();
        break;
    }
  };

  const shownVol = muted ? 0 : vol;
  const VolIcon = shownVol === 0 ? VolumeXmark : shownVol < 0.5 ? VolumeDown : VolumeUp;
  const pct = dur ? (time / dur) * 100 : 0;

  return (
    <div
      ref={wrap}
      tabIndex={-1}
      onKeyDown={onKey}
      onClick={(e) => e.stopPropagation()}
      className="group relative overflow-hidden rounded-[28px] bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,0.8)] outline-none ring-1 ring-white/20 data-[state=open]:animate-in data-[state=open]:zoom-in-95 data-[state=open]:fade-in-0"
      style={{ height: "min(88vh, 1100px)", aspectRatio: "576 / 1024", maxWidth: "94vw" }}
    >
      <video
        ref={vid}
        src={SRC}
        poster={POSTER}
        playsInline
        preload="auto"
        className="absolute inset-0 size-full cursor-pointer object-contain"
        onClick={toggle}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDur(e.currentTarget.duration)}
        onDurationChange={(e) => setDur(e.currentTarget.duration)}
      />
      {/* top bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-end bg-gradient-to-b from-black/60 to-transparent p-3">
        <CtrlBtn label="Đóng (Esc)" onClick={onClose} className="pointer-events-auto bg-black/40 hover:bg-white/25">
          <Xmark />
        </CtrlBtn>
      </div>
      {/* centre play indicator while paused */}
      {!playing && (
        <button
          type="button"
          aria-label="Phát video"
          onClick={toggle}
          className="gloss absolute top-1/2 left-1/2 grid size-[84px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white ring-4 ring-white/40 transition-transform hover:scale-110 [&_svg]:size-[40px]"
        >
          <MediaPlay />
        </button>
      )}
      {/* bottom controls */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/55 to-transparent px-4 pt-12 pb-3">
        <div className="flex items-center gap-3 text-xs tabular-nums text-white/85">
          <span className="w-10 text-right">{fmt(time)}</span>
          <input
            type="range"
            aria-label="Tua video"
            className="vrange flex-1"
            min={0}
            max={dur || 0}
            step={0.1}
            value={time}
            style={{ "--p": `${pct}%` } as React.CSSProperties}
            onChange={(e) => seek(Number(e.target.value))}
          />
          <span className="w-10">{fmt(dur)}</span>
        </div>
        <div className="mt-1 flex items-center gap-1">
          <CtrlBtn label={playing ? "Tạm dừng (Space)" : "Phát (Space)"} onClick={toggle}>
            {playing ? <MediaPause /> : <MediaPlay />}
          </CtrlBtn>
          <CtrlBtn label={shownVol === 0 ? "Bật tiếng (M)" : "Tắt tiếng (M)"} onClick={toggleMute}>
            <VolIcon />
          </CtrlBtn>
          <input
            type="range"
            aria-label="Âm lượng"
            className="vrange w-[110px]"
            min={0}
            max={1}
            step={0.02}
            value={shownVol}
            style={{ "--p": `${shownVol * 100}%` } as React.CSSProperties}
            onChange={(e) => setVolume(Number(e.target.value))}
          />
          <span className="ml-2 w-10 text-xs tabular-nums text-white/80">{Math.round(shownVol * 100)}%</span>
          <span className="flex-1" />
          <CtrlBtn label="Toàn màn hình (F)" onClick={fullscreen}>
            <FullScreen />
          </CtrlBtn>
        </div>
      </div>
    </div>
  );
}

/* ── 04 · Video mở bài (giữa Mục lục và nội dung bài học) ── */
export function VideoIntro() {
  const [open, setOpen] = useState(false);
  return (
    <Frame
      section="Video · Mở bài"
      title={
        <>
          Một ví dụ <Hl>chuyển đổi</Hl> thực tế
        </>
      }
    >
      <div className="grid h-full grid-cols-[560px_1fr] grid-rows-[minmax(0,1fr)] gap-14">
        <R i={2} className="h-full min-h-0">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Phóng to và phát video"
            className="panel-tint group relative flex h-full max-h-full min-h-0 w-full items-center justify-center overflow-hidden rounded-[22px] p-4 outline-none focus-visible:ring-4 focus-visible:ring-brand/50"
          >
            <span className="relative block h-full overflow-hidden rounded-[16px] bg-black" style={{ aspectRatio: "576 / 1024", maxWidth: "100%" }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={POSTER} alt="Khung hình mở đầu của video" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
              <span className="absolute top-4 right-4 grid size-[52px] place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm [&_svg]:size-[28px]">
                <Expand />
              </span>
              <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <span className="absolute inset-0 rounded-full bg-brand/60" style={{ animation: "pulse-ring 2s ease-out infinite" }} />
                <span className="gloss relative grid size-[120px] place-items-center rounded-full text-white ring-4 ring-white/60 transition-transform duration-300 group-hover:scale-110 [&_svg]:size-[56px]">
                  <MediaPlay />
                </span>
              </span>
              <span className="chip absolute bottom-5 whitespace-nowrap left-1/2 -translate-x-1/2 !bg-black/55 !text-white !shadow-none backdrop-blur-sm">
                Bấm để phóng to · 0:58
              </span>
            </span>
          </button>
        </R>
        <div className="flex min-h-0 flex-col justify-center gap-6">
          <R i={3}>
            <Label>Xem video trước khi vào nội dung</Label>
          </R>
          {POINTS.map((p, k) => (
            <R key={p.t} i={4 + k}>
              <div className="panel flex items-center gap-6 px-8 py-7">
                <IconBox>{p.icon}</IconBox>
                <div className="min-w-0">
                  <div className="h-card">{p.t}</div>
                  <p className="p-small mt-1">{p.s}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </div>
      <VideoModal open={open} onOpenChange={setOpen} />
    </Frame>
  );
}
