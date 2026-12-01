"use client";
import { motion } from "motion/react";
import { Bug, RefreshCw, Search, Target } from "lucide-react";
import { EASE, Frame, Hl, IconBox, Num, R } from "../ui";
import { B, Bullet, Label, Table } from "../parts";
/* ── 10 · Khái niệm + chọn nơi + đánh giá ── */ export function PilotConcept() {
  return (
    <Frame
      section="05 · Chuyển đổi thí điểm (Pilot Conversion)"
      title={
        <>
          Thử ở <Hl>phạm vi nhỏ</Hl>, sửa lỗi rồi mới mở rộng{" "}
        </>
      }
    >
      <div className="grid h-full grid-cols-[1fr_960px] gap-8">
        <div className="flex flex-col gap-6">
          <R i={2}>
            <div className="island island-tint p-8">
              <Label>5.1 · Khái niệm</Label>
              <p className="p-body mt-2 !text-[21.5px]">
                Cho một bộ phận, gọi là <B>nhóm thí điểm</B>, dùng hệ thống mới
                trước phần còn lại. Phạm vi ảnh hưởng ban đầu nhỏ hơn, đội hỗ
                trợ tập trung vào ít người. Thí điểm có thể ở một hoặc vài địa
                điểm.{" "}
              </p>
              <svg
                viewBox="0 0 700 110"
                className="mt-4 w-full"
                role="img"
                aria-label="Thử nghiệm, khắc phục, mở rộng"
              >
                {["Thử ở phạm vi nhỏ", "Khắc phục vấn đề", "Mở rộng"].map(
                  (t, k) => (
                    <g key={t}>
                      <motion.rect
                        x={k * 245}
                        y="22"
                        width="210"
                        height="62"
                        rx="31"
                        className={
                          k === 2
                            ? "fill-brand"
                            : "fill-card stroke-foreground/30"
                        }
                        strokeWidth="1.6"
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.5 + k * 0.25,
                          duration: 0.6,
                          ease: EASE,
                        }}
                      />
                      <text
                        x={k * 245 + 105}
                        y="60"
                        textAnchor="middle"
                        className={
                          "font-sans text-[19px] font-semibold " +
                          (k === 2 ? "fill-white" : "fill-foreground")
                        }
                      >
                        {t}{" "}
                      </text>
                      {k < 2 && (
                        <line
                          x1={k * 245 + 216}
                          y1="53"
                          x2={k * 245 + 240}
                          y2="53"
                          className="flow-dash stroke-brand"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      )}{" "}
                    </g>
                  ),
                )}{" "}
              </svg>
            </div>
          </R>
          <R i={3} className="min-h-0 flex-1">
            <div className="island flex h-full flex-col p-8">
              <Label>5.3 · Quá trình đánh giá kết quả</Label>
              <p className="p-small mt-3 !text-[21.5px]">
                Chuẩn bị trước khi chạy thử: mục tiêu theo <B>SMART</B>, tiêu
                chí thành công rõ ràng, cách chấm khách quan, các bên liên quan
                cùng góp ý.{" "}
              </p>
              <ol className="mt-4 flex flex-1 flex-col justify-around gap-3.5">
                {[
                  [
                    "Trước thí điểm",
                    "Khảo sát hiện trạng để có cơ sở so sánh.",
                  ],
                  [
                    "Trong thí điểm",
                    "Theo dõi tiến độ, thu thập thông tin liên tục.",
                  ],
                  [
                    "Kết thúc",
                    "Lấy ý kiến các bên và người dùng cuối; lập báo cáo đối chiếu tiêu chí thành công.",
                  ],
                ].map(([a, b], k) => (
                  <li key={a} className="flex items-start gap-4">
                    <Num n={k + 1} className="!size-[40px] !text-[17px]" />
                    <p className="p-small !text-[21.5px]">
                      <B>{a}:</B> {b}{" "}
                    </p>
                  </li>
                ))}{" "}
              </ol>
            </div>
          </R>
        </div>
        <div className="flex flex-col gap-4">
          <R i={2}>
            <Label>5.2 · Cách chọn nơi thử nghiệm</Label>
          </R>
          <Table
            i={3}
            cols="260px 1fr"
            head={["Tiêu chí", "Nội dung"]}
            rows={[
              [
                "Tính đại diện",
                "Phản ánh được đối tượng sẽ dùng hệ thống khi mở rộng.",
              ],
              [
                "Người tham gia đa dạng",
                "Nhiều loại công việc, từ hỗ trợ hành chính đến quản lý cấp cao.",
              ],
              [
                "Lãnh đạo",
                "Chức năng quan trọng, đi cùng người lãnh đạo mạnh.",
              ],
              [
                "Khối lượng hoạt động",
                "Mức vừa phải để hệ thống không quá tải khi thử nghiệm.",
              ],
            ]}
          />
          <R i={5}>
            <div className="island flex items-start gap-5 p-6">
              <IconBox>
                <Target />
              </IconBox>
              <p className="p-small !text-[19.5px]">
                Nên có <B>nhiều phòng ban</B> tham gia, để khối lượng công việc
                của một phòng ban không làm cả đợt thí điểm bị dừng lại.{" "}
              </p>
            </div>
          </R>
          <R i={6}>
            <div className="island island-tint p-6">
              <p className="p-small !text-[19.5px]">
                <B>Thành công:</B> dùng bài học để hoàn thiện yêu cầu trước khi
                triển khai đầy đủ. <br /> <B>Chưa đạt:</B> thông báo kết quả,
                cân nhắc tiếp tục cải tiến hoặc chọn phương án khác.{" "}
              </p>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
