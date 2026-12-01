"use client";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  ChartTrendDown,
  CircleDollar,
  ClipboardList,
  Clock,
  Cloud,
  Coins,
  Database,
  Eraser,
  Flask,
  Gauge,
  GraduationCap,
  Laptop,
  Lock,
  Plug,
  Route,
  Server,
  ShieldCheck,
  UserXmark,
  Workflow,
} from "defeat-icons-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Frame, Hl, IconBox, R, useDeck } from "../ui";
import { Img, Label, Row } from "../parts";

/* ─────────────── 04 · Khái niệm + lý do ─────────────── */
function Def({
  tone,
  icon,
  tag,
  title,
  children,
}: {
  tone: "old" | "new";
  icon: ReactNode;
  tag: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div
      className={
        "flex h-full flex-col justify-center p-9 " +
        (tone === "new" ? "panel-tint rounded-[22px]" : "panel")
      }
    >
      <div className="flex items-center gap-5">
        <IconBox
          className={
            tone === "old"
              ? "!bg-muted !text-muted-foreground dark:!text-muted-foreground"
              : ""
          }
        >
          {icon}
        </IconBox>
        <div>
          <div className="label">{tag}</div>
          <div className="h-card !text-[46px]">{title}</div>
        </div>
      </div>
      <p className="p-body mt-5">{children}</p>
    </div>
  );
}

