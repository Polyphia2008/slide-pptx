"use client";
import { motion } from "motion/react";
import { Office, Layers, Split, Hourglass } from "defeat-icons-react";
import { EASE, Frame, Hl, IconBox, Num, R } from "../ui";
import { Bullet, Label, Table } from "../parts";

const STEPS = [
  { t: "Lập kế hoạch", d: "Phạm vi, thứ tự, tiêu chí" },
  { t: "Chuẩn bị", d: "Dữ liệu, sao lưu, đào tạo" },
  { t: "Chuyển một phần", d: "Module đầu tiên" },
  { t: "Kiểm tra, đánh giá", d: "Xử lý lỗi phát sinh" },
  { t: "Chuyển phần tiếp", d: "Lặp lại cho từng module" },
  { t: "Hoàn tất", d: "Ngừng hệ thống cũ" },
];

/* ── 07 · Khái niệm + quy trình ── */
export function PhasedProcess() {
  return (
    <Frame
      section="04 · Chuyển đổi từng giai đoạn (Phased)"
      title={
        <>
          Chuyển <Hl>từng phần</Hl>, không chuyển cùng lúc
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <R i={2}>
          <div className="panel-tint grid grid-cols-[1fr_700px] items-center gap-10 rounded-[22px] px-10 py-7">
            <p className="p-body !text-[34px]">
              Chuyển theo <strong className="text-foreground">module / bộ phận</strong>. Phần chưa chuyển vẫn chạy hệ thống cũ.
            </p>
            <svg viewBox="0 0 700 100" className="w-full" role="img" aria-label="Các module được chuyển dần sang hệ thống mới">
              {[0, 1, 2, 3].map((k) => (
                <g key={k}>
                  <rect x={k * 178} y="10" width="160" height="80" rx="18" className="fill-card stroke-foreground/25" strokeWidth="1.6" />
                  <motion.rect
                    x={k * 178}
                    y="10"
                    width="160"
                    height="80"
                    rx="18"
                    className="fill-brand"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: k < 3 ? [0, 1, 1, 1, 0] : [0, 0, 0, 0, 0] }}
                    transition={{
                      duration: 9,
                      times: [k * 0.2 + 0.05, k * 0.2 + 0.1, 0.78, 0.92, 1].map((v) => Math.min(v, 1)),
                      repeat: Infinity,
                      delay: 1,
                    }}
                  />
                  <text x={k * 178 + 80} y="61" textAnchor="middle" className="fill-foreground font-mono text-[26px] font-medium">
                    {"Module " + (k + 1)}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        </R>
        <R i={3}>
          <Label>Quy trình 6 bước</Label>
        </R>
        <div className="grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-5">
          {STEPS.map((s, k) => (
            <R key={s.t} i={4 + k} className="h-full">
              <div className="panel flex h-full items-center gap-5 px-7">
                <Num n={k + 1} />
                <div>
                  <div className="h-card !text-[34px]">{s.t}</div>
                  <p className="p-small !text-[26px]">{s.d}</p>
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
  { i: <Office />, t: "Tổ chức lớn" },
  { i: <Split />, t: "Module tách được" },
  { i: <Hourglass />, t: "Cần chạy liên tục" },
  { i: <Layers />, t: "Muốn kiểm soát" },
];

/* ── 08 · Ưu / nhược + trường hợp phù hợp ── */
export function PhasedProsCons() {
  return (
    <Frame
      section="04 · Chuyển đổi từng giai đoạn · Ưu, nhược"
      title={
        <>
          Giảm rủi ro, đổi lại <Hl>tốn thời gian</Hl>
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <div className="grid flex-1 grid-cols-2 gap-6">
          <R i={2} className="h-full">
            <div className="panel-tint flex h-full flex-col rounded-[22px] p-8">
              <Label>Ưu điểm</Label>
              <ul className="mt-4 flex flex-1 flex-col justify-around">
                <Bullet>Rủi ro nhỏ hơn mỗi giai đoạn</Bullet>
                <Bullet>Ít gián đoạn hoạt động</Bullet>
                <Bullet>Dễ kiểm tra, sửa lỗi từng phần</Bullet>
                <Bullet>Người dùng thích nghi dần</Bullet>
              </ul>
            </div>
          </R>
          <R i={3} className="h-full">
            <div className="panel flex h-full flex-col p-8">
              <Label>Nhược điểm</Label>
              <ul className="mt-4 flex flex-1 flex-col justify-around">
                <Bullet kind="con">Thời gian triển khai dài</Bullet>
                <Bullet kind="con">Chi phí cao, quản lý phức tạp</Bullet>
                <Bullet kind="con">Dễ lệch, trùng dữ liệu</Bullet>
                <Bullet kind="con">Khó nếu module phụ thuộc nhau</Bullet>
              </ul>
            </div>
          </R>
        </div>
        <div>
          <R i={4}>
            <Label className="mb-3">Phù hợp khi</Label>
          </R>
          <div className="grid grid-cols-4 gap-5">
            {SUIT.map((s, k) => (
              <R key={s.t} i={5 + k}>
                <div className="panel-tint flex items-center gap-4 rounded-[22px] px-6 py-5">
                  <IconBox className="!size-[64px] [&_svg]:!size-[34px]">{s.i}</IconBox>
                  <span className="h-card !text-[30px]">{s.t}</span>
                </div>
              </R>
            ))}
          </div>
        </div>
      </div>
    </Frame>
  );
}

const STAGES = [
  { t: "Quản lý kho", d: "Kiểm tra tồn kho" },
  { t: "Bán hàng", d: "Kiểm tra giao dịch" },
  { t: "Nhân viên", d: "Chuyển module nhân sự" },
  { t: "Kế toán, báo cáo", d: "Kiểm tra tổng thể" },
];

/* ── 09 · Kiểm soát rủi ro + ví dụ siêu thị ── */
export function PhasedRiskExample() {
  return (
    <Frame
      section="04 · Chuyển đổi từng giai đoạn · Rủi ro, ví dụ"
      title={
        <>
          Khoanh vùng sự cố, ví dụ <Hl>siêu thị</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[1000px_1fr] gap-8">
        <div className="flex flex-col gap-5">
          <R i={2}>
            <p className="p-body">
              Giúp khoanh vùng sự cố, nhưng <strong className="text-foreground">không loại bỏ rủi ro</strong>.
            </p>
          </R>
          <Table
            i={3}
            fill
            className="min-h-0 flex-1"
            cols="380px 1fr"
            head={["Rủi ro", "Kiểm soát"]}
            rows={[
              ["Lỗi module mới", "Kiểm thử, nghiệm thu"],
              ["Mất, sai dữ liệu", "Sao lưu, đối chiếu"],
              ["Gián đoạn nghiệp vụ", "Phương án quay lại"],
              ["Lỗi tích hợp cũ – mới", "Kiểm tra đồng bộ"],
              ["Người dùng chưa quen", "Đào tạo, hỗ trợ"],
            ]}
          />
        </div>
        <R i={4} className="h-full">
          <div className="panel-tint flex h-full flex-col rounded-[22px] p-8">
            <Label>Ví dụ: siêu thị, 4 giai đoạn</Label>
            <div className="relative mt-5 flex flex-1 flex-col justify-between">
              <motion.div
                className="absolute top-8 bottom-8 left-[28px] w-[4px] origin-top rounded-full bg-brand/40"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 1.4, delay: 0.6, ease: EASE }}
              />
              {STAGES.map((s, k) => (
                <R key={s.t} i={5 + k} x={20} y={0}>
                  <div className="relative flex items-center gap-5">
                    <Num n={k + 1} className="relative z-10" />
                    <div className="panel flex-1 !rounded-2xl px-6 py-3">
                      <div className="h-card !text-[34px]">{s.t}</div>
                      <p className="p-small !text-[26px]">{s.d}</p>
                    </div>
                  </div>
                </R>
              ))}
            </div>
          </div>
        </R>
      </div>
    </Frame>
  );
}
