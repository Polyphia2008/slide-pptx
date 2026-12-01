"use client";
import { motion } from "motion/react";
import {
  Bug,
  DatabaseBackup,
  Gauge,
  GraduationCap,
  Headset,
  LifeBuoy,
  RotateCcw,
  ShieldAlert,
  Siren,
  Split,
  Timer,
  UserCheck,
  UsersRound,
  Database,
  Link2,
} from "lucide-react";
import { EASE, Frame, Hl, IconBox, R } from "../ui";
import { B, Img, Label } from "../parts";
import { Fragment } from "react";
const RISKS = [
  {
    i: <Database />,
    t: "Mất / sai dữ liệu",
    d: "Thất thoát hoặc lỗi cấu trúc khi migrate.",
  },
  { i: <Bug />, t: "Lỗi phần mềm", d: "Bug chức năng, xử lý sai nghiệp vụ." },
  {
    i: <Gauge />,
    t: "Không đạt kỳ vọng",
    d: "Chậm, nghẽn tải, lệch quy trình thực tế.",
  },
  {
    i: <Timer />,
    t: "Gián đoạn hoạt động",
    d: "Downtime kéo dài, ảnh hưởng giao dịch.",
  },
  {
    i: <UserCheck />,
    t: "Chưa quen hệ thống mới",
    d: "Giảm năng suất, thao tác sai, ngại thay đổi.",
  },
];
const TESTS = [
  {
    i: <Database />,
    t: "Data Migration Testing",
    d: "Kiểm tra độ chính xác và toàn vẹn dữ liệu.",
  },
  {
    i: <Link2 />,
    t: "Functional & Integration",
    d: "Xác minh tính năng và kết nối hệ thống.",
  },
  {
    i: <Gauge />,
    t: "Performance & Load",
    d: "Đo tốc độ và khả năng chịu tải cao điểm.",
  },
  { i: <UsersRound />, t: "UAT", d: "Nghiệp vụ dùng thử và xác nhận thực tế." },
];
/* ── 14 · Rủi ro + kiểm thử ── */ export function RiskTesting() {
  return (
    <Frame
      section="07 · Quản lý rủi ro, kiểm thử · 7.1 – 7.2"
      title={
        <>
          Nhận diện <Hl>rủi ro</Hl> và kiểm thử trước triển khai{" "}
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <div>
          <R i={2}>
            <Label className="mb-3">
              7.1 · Rủi ro tiềm ẩn khi chuyển đổi hệ thống
            </Label>
          </R>
          <div className="grid grid-cols-5 gap-4">
            {RISKS.map((r, k) => (
              <R key={r.t} i={3 + k * 0.7}>
                <div className="island island-tint h-full p-7">
                  <div className="flex size-[50px] items-center justify-center rounded-2xl bg-card text-brand ring-1 ring-tint-edge [&_svg]:size-[26px]">
                    {r.i}{" "}
                  </div>
                  <div className="h-card mt-5 !text-[25px]">{r.t}</div>
                  <p className="p-small mt-2 !text-[20px]">{r.d}</p>
                </div>
              </R>
            ))}{" "}
          </div>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_700px] gap-6">
          <div className="flex flex-col">
            <R i={5}>
              <Label className="mb-3">7.2 · Kiểm thử trước triển khai</Label>
            </R>
            <div className="grid flex-1 grid-cols-2 grid-rows-2 gap-4">
              {TESTS.map((t, k) => (
                <R key={t.t} i={6 + k * 0.7} className="h-full">
                  <div className="island flex h-full flex-col justify-center gap-5 p-7">
                    <IconBox className="size-[60px]">{t.i}</IconBox>
                    <div>
                      <div className="h-card !text-[28px]">{t.t}</div>
                      <p className="p-small mt-2 !text-[22px]">{t.d}</p>
                    </div>
                  </div>
                </R>
              ))}{" "}
            </div>
          </div>
          <R i={6} className="flex items-center">
            <div className="w-full">
              <Img
                src="/images/stlc.png"
                alt="Vòng đời kiểm thử phần mềm STLC"
                w={702}
                h={242}
                white
              />
              <p className="p-small mt-3 text-center !text-[19px]">
                Vòng đời kiểm thử phần mềm (STLC)
              </p>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
/* ── 15 · Sao lưu + đào tạo + dự phòng + kết luận ── */ function Pillars() {
  const items = ["Công nghệ", "Dữ liệu", "Con người"];
  return (
    <div className="flex items-center gap-4">
      {items.map((t, k) => (
        <Fragment key={t}>
          <motion.span
            className="rounded-full bg-white/15 px-6 py-2.5 font-display text-[26px] font-semibold text-white ring-1 ring-white/30"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 + k * 0.15, duration: 0.6, ease: EASE }}
          >
            {t}{" "}
          </motion.span>
          {k < 2 && (
            <span className="font-mono text-[26px] text-white/70">+</span>
          )}{" "}
        </Fragment>
      ))}{" "}
    </div>
  );
}
export function RiskPlan() {
  return (
    <Frame
      section="07 · Sao lưu, đào tạo, dự phòng · 7.3 – 7.6"
      title={
        <>
          Sao lưu chắc, đào tạo kỹ, <Hl>dự phòng</Hl> rõ{" "}
        </>
      }
    >
      <div className="grid h-full grid-cols-[1fr_1fr_1fr] grid-rows-[1fr_auto] gap-5">
        <R i={2} className="h-full">
          <div className="island flex h-full flex-col p-7">
            <div className="flex items-center gap-4">
              <IconBox>
                <DatabaseBackup />
              </IconBox>
              <div>
                <div className="label">7.3</div>
                <div className="h-card !text-[29px]">Sao lưu dữ liệu</div>
              </div>
            </div>
            <ul className="mt-5 flex flex-col gap-4 text-[23px] leading-snug text-foreground/75">
              <li>
                <B>Backup & Recovery:</B> full backup trước chuyển đổi, sao lưu
                định kỳ khi triển khai.
              </li>
              <li>Thử khôi phục trên môi trường độc lập trước khi cần dùng.</li>
            </ul>
            <div className="mt-auto pt-4">
              <Img
                src="/images/backup.jpg"
                alt="Sao lưu dữ liệu lên đám mây"
                w={736}
                h={417}
              />
            </div>
          </div>
        </R>
        <R i={3} className="h-full">
          <div className="island flex h-full flex-col p-7">
            <div className="flex items-center gap-4">
              <IconBox>
                <GraduationCap />
              </IconBox>
              <div>
                <div className="label">7.4</div>
                <div className="h-card !text-[29px]">Đào tạo và hỗ trợ</div>
              </div>
            </div>
            <ul className="mt-6 flex flex-1 flex-col justify-around gap-4 text-[24px] leading-snug text-foreground/75">
              <li className="flex items-start gap-3">
                <Split className="mt-1.5 size-6 shrink-0 text-brand" />
                <span>
                  <B>Phân nhóm đào tạo:</B> Admin, Key Users, End Users.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <GraduationCap className="mt-1.5 size-6 shrink-0 text-brand" />
                <span>
                  Tài liệu SOP/Video và môi trường <B>Sandbox</B> thực hành.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Headset className="mt-1.5 size-6 shrink-0 text-brand" />
                <span>
                  Đội hỗ trợ nhanh (<B>Helpdesk</B>) giai đoạn Go-live.
                </span>
              </li>
            </ul>
          </div>
        </R>
        <R i={4} className="h-full">
          <div className="island flex h-full flex-col p-7">
            <div className="flex items-center gap-4">
              <IconBox>
                <LifeBuoy />
              </IconBox>
              <div>
                <div className="label">7.5</div>
                <div className="h-card !text-[29px]">Dự phòng, xử lý sự cố</div>
              </div>
            </div>
            <ul className="mt-6 flex flex-1 flex-col justify-around gap-4 text-[24px] leading-snug text-foreground/75">
              <li className="flex items-start gap-3">
                <RotateCcw className="mt-1.5 size-6 shrink-0 text-brand" />
                <span>
                  <B>Rollback Plan:</B> xác định “Point of No Return” và kịch
                  bản quay về hệ cũ.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <ShieldAlert className="mt-1.5 size-6 shrink-0 text-brand" />
                <span>
                  <B>Parallel Run:</B> chạy song song hai hệ thống ngắn hạn để
                  đối chiếu.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Siren className="mt-1.5 size-6 shrink-0 text-brand" />
                <span>
                  <B>Incident Response:</B> lập War Room, phân loại lỗi, SLA xử
                  lý theo mức độ.
                </span>
              </li>
            </ul>
          </div>
        </R>
        <R i={6} className="col-span-3">
          <div className="flex items-center justify-between gap-8 rounded-[28px] bg-brand px-10 py-6 text-white shadow-[0_28px_56px_-28px_rgba(231,32,35,0.65)]">
            <div>
              <div className="font-mono text-[15px] tracking-[0.16em] text-white/75 uppercase">
                7.6 · Kết luận
              </div>
              <div className="font-display mt-1 text-[30px] leading-tight font-semibold tracking-tight">
                Chuyển đổi thành công nhờ đồng bộ ba yếu tố{" "}
              </div>
              <p className="mt-1 text-[20px] text-white/85">
                Kiểm thử kỹ + Sao lưu chắc + Dự phòng rõ = Vận hành an tâm.{" "}
              </p>
            </div>
            <Pillars />
          </div>
        </R>
      </div>
    </Frame>
  );
}