export function Concept() {
  return (
    <Frame
      section="01 · Tổng quan · 1.1 – 1.2"
      title={
        <>
          Vì sao phải <Hl>chuyển đổi</Hl>?
        </>
      }
    >
      <div className="grid h-full grid-cols-[780px_1fr] gap-10">
        <div className="flex flex-col">
          <R i={2} className="min-h-0 flex-1">
            <Def tone="old" icon={<Server />} tag="Legacy System" title="Hệ thống cũ">
              Vận hành lâu năm, công nghệ lạc hậu, khó bảo trì.
            </Def>
          </R>
          <R i={3}>
            <div className="flex h-[88px] items-center justify-center gap-5">
              <svg width="6" height="72" className="overflow-visible">
                <line
                  x1="3"
                  y1="0"
                  x2="3"
                  y2="72"
                  className="flow-dash stroke-brand"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
              <span className="chip chip-brand !text-[24px]">Chuyển đổi</span>
            </div>
          </R>
          <R i={4} className="min-h-0 flex-1">
            <Def tone="new" icon={<Cloud />} tag="Modern System" title="Hệ thống mới">
              Hiện đại, linh hoạt, bảo mật tốt, dễ mở rộng.
            </Def>
          </R>
        </div>
        <div className="flex flex-col">
          <R i={2}>
            <Label className="mb-4">Lý do cần chuyển đổi</Label>
          </R>
          <div className="grid flex-1 grid-rows-4 gap-5">
            <Row i={3} icon={<ShieldCheck />} title="Công nghệ lỗi thời">
              Hết hỗ trợ, dễ lỗi và lỗ hổng bảo mật.
            </Row>
            <Row i={4} icon={<Coins />} title="Chi phí bảo trì cao">
              Khó mở rộng khi dữ liệu tăng.
            </Row>
            <Row i={5} icon={<Plug />} title="Khó tích hợp">
              Xử lý thủ công, dễ sai sót.
            </Row>
            <Row i={6} icon={<Workflow />} title="Nghiệp vụ thay đổi">
              Hệ thống cũ không còn đáp ứng.
            </Row>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ─────────────── 05 · Mục tiêu / khó khăn / chuẩn bị ─────────────── */
type Item = { icon: ReactNode; t: string; d: string };
const GOALS: Item[] = [
  { icon: <Gauge />, t: "Hiệu năng và ổn định", d: "Nhanh hơn, ít treo, ít sập." },
  { icon: <Lock />, t: "Bảo mật và tuân thủ", d: "Phân quyền, mã hóa, lưu vết." },
  { icon: <ChartTrendDown />, t: "Tối ưu chi phí dài hạn", d: "Giảm chi phí duy trì hạ tầng cũ." },
  { icon: <Laptop />, t: "Trải nghiệm người dùng", d: "Giao diện dễ dùng, đa thiết bị." },
];
const PAINS: Item[] = [
  { icon: <Database />, t: "Mất, sai lệch dữ liệu", d: "Khác cấu trúc, sót bản ghi." },
  { icon: <Clock />, t: "Gián đoạn hoạt động", d: "Downtime, lỗi khi chạy thật." },
  { icon: <CircleDollar />, t: "Chi phí dễ phát sinh", d: "Kiểm thử, đào tạo, chạy song song." },
  { icon: <UserXmark />, t: "Người dùng chưa quen", d: "Giảm năng suất lúc đầu." },
];
const PREP: Item[] = [
  { icon: <ClipboardList />, t: "Đánh giá hiện trạng", d: "Chức năng, dữ liệu, nghiệp vụ." },
  { icon: <Eraser />, t: "Làm sạch dữ liệu", d: "Chuẩn hóa, sao lưu, chạy thử." },
  { icon: <Route />, t: "Chọn chiến lược", d: "Có phương án quay lui." },
  { icon: <Flask />, t: "Kiểm thử toàn diện", d: "Chức năng, tải, bảo mật, UAT." },
  { icon: <GraduationCap />, t: "Đào tạo người dùng", d: "Có đội hỗ trợ lúc đầu." },
];

function List({ items }: { items: Item[] }) {
  return (
    <div className="flex h-full flex-col gap-4">
      {items.map((it, k) => (
        <R key={it.t} i={k * 0.8} y={16} className="min-h-0 flex-1">
          <div className="panel flex h-full items-center gap-6 px-7 py-[14px]">
            <IconBox className="!size-[72px] [&_svg]:!size-[38px]">{it.icon}</IconBox>
            <div className="min-w-0">
              <div className="h-card !text-[36px]">{it.t}</div>
              <p className="p-small !text-[27px]">{it.d}</p>
            </div>
          </div>
        </R>
      ))}
    </div>
  );
}

export function Prep() {
  const { goTo } = useDeck();
  const [tab, setTab] = useState("goal");
  const trig = "!px-8 !py-3 !text-[28px]";
  return (
    <Frame
      section="01 · Tổng quan · 1.3 – 1.5"
      title={
        <>
          Mục tiêu, khó khăn, <Hl>chuẩn bị</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[1050px_1fr] gap-10">
        <R i={2} className="h-full">
          <Tabs value={tab} onValueChange={setTab} className="flex h-full flex-col">
            <TabsList>
              <TabsTrigger className={trig} value="goal">1.3 Mục tiêu</TabsTrigger>
              <TabsTrigger className={trig} value="pain">1.4 Khó khăn</TabsTrigger>
              <TabsTrigger className={trig} value="prep">1.5 Chuẩn bị</TabsTrigger>
            </TabsList>
            <div className="mt-5 min-h-0 flex-1">
              <TabsContent className="h-full" value="goal"><List items={GOALS} /></TabsContent>
              <TabsContent className="h-full" value="pain"><List items={PAINS} /></TabsContent>
              <TabsContent className="h-full" value="prep"><List items={PREP} /></TabsContent>
            </div>
          </Tabs>
        </R>
        <div className="flex flex-col gap-6">
          <R i={3}>
            <Img
              src="/images/migration.jpg"
              alt="Minh họa di chuyển hệ thống từ máy chủ nội bộ lên đám mây"
              w={738}
              h={415}
            />
          </R>
          <R i={4} className="min-h-0 flex-1">
            <div className="panel-tint flex h-full flex-col rounded-[22px] p-7">
              <Label>Chọn chiến lược chuyển đổi</Label>
              <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                {(
                  [
                    ["Trực tiếp", 6],
                    ["Song song", 8],
                    ["Từng giai đoạn", 9],
                    ["Thí điểm", 12],
                  ] as const
                ).map(([n, to]) => (
                  <button
                    key={n}
                    onClick={() => goTo(to)}
                    className="group flex flex-1 items-center justify-between rounded-2xl bg-card/90 px-6 text-left text-[30px] font-medium ring-1 ring-border transition-colors hover:bg-foreground hover:text-background"
                  >
                    {n}
                    <ArrowRight className="size-8 transition-transform group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
