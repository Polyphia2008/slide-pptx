"use client";
import { motion } from "motion/react";
import { Bug, Magnifier, Refresh } from "defeat-icons-react";
import { EASE, Frame, Hl, Num, R } from "../ui";
import { Bullet, Label, Table } from "../parts";

/* ── 10 · Khái niệm + chọn nơi + đánh giá ── */
export function PilotConcept() {
  return (
    <Frame
      section="05 · Chuyển đổi thí điểm (Pilot)"
      title={
        <>
          Thử ở <Hl>phạm vi nhỏ</Hl>, sửa lỗi rồi mở rộng
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <R i={2}>
          <div className="panel-tint rounded-[22px] px-10 py-6">
            <svg viewBox="0 0 1500 110" className="w-full" role="img" aria-label="Thử nghiệm, khắc phục, mở rộng">
              {["Thử ở phạm vi nhỏ", "Khắc phục vấn đề", "Mở rộng"].map((t, k) => (
                <g key={t}>
                  <motion.rect
                    x={k * 520}
                    y="10"
                    width="460"
                    height="90"
                    rx="45"
                    className={k === 2 ? "fill-brand" : "fill-card stroke-foreground/30"}
                    strokeWidth="1.6"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + k * 0.25, duration: 0.6, ease: EASE }}
                  />
                  <text
                    x={k * 520 + 230}
                    y="65"
                    textAnchor="middle"
                    className={"font-display text-[38px] font-semibold " + (k === 2 ? "fill-white" : "fill-foreground")}
                  >
                    {t}
                  </text>
                  {k < 2 && (
                    <line
                      x1={k * 520 + 472}
                      y1="55"
                      x2={k * 520 + 508}
                      y2="55"
                      className="flow-dash stroke-brand"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              ))}
            </svg>
          </div>
        </R>
        <div className="grid min-h-0 flex-1 grid-cols-[1fr_820px] gap-6">
          <div className="flex flex-col gap-3">
            <R i={3}>
              <Label>Cách chọn nơi thử nghiệm</Label>
            </R>
            <Table
              i={4}
              fill
              className="min-h-0 flex-1"
              cols="400px 1fr"
              head={["Tiêu chí", "Nội dung"]}
              rows={[
                ["Tính đại diện", "Giống người dùng thật"],
                ["Người tham gia đa dạng", "Nhiều loại công việc"],
                ["Khối lượng vừa phải", "Không làm hệ thống quá tải"],
              ]}
            />
          </div>
          <R i={5} className="h-full">
            <div className="panel flex h-full flex-col p-8">
              <Label>Đánh giá kết quả</Label>
              <ul className="mt-5 flex flex-1 flex-col justify-around gap-2">
                {[
                  ["Trước", "Khảo sát hiện trạng"],
                  ["Trong", "Theo dõi, thu thập liên tục"],
                  ["Sau", "Lấy ý kiến, lập báo cáo"],
                ].map(([a, b], k) => (
                  <li key={a} className="flex items-center gap-5">
                    <Num n={k + 1} />
                    <div>
                      <div className="h-card !text-[34px]">{a} thí điểm</div>
                      <p className="p-small">{b}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}

/* ── 11 · Phát hiện lỗi + ưu / nhược ── */
function Cycle() {
  const nodes = [
    { x: 150, y: 80, t: "Phát hiện", s: "báo lỗi", i: Bug },
    { x: 520, y: 80, t: "Sửa lỗi", s: "khi phát sinh", i: Refresh },
    { x: 335, y: 270, t: "Kiểm tra lại", s: "sau khi sửa", i: Magnifier },
  ];
  return (
    <svg viewBox="0 0 670 350" className="size-full" role="img" aria-label="Chu trình phát hiện, sửa lỗi, kiểm tra lại">
      <defs>
        <marker id="arr" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
          <path d="M0 0 L8 5 L0 10 Z" className="fill-brand" />
        </marker>
      </defs>
      <path d="M236 80 H434" className="flow-dash fill-none stroke-brand" strokeWidth="3.5" markerEnd="url(#arr)" />
      <path d="M492 130 Q470 210 410 244" className="flow-dash fill-none stroke-brand" strokeWidth="3.5" markerEnd="url(#arr)" />
      <path d="M262 244 Q200 210 178 130" className="flow-dash fill-none stroke-brand" strokeWidth="3.5" markerEnd="url(#arr)" />
      {nodes.map((n, k) => (
        <motion.g
          key={n.t}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + k * 0.2, duration: 0.6, ease: EASE }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <rect x={n.x - 90} y={n.y - 52} width="180" height="104" rx="26" className="fill-card stroke-brand/50" strokeWidth="2" />
          <text x={n.x} y={n.y - 4} textAnchor="middle" className="fill-foreground font-display text-[29px] font-semibold">
            {n.t}
          </text>
          <text x={n.x} y={n.y + 32} textAnchor="middle" className="fill-muted-foreground font-sans text-[22px]">
            {n.s}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

export function PilotBugs() {
  return (
    <Frame
      section="05 · Chuyển đổi thí điểm · Lỗi, ưu, nhược"
      title={
        <>
          Phát hiện và sửa lỗi <Hl>trước khi mở rộng</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[760px_1fr] gap-6">
        <R i={2} className="h-full">
          <div className="panel-tint flex h-full flex-col rounded-[22px] p-8">
            <Label>Chu trình xử lý lỗi</Label>
            <div className="mt-2 min-h-0 flex-1">
              <Cycle />
            </div>
            <p className="p-body text-center !text-[30px]">Báo cáo <strong className="text-foreground">mọi vấn đề</strong>, dù nhỏ.</p>
          </div>
        </R>
        <div className="grid min-h-0 grid-rows-2 gap-6">
          <R i={3} className="h-full">
            <div className="panel flex h-full flex-col p-8">
              <Label>Ưu điểm</Label>
              <ul className="mt-3 flex flex-1 flex-col justify-around">
                <Bullet>Thu hẹp phạm vi ảnh hưởng</Bullet>
                <Bullet>Hỗ trợ tập trung cho ít người</Bullet>
                <Bullet>Sửa lỗi trước khi mở rộng</Bullet>
              </ul>
            </div>
          </R>
          <R i={4} className="h-full">
            <div className="panel flex h-full flex-col p-8">
              <Label>Nhược điểm</Label>
              <ul className="mt-3 flex flex-1 flex-col justify-around">
                <Bullet kind="con">Mất thêm thời gian trước khi mở rộng</Bullet>
                <Bullet kind="con">Thử quá nhiều dễ kéo dài</Bullet>
              </ul>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
