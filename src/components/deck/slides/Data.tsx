"use client";
import { motion } from "motion/react";
import { EASE, Frame, Hl, Num, R } from "../ui";
import { Bullet, Img, Label, Table } from "../parts";

const STEPS = [
  ["Xác định phạm vi", "Chọn dữ liệu cần chuyển"],
  ["Sao lưu, làm sạch", "Loại trùng, chuẩn hóa"],
  ["Ánh xạ, chuyển đổi", "Đối chiếu trường cũ – mới"],
  ["Nạp dữ liệu", "Theo từng đợt, ghi nhật ký"],
  ["Kiểm tra, vận hành", "Chỉ dùng khi đã xác nhận"],
];

/* ── 12 · Khái niệm + quy trình ── */
export function DataProcess() {
  return (
    <Frame
      section="05 · Di chuyển dữ liệu (Data Migration)"
      title={
        <>
          Dữ liệu <Hl>đầy đủ, chính xác, nhất quán</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[1fr_700px] gap-8">
        <div className="flex min-h-0 flex-col gap-4">
          <R i={2}>
            <Label>Quy trình 5 giai đoạn</Label>
          </R>
          <div className="relative flex min-h-0 flex-1 flex-col justify-between">
            <motion.div
              className="absolute top-8 bottom-8 left-[28px] w-[4px] origin-top rounded-full bg-brand/40"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.3, delay: 0.5, ease: EASE }}
            />
            {STEPS.map(([t, d], k) => (
              <R key={t} i={3 + k * 0.8} x={18} y={0}>
                <div className="relative flex items-center gap-5">
                  <Num n={k + 1} className="relative z-10" />
                  <div className="panel flex-1 !rounded-2xl px-6 py-3">
                    <div className="h-card !text-[34px]">{t}</div>
                    <p className="p-small !text-[26px]">{d}</p>
                  </div>
                </div>
              </R>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <R i={3}>
            <div className="panel-tint rounded-[22px] p-7">
              <Label>Khái niệm</Label>
              <p className="p-body mt-2">
                Đưa dữ liệu từ hệ thống cũ sang mới mà <strong className="text-foreground">không mất, không sai</strong>.
              </p>
            </div>
          </R>
          <R i={5} className="min-h-0 flex-1">
            <div className="panel flex h-full flex-col items-center justify-center gap-4 p-6">
              <Img
                src="/images/etl.jpg"
                alt="Quy trình ETL: Extract, Transform, Load"
                w={1024}
                h={820}
                white
                fit
                className="min-h-0 w-full flex-1"
              />
              <div className="chip chip-brand">ETL = Extract · Transform · Load</div>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}

function SplitDiagram() {
  return (
    <svg viewBox="0 0 640 340" className="size-full" role="img" aria-label="Tách một bảng thành bảng Khách hàng và bảng Địa chỉ">
      <g>
        <rect x="0" y="40" width="230" height="250" rx="22" className="fill-card stroke-foreground/30" strokeWidth="2" />
        <path d="M0 62a22 22 0 0 1 22-22h186a22 22 0 0 1 22 22v28H0Z" className="fill-foreground" />
        <text x="115" y="76" textAnchor="middle" className="fill-background font-mono text-[22px]">BẢNG CŨ</text>
        {["Họ tên", "Ngày sinh", "Giới tính", "Địa chỉ"].map((f, k) => (
          <text key={f} x="26" y={132 + k * 44} className="fill-foreground font-sans text-[26px]">{f}</text>
        ))}
      </g>
      <motion.path
        d="M244 165 H318"
        className="flow-dash fill-none stroke-brand"
        strokeWidth="4"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.6 }}
      />
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2, duration: 0.7, ease: EASE }}>
        <rect x="330" y="0" width="310" height="172" rx="22" className="fill-card stroke-brand" strokeWidth="2.5" />
        <path d="M330 22a22 22 0 0 1 22-22h266a22 22 0 0 1 22 22v28H330Z" className="fill-brand" />
        <text x="485" y="36" textAnchor="middle" className="fill-white font-mono text-[22px]">KHÁCH HÀNG</text>
        {["Họ tên", "Ngày sinh", "Giới tính"].map((f, k) => (
          <text key={f} x="352" y={92 + k * 34} className="fill-foreground font-sans text-[24px]">{f}</text>
        ))}
      </motion.g>
      <motion.g initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.5, duration: 0.7, ease: EASE }}>
        <rect x="330" y="204" width="310" height="132" rx="22" className="fill-card stroke-brand" strokeWidth="2.5" />
        <path d="M330 226a22 22 0 0 1 22-22h266a22 22 0 0 1 22 22v28H330Z" className="fill-brand" />
        <text x="485" y="240" textAnchor="middle" className="fill-white font-mono text-[22px]">ĐỊA CHỈ</text>
        {["Địa chỉ đã tách", "Khóa khách hàng"].map((f, k) => (
          <text key={f} x="352" y={288 + k * 34} className="fill-foreground font-sans text-[24px]">{f}</text>
        ))}
      </motion.g>
      <motion.path
        d="M485 172 V204"
        className="fill-none stroke-brand"
        strokeWidth="4"
        strokeDasharray="2 8"
        strokeLinecap="round"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
      />
    </svg>
  );
}

/* ── 13 · Vấn đề thường gặp + kiểm tra + ví dụ ── */
export function DataIssues() {
  return (
    <Frame
      section="05 · Di chuyển dữ liệu · Vấn đề, kiểm tra"
      title={
        <>
          Vấn đề thường gặp và <Hl>kiểm tra dữ liệu</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[900px_1fr] gap-6">
        <div className="flex min-h-0 flex-col gap-3">
          <R i={2}>
            <Label>Vấn đề và cách khắc phục</Label>
          </R>
          <Table
            i={3}
            fill
            className="min-h-0 flex-1"
            cols="380px 1fr"
            head={["Vấn đề", "Biện pháp"]}
            rows={[
              ["Khác cấu trúc bảng", "Lập bảng ánh xạ"],
              ["Khác kiểu, định dạng", "Quy tắc chuyển đổi"],
              ["Sai mã định danh", "Bảng đối chiếu ID"],
              ["Trùng, thiếu, lỗi thời", "Làm sạch, xác minh"],
            ]}
          />
        </div>
        <div className="flex min-h-0 flex-col gap-6">
          <R i={4} className="min-h-0 flex-1">
            <div className="panel-tint flex h-full flex-col rounded-[22px] p-7">
              <Label>Kiểm tra tránh mất, sai lệch</Label>
              <ul className="mt-3 flex flex-1 flex-col justify-around">
                <Bullet>Đối chiếu số lượng bản ghi</Bullet>
                <Bullet>Kiểm tra khóa, dữ liệu mẫu</Bullet>
                <Bullet>Lưu nhật ký, có phương án khôi phục</Bullet>
              </ul>
            </div>
          </R>
          <R i={5} className="h-[360px]">
            <div className="panel flex h-full flex-col p-6">
              <Label>Ví dụ: tách một bảng thành hai</Label>
              <div className="mt-2 min-h-0 flex-1">
                <SplitDiagram />
              </div>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
