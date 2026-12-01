"use client";
import { useState } from "react";
import {
  ArrowRight,
  Cloud,
  Coins,
  Gauge,
  Lock,
  MonitorSmartphone,
  Plug,
  Server,
  ShieldCheck,
  TrendingDown,
  Workflow,
  ClipboardList,
  Eraser,
  Route,
  FlaskConical,
  GraduationCap,
  Clock,
  CircleDollarSign,
  UserRoundX,
  DatabaseZap,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Frame, Hl, IconBox, R, useDeck } from "../ui";
import { Img, Label, Row } from "../parts";
/* ─────────────── 04 · Khái niệm + lý do ─────────────── */ function Def({
  tone,
  icon,
  tag,
  title,
  children,
}: {
  tone: "old" | "new";
  icon: React.ReactNode;
  tag: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={
        "island flex h-full flex-col justify-center p-9 " +
        (tone === "new" ? "island-tint" : "")
      }
    >
      <div className="flex items-center gap-4">
        <IconBox
          className={
            tone === "old"
              ? "!bg-muted !text-muted-foreground !ring-border dark:!text-muted-foreground"
              : ""
          }
        >
          {icon}{" "}
        </IconBox>
        <div>
          <div className="label">{tag}</div>
          <div className="h-card !text-[30px]">{title}</div>
        </div>
      </div>
      <p className="p-body mt-6 !text-[25px] !leading-[1.5]">{children}</p>
    </div>
  );
}
export function Concept() {
  return (
    <Frame
      section="01 · Tổng quan · 1.1 – 1.2"
      title={
        <>
          Vì sao phải chuyển <Hl>hệ thống cũ</Hl> sang mới?{" "}
        </>
      }
    >
      <div className="grid h-full grid-cols-[830px_1fr] gap-10">
        <div className="flex flex-col">
          <R i={2} className="min-h-0 flex-1">
            <Def
              tone="old"
              icon={<Server />}
              tag="Legacy System"
              title="Hệ thống cũ"
            >
              Phần mềm, ứng dụng, cơ sở dữ liệu hoặc hạ tầng phần cứng đã vận
              hành trong thời gian dài. Vẫn làm được việc hằng ngày, nhưng dùng
              công nghệ lạc hậu, kiến trúc cồng kềnh, thiếu tài liệu kỹ thuật,
              khó bảo trì và khó kết nối với nền tảng mới.{" "}
            </Def>
          </R>
          <R i={3}>
            <div className="flex h-[64px] items-center justify-center gap-4">
              <svg width="6" height="64" className="overflow-visible">
                <line
                  x1="3"
                  y1="0"
                  x2="3"
                  y2="64"
                  className="flow-dash stroke-brand"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
              <span className="chip chip-brand !text-[17px]">Chuyển đổi</span>
            </div>
          </R>
          <R i={4} className="min-h-0 flex-1">
            <Def
              tone="new"
              icon={<Cloud />}
              tag="Modern System"
              title="Hệ thống mới"
            >
              Giải pháp công nghệ hiện đại được phát triển hoặc lựa chọn để thay
              thế hệ thống cũ. Kiến trúc linh hoạt (điện toán đám mây, API mở),
              hiệu năng cao, bảo mật tốt, giao diện thân thiện và dễ mở rộng
              theo nhu cầu của cơ quan, tổ chức.{" "}
            </Def>
          </R>
        </div>
        <div className="flex flex-col">
          <R i={2}>
            <Label className="mb-4">1.2 · Lý do cần chuyển đổi</Label>
          </R>
          <div className="grid flex-1 grid-rows-4 gap-4">
            <Row
              i={3}
              icon={<ShieldCheck />}
              title="Công nghệ lỗi thời, hết hỗ trợ"
            >
              Nhà cung cấp ngừng cập nhật tính năng và bản vá lỗi, khiến hệ
              thống dễ gặp sự cố và lỗ hổng bảo mật.{" "}
            </Row>
            <Row
              i={4}
              icon={<Coins />}
              title="Chi phí bảo trì cao, khó mở rộng"
            >
              Sửa lỗi, nâng cấp tốn thời gian và nhân lực; dễ quá tải khi dữ
              liệu và người dùng tăng.{" "}
            </Row>
            <Row i={5} icon={<Plug />} title="Hạn chế tích hợp và tự động hóa">
              Khó liên thông dữ liệu với phần mềm hiện đại, dẫn đến xử lý thủ
              công và dễ sai sót.{" "}
            </Row>
            <Row i={6} icon={<Workflow />} title="Thay đổi quy trình nghiệp vụ">
              Mô hình hoạt động, quy mô hoặc quy định quản lý thay đổi khiến hệ
              thống cũ không còn đáp ứng yêu cầu.{" "}
            </Row>
          </div>
        </div>
      </div>
    </Frame>
  );
}
/* ─────────────── 05 · Mục tiêu / khó khăn / chuẩn bị ─────────────── */ type Item =
  { icon: React.ReactNode; t: string; d: string };
