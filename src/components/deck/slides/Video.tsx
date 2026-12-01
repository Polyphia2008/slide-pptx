"use client";
import { Frame, Hl, IconBox, R } from "../ui";
import { Label } from "../parts";
import { Laptop, Workflow, Gauge } from "defeat-icons-react";

const POINTS = [
  { icon: <Laptop />, t: "Ứng dụng cũ viết lại", s: "Discord chuyển app máy tính sang Rust" },
  { icon: <Gauge />, t: "Kết quả thấy ngay", s: "Mở nhanh hơn hẳn, hai máy cùng khởi động từ trạng thái tắt" },
  { icon: <Workflow />, t: "Liên hệ bài học", s: "Chuyển đổi hệ thống cũ sang mới mang lại lợi ích thực tế" },
];

/* ── 04 · Video mở bài (giữa Mục lục và nội dung bài học) ── */
export function VideoIntro() {
  return (
    <Frame
      section="Video · Mở bài"
      title={
        <>
          Một ví dụ <Hl>chuyển đổi</Hl> thực tế
        </>
      }
    >
      <div className="grid h-full grid-cols-[560px_1fr] gap-14">
        <R i={2} className="h-full">
          <div className="panel-tint flex h-full items-center justify-center rounded-[22px] p-4">
            <video
              src="/videos/intro.mp4"
              poster="/videos/intro-poster.jpg"
              controls
              playsInline
              preload="metadata"
              className="max-h-full max-w-full rounded-[16px] bg-black"
              style={{ aspectRatio: "576 / 1024" }}
            />
          </div>
        </R>
        <div className="flex min-h-0 flex-col justify-center gap-6">
          <R i={3}>
            <Label>Xem video trước khi vào nội dung</Label>
          </R>
          {POINTS.map((p, k) => (
            <R key={p.t} i={4 + k}>
              <div className="panel flex items-center gap-6 px-8 py-7">
                <IconBox>{p.icon}</IconBox>
                <div className="min-w-0">
                  <div className="h-card">{p.t}</div>
                  <p className="p-small mt-1">{p.s}</p>
                </div>
              </div>
            </R>
          ))}
        </div>
      </div>
    </Frame>
  );
}
