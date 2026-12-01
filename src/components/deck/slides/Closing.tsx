"use client";
import { motion } from "motion/react";
import { EASE, R } from "../ui";
import { GemCard, GemHero } from "../Ornaments";
import HeartRating from "../Hearts";

const INFO = [
  "THUYẾT TRÌNH NHÓM 7",
  "NỘP BÀI TIỂU LUẬN",
  "MÔN: NHẬP MÔN TIN HỌC",
  "GIẢNG VIÊN: TS. LÊ NHẬT DUY",
];

/* ── 16 · Cảm ơn ── */
export function Closing() {
  return (
    <section className="absolute inset-0 flex items-center px-[100px]">
      <div className="z-10 flex-1">
        <R i={0}>
          <div className="eyebrow">
            <span className="dot" /> Kết thúc bài tiểu luận
          </div>
        </R>
        <h1 className="font-display mt-6 text-[128px] leading-[1.02] font-semibold tracking-[-0.045em]">
          {["CẢM ƠN CÁC BẠN", "ĐÃ CHÚ Ý", "LẮNG NGHE"].map((l, k) => (
            <span key={l} className="-my-[0.1em] block overflow-hidden py-[0.1em]">
              <motion.span
                className={"block " + (k === 2 ? "text-brand" : "")}
                initial={{ y: "115%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.3 + k * 0.14, ease: EASE }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>
        <R i={6} className="mt-12">
          <GemCard className="h-[300px] w-[1040px]" bodyClassName="px-10 pt-6 pb-8" tag="Nhóm 7" scale={1.9}>
            <ul className="space-y-1.5 font-display text-[38px] leading-tight font-semibold tracking-wide">
              {INFO.map((t) => (
                <li key={t} className="flex items-center gap-4">
                  <span className="size-3 rotate-45 bg-amber-300" />
                  {t}
                </li>
              ))}
            </ul>
          </GemCard>
        </R>
      </div>
      <motion.div
        className="absolute top-[70px] right-[150px] size-[470px]"
        initial={{ opacity: 0, scale: 0.8, rotate: -12 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
      >
        <GemHero className="size-full" />
      </motion.div>
      <R i={8} className="absolute right-[100px] bottom-[96px] z-20 w-[680px]">
        <HeartRating />
      </R>
    </section>
  );
}