const GOALS: Item[] = [
  {
    icon: <Gauge />,
    t: "Nâng cao hiệu năng và độ ổn định",
    d: "Tăng tốc độ xử lý, giảm thời gian phản hồi, hạn chế tình trạng treo, sập hệ thống.",
  },
  {
    icon: <Lock />,
    t: "Tăng cường bảo mật và tuân thủ",
    d: "Mã hóa, phân quyền chặt chẽ, lưu vết truy cập để bảo vệ dữ liệu và đáp ứng quy định pháp lý.",
  },
  {
    icon: <TrendingDown />,
    t: "Tối ưu chi phí dài hạn",
    d: "Giảm chi phí duy trì hạ tầng cũ, tiết kiệm thời gian vận hành, dễ triển khai tính năng mới.",
  },
  {
    icon: <MonitorSmartphone />,
    t: "Cải thiện trải nghiệm người dùng",
    d: "Giao diện trực quan, thao tác đơn giản, làm việc linh hoạt trên nhiều thiết bị.",
  },
];
const PAINS: Item[] = [
  {
    icon: <DatabaseZap />,
    t: "Mất hoặc sai lệch dữ liệu",
    d: "Khác cấu trúc CSDL, lệch kiểu dữ liệu, lỗi bảng mã hoặc chuyển sót bản ghi, ảnh hưởng báo cáo và giao dịch.",
  },
  {
    icon: <Clock />,
    t: "Gián đoạn hoạt động",
    d: "Có thể phải tạm ngừng hệ thống (downtime) hoặc phát sinh lỗi ngay khi chạy thật, ảnh hưởng khách hàng.",
  },
  {
    icon: <CircleDollarSign />,
    t: "Chi phí lớn, dễ phát sinh thêm",
    d: "Ngoài phần mềm và hạ tầng còn có tư vấn, làm sạch dữ liệu, kiểm thử, đào tạo và chạy song song hai hệ thống.",
  },
  {
    icon: <UserRoundX />,
    t: "Người dùng chưa thích nghi",
    d: "Quen quy trình và giao diện cũ nên lúng túng, giảm năng suất ban đầu, nhập sai hoặc ngại thay đổi.",
  },
];
const PREP: Item[] = [
  {
    icon: <ClipboardList />,
    t: "Đánh giá hiện trạng hệ thống",
    d: "Rà soát chức năng, luồng dữ liệu, điểm tích hợp và quy tắc nghiệp vụ đang vận hành.",
  },
  {
    icon: <Eraser />,
    t: "Làm sạch và lập kế hoạch di chuyển dữ liệu",
    d: "Chuẩn hóa, loại trùng lặp, lập quy tắc ánh xạ, sao lưu đầy đủ, chạy thử đối soát.",
  },
  {
    icon: <Route />,
    t: "Chọn chiến lược và phương án dự phòng",
    d: "Chuyển từng phần, chạy song song hoặc theo giai đoạn; có phương án quay lui (rollback).",
  },
  {
    icon: <FlaskConical />,
    t: "Kiểm thử toàn diện trước khi vận hành",
    d: "Chức năng, tải/hiệu năng, bảo mật và UAT bằng dữ liệu sát thực tế.",
  },
  {
    icon: <GraduationCap />,
    t: "Đào tạo và truyền thông nội bộ",
    d: "Thông báo sớm, tài liệu ngắn gọn, đào tạo theo nhóm, có đội hỗ trợ trực tiếp lúc đầu.",
  },
];
function List({ items }: { items: Item[] }) {
  return (
    <div className="flex flex-col gap-3.5">
      {items.map((it, k) => (
        <R key={it.t} i={k * 0.8} y={16}>
          <div className="island flex items-center gap-5 px-6 py-[18px]">
            <IconBox>{it.icon}</IconBox>
            <div className="min-w-0">
              <div className="h-card !text-[24px]">{it.t}</div>
              <p className="p-small mt-1 !text-[19px]">{it.d}</p>
            </div>
          </div>
        </R>
      ))}{" "}
    </div>
  );
}
export function Prep() {
  const { goTo } = useDeck();
  const [tab, setTab] = useState("goal");
  return (
    <Frame
      section="01 · Tổng quan · 1.3 – 1.5"
      title={
        <>
          Mục tiêu, khó khăn và <Hl>chuẩn bị</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[1080px_1fr] gap-10">
        <R i={2}>
          <Tabs value={tab} onValueChange={setTab}>
            <TabsList>
              <TabsTrigger value="goal">1.3 Mục tiêu</TabsTrigger>
              <TabsTrigger value="pain">1.4 Khó khăn</TabsTrigger>
              <TabsTrigger value="prep">1.5 Chuẩn bị</TabsTrigger>
            </TabsList>
            <div className="mt-6">
              <TabsContent value="goal">
                <List items={GOALS} />
              </TabsContent>
              <TabsContent value="pain">
                <List items={PAINS} />
              </TabsContent>
              <TabsContent value="prep">
                <List items={PREP} />
              </TabsContent>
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
          <R i={4}>
            <div className="island island-tint p-7">
              <Label>Chiến lược triển khai (1.5)</Label>
              <p className="p-small mt-2 !text-[20px]">
                Chọn cách chuyển đổi phù hợp rồi mới bắt tay vào làm, luôn kèm
                phương án quay lui.{" "}
              </p>
              <div className="mt-5 flex flex-col gap-2.5">
                {[
                  ["Chuyển đổi song song", 5],
                  ["Chuyển đổi từng giai đoạn", 6],
                  ["Chuyển đổi thí điểm", 9],
                ].map(([n, to]) => (
                  <button
                    key={n as string}
                    onClick={() => goTo(to as number)}
                    className="group flex items-center justify-between rounded-xl bg-card px-5 py-3.5 text-left text-[21px] font-medium ring-1 ring-border transition-colors hover:bg-foreground hover:text-background"
                  >
                    {n}{" "}
                    <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                  </button>
                ))}{" "}
              </div>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
