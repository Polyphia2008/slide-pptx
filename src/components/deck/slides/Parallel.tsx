"use client";
import { motion } from "motion/react";
import { EASE, Frame, Hl, R } from "../ui";
import { B, Bullet, Label } from "../parts";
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
      {/* time axis */}{" "}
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
        className="fill-muted-foreground font-mono text-[14px] tracking-[0.12em] uppercase"
      >
        Thời gian{" "}
      </text>
      {/* parallel zone */}{" "}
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
        className="fill-brand font-mono text-[15px] font-medium tracking-[0.12em] uppercase"
        {...fade(1.3)}
      >
        Vận hành song song{" "}
      </motion.text>
      {/* old system */}{" "}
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
        className="fill-background font-display text-[22px] font-medium"
        {...fade(0.9)}
      >
        Hệ thống cũ{" "}
      </motion.text>
      {/* new system */}{" "}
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
        className="fill-white font-display text-[22px] font-medium"
        {...fade(1.2)}
      >
        Hệ thống mới{" "}
      </motion.text>
      {/* data flowing into both */}{" "}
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
      ))}{" "}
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
      {/* compare badge */}{" "}
      <motion.g {...fade(1.9)}>
        <rect
          x="415"
          y="143"
          width="200"
          height="38"
          rx="19"
          className="fill-card stroke-brand"
          strokeWidth="2"
        />
        <text
          x="515"
          y="168"
          textAnchor="middle"
          className="fill-foreground font-sans text-[17px] font-semibold"
        >
          Đối chiếu kết quả{" "}
        </text>
      </motion.g>
      {/* switch-off marker */}{" "}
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
          className="fill-foreground font-sans text-[16px] font-semibold"
        >
          Tắt hệ thống cũ{" "}
        </text>
      </motion.g>
      <motion.g {...fade(1.4)}>
        <circle cx="300" cy="296" r="9" className="fill-brand" />
        <text
          x="300"
          y="268"
          textAnchor="middle"
          className="fill-foreground font-sans text-[16px] font-semibold"
        >
          Đưa hệ thống mới vào{" "}
        </text>
      </motion.g>
    </svg>
  );
}
export function Parallel() {
  return (
    <Frame
      section="03 · Chuyển đổi song song (Parallel Conversion)"
      title={
        <>
          Chạy <Hl>song song</Hl>, đối chiếu rồi mới tắt hệ thống cũ{" "}
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <div className="grid grid-cols-[690px_1fr] gap-6">
          <R i={2}>
            <div className="island island-tint flex h-full flex-col p-8">
              <Label>3.1 · Khái niệm và cơ chế</Label>
              <p className="p-body my-auto !text-[23.5px] !leading-[1.5]">
                Vận hành <B>đồng thời</B> cả hệ thống cũ và mới trong một khoảng
                thời gian trước khi ngừng hẳn hệ thống cũ. Dữ liệu nghiệp vụ
                thực tế được xử lý trên cả hai; kết quả đầu ra được{" "}
                <B>đối chiếu liên tục</B> để kiểm tra độ chính xác và ổn định.
                Chỉ khi hệ thống mới đủ tin cậy, không còn sai lệch đáng kể, mới
                tắt hệ thống cũ.{" "}
              </p>
            </div>
          </R>
          <R i={3}>
            <div className="island h-full px-6 py-4">
              <Diagram />
            </div>
          </R>
        </div>
        <div className="grid min-h-0 flex-1 grid-cols-2 gap-6">
          <R i={4} className="h-full">
            <div className="island flex h-full flex-col p-8">
              <Label>3.2 · Ưu điểm</Label>
              <ul className="mt-5 flex flex-1 flex-col justify-around gap-3">
                <Bullet>
                  <B>An toàn, không gián đoạn:</B> hệ thống cũ vẫn chạy bình
                  thường; hệ thống mới sự cố thì công việc vẫn liên tục.{" "}
                </Bullet>
                <Bullet>
                  <B>Phát hiện lỗi hiệu quả:</B> so sánh đầu ra trên cùng dữ
                  liệu thật để bắt sai sót về thuật toán, logic nghiệp vụ hoặc
                  hiển thị.{" "}
                </Bullet>
                <Bullet>
                  <B>Giảm áp lực cho người dùng:</B> có thời gian đệm để làm
                  quen, vẫn có công cụ cũ làm điểm tựa.{" "}
                </Bullet>
              </ul>
            </div>
          </R>
          <R i={5} className="h-full">
            <div className="island flex h-full flex-col p-8">
              <Label>3.3 · Nhược điểm</Label>
              <ul className="mt-5 flex flex-1 flex-col justify-around gap-3">
                <Bullet kind="con">
                  <B>Chi phí tăng cao:</B> duy trì cùng lúc hai hệ thống (máy
                  chủ, điện năng, bản quyền, hỗ trợ kỹ thuật).{" "}
                </Bullet>
                <Bullet kind="con">
                  <B>Khối lượng việc tăng:</B> nhập liệu hai lần, thêm công đối
                  soát số liệu, dễ quá tải hoặc sai sót.{" "}
                </Bullet>
                <Bullet kind="con">
                  <B>Thời gian kéo dài:</B> theo dõi, đối chiếu và xử lý chênh
                  lệch khiến hoàn tất chậm hơn các phương pháp khác.{" "}
                </Bullet>
              </ul>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