/* ── 11 · Phát hiện lỗi + ưu / nhược ── */ function Cycle() {
  const nodes = [
    { x: 150, y: 70, t: "Phát hiện", s: "và báo lỗi", i: <Bug /> },
    { x: 520, y: 70, t: "Sửa lỗi", s: "khi phát sinh", i: <RefreshCw /> },
    { x: 335, y: 250, t: "Kiểm tra lại", s: "sau khi sửa", i: <Search /> },
  ];
  return (
    <svg
      viewBox="0 0 670 330"
      className="size-full"
      role="img"
      aria-label="Chu trình phát hiện, sửa lỗi, kiểm tra lại"
    >
      <defs>
        <marker
          id="arr"
          markerWidth="10"
          markerHeight="10"
          refX="7"
          refY="5"
          orient="auto"
        >
          <path d="M0 0 L8 5 L0 10 Z" className="fill-brand" />
        </marker>
      </defs>
      <path
        d="M232 70 H438"
        className="flow-dash fill-none stroke-brand"
        strokeWidth="3"
        markerEnd="url(#arr)"
      />
      <path
        d="M492 112 Q470 190 400 224"
        className="flow-dash fill-none stroke-brand"
        strokeWidth="3"
        markerEnd="url(#arr)"
      />
      <path
        d="M270 224 Q200 190 178 112"
        className="flow-dash fill-none stroke-brand"
        strokeWidth="3"
        markerEnd="url(#arr)"
      />
      {nodes.map((n, k) => (
        <motion.g
          key={n.t}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6 + k * 0.2, duration: 0.6, ease: EASE }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
        >
          <rect
            x={n.x - 82}
            y={n.y - 44}
            width="164"
            height="88"
            rx="24"
            className="fill-card stroke-foreground/25"
            strokeWidth="1.6"
          />
          <text
            x={n.x}
            y={n.y - 6}
            textAnchor="middle"
            className="fill-foreground font-display text-[23px] font-semibold"
          >
            {n.t}{" "}
          </text>
          <text
            x={n.x}
            y={n.y + 24}
            textAnchor="middle"
            className="fill-muted-foreground font-sans text-[17px]"
          >
            {n.s}{" "}
          </text>
        </motion.g>
      ))}{" "}
    </svg>
  );
}
export function PilotBugs() {
  return (
    <Frame
      section="05 · Chuyển đổi thí điểm · 5.4 – 5.6"
      title={
        <>
          Phát hiện và sửa lỗi <Hl>trước khi mở rộng</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[780px_1fr] gap-8">
        <div className="flex flex-col gap-6">
          <R i={2}>
            <div className="island p-8">
              <Label>5.4 · Chu trình xử lý lỗi</Label>
              <div className="mt-2 h-[300px]">
                <Cycle />
              </div>
            </div>
          </R>
          <R i={3} className="min-h-0 flex-1">
            <div className="island island-tint flex h-full flex-col justify-center p-8">
              <ul className="flex flex-1 flex-col justify-around gap-3.5">
                <Bullet>
                  Công cụ theo dõi sự cố sẵn sàng ngay từ đầu; khuyến khích
                  người dùng báo lỗi qua công cụ này.
                </Bullet>
                <Bullet>
                  Người dùng hay bỏ qua lỗi “nhỏ” hoặc tự tìm cách khác, nhưng
                  muốn đánh giá chính xác thì cần báo cáo <B>mọi vấn đề</B>.
                </Bullet>
                <Bullet>
                  Dành đủ thời gian nhận phản hồi và thay đổi trước khi mở rộng.
                </Bullet>
              </ul>
            </div>
          </R>
        </div>
        <div className="flex flex-col gap-6">
          <R i={3} className="flex-1">
            <div className="island flex h-full flex-col p-8">
              <Label>5.5 · Ưu điểm trong việc giảm rủi ro</Label>
              <ul className="mt-5 flex flex-1 flex-col justify-around gap-3">
                <Bullet>
                  <B>Thu hẹp phạm vi ảnh hưởng:</B> ban đầu chỉ một phần tổ chức
                  dùng hệ thống mới.
                </Bullet>
                <Bullet>
                  <B>Hỗ trợ tập trung:</B> đội hỗ trợ phục vụ một nhóm ít người
                  hơn.
                </Bullet>
                <Bullet>
                  <B>Sửa lỗi trước khi mở rộng:</B> lỗi được xử lý tại nơi thí
                  điểm trước khi đến địa điểm khác.
                </Bullet>
              </ul>
            </div>
          </R>
          <R i={4} className="flex-1">
            <div className="island flex h-full flex-col p-8">
              <Label>5.6 · Nhược điểm về thời gian</Label>
              <ul className="mt-5 flex flex-1 flex-col justify-around gap-3">
                <Bullet kind="con">
                  <B>Thêm thời gian trước khi mở rộng:</B> với dịch vụ phức tạp,
                  thử toàn bộ quy trình có thể mất vài tháng đến một năm hoặc
                  hơn.
                </Bullet>
                <Bullet kind="con">
                  <B>Có thể bị kéo dài:</B> thử quá nhiều hoặc lặp lại việc làm
                  chậm lợi ích lâu dài.
                </Bullet>
              </ul>
              <p className="p-small mt-4 !text-[21px]">
                Không nên vội kết thúc sớm: đây là sự đánh đổi giữa cơ hội sửa
                lỗi ở phạm vi nhỏ và thời gian dành cho nó.{" "}
              </p>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
