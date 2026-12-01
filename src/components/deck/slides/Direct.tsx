"use client";
import { motion } from "motion/react";
import { AlertWarning, Bug, Coins, Split } from "defeat-icons-react";
import { EASE, Frame, Hl, IconBox, Num, R } from "../ui";
import { Bullet, Label } from "../parts";

const STEPS = [
  { t: "Chuẩn bị", d: "Kiểm thử, đào tạo, chọn giờ vắng" },
  { t: "Sao lưu, tắt cũ", d: "Sao lưu rồi ngắt hệ thống cũ" },
  { t: "Chuyển dữ liệu", d: "Xuất, chuẩn hóa, nạp sang mới" },
  { t: "Mở chính thức", d: "Kiểm tra nhanh, mở cho mọi người" },
];

function Cutover() {
  return (
    <svg viewBox="0 0 700 140" className="w-full" role="img" aria-label="Hệ thống cũ dừng, hệ thống mới chạy tại thời điểm chuyển đổi">
      <rect x="0" y="20" width="320" height="64" rx="20" className="fill-card stroke-foreground/30" strokeWidth="2" />
      <text x="160" y="61" textAnchor="middle" className="fill-foreground font-mono text-[26px] font-medium">
        Hệ thống cũ
      </text>
      <line x1="350" y1="4" x2="350" y2="104" className="flow-dash stroke-brand" strokeWidth="4" strokeLinecap="round" />
      <text x="350" y="130" textAnchor="middle" className="fill-brand font-mono text-[22px] font-medium">
        thời điểm chuyển
      </text>
      <rect x="380" y="20" width="320" height="64" rx="20" className="fill-card stroke-brand/40" strokeWidth="2" />
      <motion.rect
        x="380"
        y="20"
        width="320"
        height="64"
        rx="20"
        className="fill-brand"
        style={{ transformBox: "fill-box", transformOrigin: "left center" }}
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 1.1, ease: EASE }}
      />
      <motion.text
        x="540"
        y="61"
        textAnchor="middle"
        className="fill-white font-mono text-[26px] font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.5 }}
      >
        Hệ thống mới
      </motion.text>
    </svg>
  );
}

/* ── 06 · Khái niệm + quy trình ── */
export function DirectProcess() {
  return (
    <Frame
      section="02 · Chuyển đổi trực tiếp (Direct)"
      title={
        <>
          Tắt cũ, bật mới <Hl>cùng một thời điểm</Hl>
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <R i={2}>
          <div className="panel-tint grid grid-cols-[1fr_700px] items-center gap-10 rounded-[22px] px-10 py-7">
            <p className="p-body !text-[34px]">
              Ngắt hẳn hệ thống cũ, hệ thống mới chạy chính thức{" "}
              <strong className="text-foreground">tại thời điểm đã chọn</strong>.
            </p>
            <Cutover />
          </div>
        </R>
        <R i={3}>
          <Label>Quy trình 4 bước</Label>
        </R>
        <div className="grid min-h-0 flex-1 grid-cols-2 grid-rows-2 gap-5">
          {STEPS.map((s, k) => (
            <R key={s.t} i={4 + k} className="h-full">
              <div className="panel flex h-full items-center gap-6 px-8">
                <Num n={k + 1} />
                <div>
                  <div className="h-card !text-[38px]">{s.t}</div>
                  <p className="p-small !text-[30px]">{s.d}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </div>
    </Frame>
  );
}

const SUIT = [
  { i: <Bug />, t: "Hệ thống cũ hỏng nặng" },
  { i: <Split />, t: "Cũ và mới quá khác biệt" },
  { i: <Coins />, t: "Quy mô nhỏ, ít kinh phí" },
];

/* ── 07 · Ưu, nhược, rủi ro, phù hợp ── */
export function DirectProsCons() {
  return (
    <Frame
      section="02 · Chuyển đổi trực tiếp · Ưu, nhược, rủi ro"
      title={
        <>
          Nhanh và rẻ, nhưng <Hl>rủi ro cao nhất</Hl>
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <div className="grid flex-1 grid-cols-2 gap-6">
          <R i={2} className="h-full">
            <div className="panel-tint flex h-full flex-col rounded-[22px] p-8">
              <Label>Ưu điểm</Label>
              <ul className="mt-4 flex flex-1 flex-col justify-around">
                <Bullet>Tiết kiệm chi phí, không chạy hai hệ thống</Bullet>
                <Bullet>Chuyển đổi nhanh gọn</Bullet>
                <Bullet>Không cần đối chiếu dữ liệu</Bullet>
                <Bullet>Người dùng làm quen nhanh</Bullet>
              </ul>
            </div>
          </R>
          <R i={3} className="h-full">
            <div className="panel flex h-full flex-col p-8">
              <Label>Nhược điểm</Label>
              <ul className="mt-4 flex flex-1 flex-col justify-around">
                <Bullet kind="con">Khó quay lại hệ thống cũ khi lỗi nặng</Bullet>
                <Bullet kind="con">Áp lực lớn cho bộ phận kỹ thuật</Bullet>
                <Bullet kind="con">Người dùng lúng túng những ngày đầu</Bullet>
              </ul>
            </div>
          </R>
        </div>
        <div>
          <R i={4}>
            <Label className="mb-3">Mức rủi ro · Phù hợp khi</Label>
          </R>
          <div className="grid grid-cols-[360px_1fr_1fr_1fr] gap-5">
            <R i={5}>
              <div className="gloss flex h-full items-center gap-4 rounded-[22px] px-6 py-5 text-white ring-2 ring-white/60 dark:ring-white/20">
                <AlertWarning className="size-[44px] shrink-0" />
                <div>
                  <div className="font-mono text-[18px] tracking-[0.12em] text-white/80 uppercase">Rủi ro</div>
                  <div className="font-display text-[34px] leading-tight font-semibold">Cao nhất</div>
                </div>
              </div>
            </R>
            {SUIT.map((s, k) => (
              <R key={s.t} i={6 + k}>
                <div className="panel-tint flex h-full items-center gap-4 rounded-[22px] px-5 py-5">
                  <IconBox className="!size-[64px] [&_svg]:!size-[34px]">{s.i}</IconBox>
                  <span className="h-card !text-[28px] !leading-[1.15]">{s.t}</span>
                </div>
              </R>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}
