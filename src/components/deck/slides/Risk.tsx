"use client";
import { motion } from "motion/react";
import { Fragment } from "react";
import {
  Bug,
  Clock,
  Database,
  Gauge,
  GraduationCap,
  Link,
  Server,
  Users,
  UserXmark,
  Undo,
} from "defeat-icons-react";
import { EASE, Frame, Hl, IconBox, R } from "../ui";
import { Img, Label } from "../parts";
import { GemCard } from "../Ornaments";

const RISKS = [
  { i: <Database />, t: "Mất, sai dữ liệu" },
  { i: <Bug />, t: "Lỗi phần mềm" },
  { i: <Gauge />, t: "Không đạt kỳ vọng" },
  { i: <Clock />, t: "Gián đoạn hoạt động" },
  { i: <UserXmark />, t: "Chưa quen hệ thống mới" },
];
const TESTS = [
  { i: <Database />, t: "Data Migration", d: "Dữ liệu chính xác" },
  { i: <Link />, t: "Functional & Integration", d: "Tính năng, kết nối" },
  { i: <Gauge />, t: "Performance & Load", d: "Tốc độ, chịu tải" },
  { i: <Users />, t: "UAT", d: "Nghiệp vụ dùng thử" },
];

/* ── 14 · Rủi ro + kiểm thử ── */
export function RiskTesting() {
  return (
    <Frame
      section="06 · Rủi ro và kiểm thử"
      title={
        <>
          Nhận diện <Hl>rủi ro</Hl>, kiểm thử trước triển khai
        </>
      }
    >
      <div className="grid h-full grid-cols-[760px_1fr] gap-6">
        <div className="flex min-h-0 flex-col gap-3">
          <R i={2}>
            <Label>Rủi ro chính</Label>
          </R>
          <div className="grid min-h-0 flex-1 grid-rows-5 gap-3">
            {RISKS.map((r, k) => (
              <R key={r.t} i={3 + k * 0.7} className="h-full">
                <div className="panel flex h-full items-center gap-5 px-6">
                  <IconBox className="!size-[64px] [&_svg]:!size-[34px]">{r.i}</IconBox>
                  <div className="h-card !text-[34px]">{r.t}</div>
                </div>
              </R>
            ))}
          </div>
        </div>
        <div className="flex min-h-0 flex-col gap-3">
          <R i={2}>
            <Label>Các loại kiểm thử</Label>
          </R>
          <div className="grid grid-cols-2 gap-4">
            {TESTS.map((t, k) => (
              <R key={t.t} i={3 + k * 0.7}>
                <div className="panel-tint flex h-full flex-col gap-3 rounded-[22px] p-6">
                  <IconBox className="!size-[64px] [&_svg]:!size-[34px]">{t.i}</IconBox>
                  <div>
                    <div className="h-card !text-[32px]">{t.t}</div>
                    <p className="p-small !text-[26px]">{t.d}</p>
                  </div>
                </div>
              </R>
            ))}
          </div>
          <R i={7} className="min-h-0 flex-1">
            <div className="panel flex h-full flex-col items-center justify-center gap-2 p-4">
              <Img
                src="/images/stlc.png"
                alt="Vòng đời kiểm thử phần mềm STLC"
                w={702}
                h={242}
                white
                fit
                className="min-h-0 w-full flex-1"
              />
              <div className="label !text-[18px]">Vòng đời kiểm thử phần mềm (STLC)</div>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}

function Pillars() {
  const items = ["Công nghệ", "Dữ liệu", "Con người"];
  return (
    <div className="flex items-center gap-5">
      {items.map((t, k) => (
        <Fragment key={t}>
          <motion.span
            className="rounded-full bg-white/12 px-8 py-3 font-display text-[36px] font-semibold text-white ring-1 ring-white/30"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + k * 0.15, duration: 0.6, ease: EASE }}
          >
            {t}
          </motion.span>
          {k < 2 && <span className="font-mono text-[36px] text-amber-200">+</span>}
        </Fragment>
      ))}
    </div>
  );
}

const SUB = [
  [["Admin", "Quản trị"], ["Key Users", "Chủ chốt"], ["End Users", "Người dùng"]],
  [["Rollback", "Quay lại cũ"], ["Parallel Run", "Chạy song song"], ["War Room", "Trực sự cố"]],
];

const PLAN = [
  { i: <Server />, n: "7.3", t: "Sao lưu", d: "Backup đầy đủ, thử khôi phục" },
  { i: <GraduationCap />, n: "7.4", t: "Đào tạo", d: "Theo nhóm, có Helpdesk" },
  { i: <Undo />, n: "7.5", t: "Dự phòng", d: "Rollback, chạy song song" },
];

/* ── 15 · Sao lưu + đào tạo + dự phòng + kết luận ── */
export function RiskPlan() {
  return (
    <Frame
      section="06 · Sao lưu, đào tạo, dự phòng"
      title={
        <>
          Sao lưu chắc, đào tạo kỹ, <Hl>dự phòng</Hl> rõ
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <div className="grid min-h-0 flex-1 grid-cols-3 gap-6">
          {PLAN.map((p, k) => (
            <R key={p.t} i={2 + k} className="h-full">
              <div className="panel-tint flex h-full flex-col rounded-[22px] p-8">
                <div className="flex items-center gap-5">
                  <IconBox>{p.i}</IconBox>
                  <div>
                    <div className="label">{p.n}</div>
                    <div className="h-card">{p.t}</div>
                  </div>
                </div>
                <p className="p-body mt-6">{p.d}</p>
                {k === 0 && (
                  <div className="mt-auto pt-4">
                    <Img src="/images/backup.jpg" alt="Sao lưu dữ liệu lên đám mây" w={736} h={417} />
                  </div>
                )}
                {k > 0 && (
                  <div className="mt-auto flex flex-col gap-3 pt-4">
                    {SUB[k - 1].map(([a, b]) => (
                      <div key={a} className="flex items-center justify-between gap-3 rounded-2xl bg-white/70 px-5 py-4 dark:bg-white/5">
                        <span className="chip chip-brand">{a}</span>
                        <span className="p-small">{b}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </R>
          ))}
        </div>
        <R i={6}>
          <GemCard className="h-[210px]" bodyClassName="px-10 py-6" tag="Kết luận" scale={1.5}>
            <div className="flex items-end justify-between gap-8">
              <div className="font-display text-[44px] leading-tight font-semibold tracking-tight">
                Chuyển đổi thành công nhờ đồng bộ
              </div>
              <Pillars />
            </div>
          </GemCard>
        </R>
      </div>
    </Frame>
  );
}
