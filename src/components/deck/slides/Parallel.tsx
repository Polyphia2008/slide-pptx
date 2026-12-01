"use client";
import { motion } from "motion/react";
import { EASE, Frame, Hl, R } from "../ui";
import { Bullet, Label } from "../parts";
function Diagram() {
  const grow = (delay: number) => ({
    initial: { scaleX: 0 },
    animate: { scaleX: 1 },
    transition: { duration: 1, delay, ease: EASE },
    style: {
      transformBox: "fill-box" as const,
      transformOrigin: "left center",
    },
  });
  const fade = (delay: number) => ({
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    transition: { duration: 0.6, delay },
  });
  return (
    <svg
      viewBox="0 0 940 330"
      className="size-full"
      role="img"
      aria-label="Sơ đồ chạy song song hai hệ thống"
    >
      {/* time axis */}
      <line
        x1="30"
        y1="296"
        x2="910"
        y2="296"
        className="stroke-foreground/25"
        strokeWidth="2"
      />
      <path
        d="M902 289 L912 296 L902 303"
        className="fill-none stroke-foreground/40"
        strokeWidth="2"
      />
      <text
        x="910"
        y="322"
        textAnchor="end"
        className="fill-muted-foreground font-mono text-[20px] tracking-[0.12em] uppercase"
      >
        Thời gian
      </text>
      {/* parallel zone */}
      <motion.rect
        x="300"
        y="46"
        width="430"
        height="232"
        rx="22"
        className="fill-brand/[0.07] stroke-brand"
        strokeWidth="2"
        strokeDasharray="7 8"
        {...fade(1.1)}
      />
      <motion.text
        x="515"
        y="34"
        textAnchor="middle"
        className="fill-brand font-mono text-[21px] font-medium tracking-[0.12em] uppercase"
        {...fade(1.3)}
      >
        Vận hành song song
      </motion.text>
      {/* old system */}
      <motion.rect
        x="30"
        y="86"
        width="700"
        height="52"
        rx="26"
        className="fill-foreground/80"
        {...grow(0.3)}
      />
      <motion.text
        x="62"
        y="119"
        className="fill-background font-display text-[30px] font-medium"
        {...fade(0.9)}
      >
        Hệ thống cũ
      </motion.text>
      {/* new system */}
      <motion.rect
        x="300"
        y="184"
        width="610"
        height="52"
        rx="26"
        className="fill-brand"
        {...grow(0.7)}
      />
      <motion.text
        x="332"
        y="217"
        className="fill-white font-display text-[30px] font-medium"
        {...fade(1.2)}
      >
        Hệ thống mới
      </motion.text>
      {/* data flowing into both */}
      {[360, 440, 520, 600, 680].map((x, i) => (
        <motion.g key={x} {...fade(1.5 + i * 0.1)}>
          <line
            x1={x}
            y1="146"
            x2={x}
            y2="176"
            className="flow-dash stroke-brand"
            strokeWidth="3"
            strokeLinecap="round"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        </motion.g>
      ))}
      <motion.g {...fade(1.8)}>
        <rect
          x="402"
          y="148"
          width="226"
          height="28"
          rx="14"
          className="fill-card stroke-brand"
          strokeWidth="1.5"
          opacity="0"
        />
      </motion.g>
      {/* compare badge */}
      <motion.g {...fade(1.9)}>
        <rect
          x="390"
          y="140"
          width="250"
          height="44"
          rx="19"
          className="fill-card stroke-brand"
          strokeWidth="2"
        />
        <text
          x="515"
          y="170"
          textAnchor="middle"
          className="fill-foreground font-sans text-[24px] font-semibold"
        >
          Đối chiếu kết quả
        </text>
      </motion.g>
      {/* switch-off marker */}
      <motion.g {...fade(2.2)}>
        <line
          x1="730"
          y1="62"
          x2="730"
          y2="296"
          className="stroke-foreground/50"
          strokeWidth="2"
          strokeDasharray="3 6"
        />
        <circle cx="730" cy="296" r="9" className="fill-foreground" />
        <rect x="590" y="248" width="0" height="0" />
        <text
          x="730"
          y="268"
          textAnchor="middle"
          className="fill-foreground font-sans text-[23px] font-semibold"
        >
          Tắt hệ thống cũ
        </text>
      </motion.g>
      <motion.g {...fade(1.4)}>
        <circle cx="300" cy="296" r="9" className="fill-brand" />
        <text
          x="300"
          y="268"
          textAnchor="middle"
          className="fill-foreground font-sans text-[23px] font-semibold"
        >
          Đưa hệ thống mới vào
        </text>
      </motion.g>
    </svg>
  );
}
export function Parallel() {
  return (
    <Frame
      section="03 · Chuyển đổi song song (Parallel)"
      title={
        <>
          Chạy <Hl>song song</Hl>, đối chiếu rồi tắt hệ thống cũ
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <R i={2}>
          <div className="panel h-[400px] px-8 py-4">
            <Diagram />
          </div>
        </R>
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-6">
          <R i={4} className="h-full">
            <div className="panel-tint flex h-full flex-col rounded-[22px] p-8">
              <Label>Ưu điểm</Label>
              <ul className="mt-4 flex flex-1 flex-col justify-around">
                <Bullet>An toàn, không gián đoạn</Bullet>
                <Bullet>Phát hiện lỗi nhờ đối chiếu</Bullet>
                <Bullet>Người dùng có thời gian làm quen</Bullet>
              </ul>
            </div>
          </R>
          <R i={5} className="h-full">
            <div className="panel flex h-full flex-col p-8">
              <Label>Nhược điểm</Label>
              <ul className="mt-4 flex flex-1 flex-col justify-around">
                <Bullet kind="con">Chi phí cao (chạy hai hệ thống)</Bullet>
                <Bullet kind="con">Nhập liệu và đối soát hai lần</Bullet>
                <Bullet kind="con">Kéo dài thời gian hoàn tất</Bullet>
              </ul>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
