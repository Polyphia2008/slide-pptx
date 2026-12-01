"use client";
import { motion } from "motion/react";
import { Building2, Layers, PauseCircle, Split } from "lucide-react";
import { EASE, Frame, Hl, Num, R } from "../ui";
import { B, Bullet, Label, Table } from "../parts";
const STEPS = [
  {
    t: "Lập kế hoạch",
    d: "Xác định phạm vi, module/bộ phận cần chuyển, thứ tự, thời gian, nguồn lực và tiêu chí hoàn thành từng giai đoạn.",
  },
  {
    t: "Chuẩn bị",
    d: "Kiểm tra dữ liệu, cấu hình hệ thống mới, kết nối giữa các phần, sao lưu, đào tạo và lập phương án quay lại.",
  },
  {
    t: "Chuyển một phần",
    d: "Chọn chức năng hoặc bộ phận đầu tiên, chuyển dữ liệu cần thiết và đưa vào dùng trên hệ thống mới.",
  },
  {
    t: "Kiểm tra, đánh giá",
    d: "Theo dõi thực tế: dữ liệu, hiệu năng, kết nối với phần còn dùng hệ thống cũ; xử lý lỗi phát sinh.",
  },
  {
    t: "Chuyển phần tiếp theo",
    d: "Khi phần hiện tại đạt tiêu chí ổn định, chuyển module/bộ phận kế tiếp. Lặp lại kiểm tra sau mỗi lần chuyển.",
  },
  {
    t: "Hoàn tất",
    d: "Toàn bộ phần cần chuyển đã ổn định: xác nhận dữ liệu, quy trình rồi ngừng hệ thống cũ theo kế hoạch.",
  },
];
/* ── 07 · Khái niệm + quy trình ── */ export function PhasedProcess() {
  return (
    <Frame
      section="04 · Chuyển đổi từng giai đoạn (Phased Conversion)"
      title={
        <>
          Chuyển <Hl>từng phần</Hl>, không chuyển cả hệ thống cùng lúc{" "}
        </>
      }
    >
      <div className="flex h-full flex-col gap-7">
        <R i={2}>
          <div className="island island-tint grid grid-cols-[1fr_620px] items-center gap-10 px-9 py-7">
            <div>
              <Label>4.1 · Khái niệm</Label>
              <p className="p-body mt-2 !text-[21.5px]">
                Chuyển sang hệ thống mới theo{" "}
                <B>từng phần, chức năng, module hoặc bộ phận</B> trong một
                khoảng thời gian. Phần đã chuyển chạy trên hệ thống mới, phần
                chưa chuyển tiếp tục chạy trên hệ thống cũ, cho đến khi hoàn
                tất.{" "}
              </p>
            </div>
            <svg
              viewBox="0 0 620 90"
              className="w-full"
              role="img"
              aria-label="Các module được chuyển dần sang hệ thống mới"
            >
              {[0, 1, 2, 3].map((k) => (
                <g key={k}>
                  <rect
                    x={k * 158}
                    y="14"
                    width="140"
                    height="62"
                    rx="16"
                    className="fill-card stroke-foreground/25"
                    strokeWidth="1.6"
                  />
                  <motion.rect
                    x={k * 158}
                    y="14"
                    width="140"
                    height="62"
                    rx="16"
                    className="fill-brand"
                    initial={{ opacity: 0 }}
                    animate={{
                      opacity: k < 3 ? [0, 1, 1, 1, 0] : [0, 0, 0, 0, 0],
                    }}
                    transition={{
                      duration: 9,
                      times: [k * 0.2 + 0.05, k * 0.2 + 0.1, 0.78, 0.92, 1].map(
                        (v) => Math.min(v, 1),
                      ),
                      repeat: Infinity,
                      delay: 1,
                    }}
                  />
                  <text
                    x={k * 158 + 70}
                    y="52"
                    textAnchor="middle"
                    className="fill-foreground font-mono text-[17px] font-medium"
                  >
                    {"Module " + (k + 1)}{" "}
                  </text>
                </g>
              ))}{" "}
            </svg>
          </div>
        </R>
        <R i={3}>
          <Label>4.2 · Quy trình thực hiện (6 bước)</Label>
        </R>
        <div className="relative grid min-h-0 flex-1 grid-cols-3 grid-rows-2 gap-5">
          {STEPS.map((s, k) => (
            <R key={s.t} i={4 + k} className="h-full">
              <div className="island flex h-full flex-col p-7">
                <div className="flex items-center gap-4">
                  <Num n={k + 1} />
                  <div className="h-card !text-[27px]">{s.t}</div>
                </div>
                <p className="p-small mt-4 !text-[20px]">{s.d}</p>
                {k === 4 && (
                  <span className="chip chip-brand mt-auto self-start !text-[15px]">
                    Lặp lại cho từng module
                  </span>
                )}{" "}
              </div>
            </R>
          ))}{" "}
        </div>
      </div>
    </Frame>
  );
}
const SUIT = [
  {
    i: <Building2 />,
    t: "Tổ chức quy mô lớn",
    d: "Nhiều phòng ban, chi nhánh hoặc quy trình nghiệp vụ.",
  },
  {
    i: <Split />,
    t: "Nhiều module tách được",
    d: "Triển khai độc lập tương đối với nhau.",
  },
  {
    i: <PauseCircle />,
    t: "Cần hoạt động liên tục",
    d: "Không thuận tiện dừng toàn bộ hệ thống để chuyển.",
  },
  {
    i: <Layers />,
    t: "Muốn triển khai có kiểm soát",
    d: "Thử nghiệm, rút kinh nghiệm ở giai đoạn đầu rồi mở rộng.",
  },
];
/* ── 08 · Ưu / nhược + trường hợp phù hợp ── */ export function PhasedProsCons() {
  return (
    <Frame
      section="04 · Chuyển đổi từng giai đoạn · 4.3 và 4.5"
      title={
        <>
          Giảm rủi ro, đổi lại <Hl>tốn thời gian</Hl> và khó quản lý hơn{" "}
        </>
      }
    >
      <div className="flex h-full flex-col gap-6">
        <div className="grid flex-1 grid-cols-2 gap-6">
          <R i={2} className="h-full">
            <div className="island flex h-full flex-col p-8">
              <Label>Ưu điểm</Label>
              <ul className="mt-5 flex flex-1 flex-col justify-around gap-3">
                <Bullet>
                  Giảm rủi ro so với chuyển toàn bộ cùng lúc vì phạm vi thay đổi
                  mỗi giai đoạn nhỏ hơn.
                </Bullet>
                <Bullet>
                  Giảm gián đoạn: phần chưa chuyển vẫn dùng hệ thống cũ.
                </Bullet>
                <Bullet>
                  Dễ kiểm tra, đánh giá và sửa lỗi theo từng phần trước khi mở
                  rộng.
                </Bullet>
                <Bullet>
                  Người dùng có thời gian làm quen, được đào tạo và thích nghi
                  dần.
                </Bullet>
              </ul>
            </div>
          </R>
          <R i={3} className="h-full">
            <div className="island flex h-full flex-col p-8">
              <Label>Nhược điểm</Label>
              <ul className="mt-5 flex flex-1 flex-col justify-around gap-3">
                <Bullet kind="con">
                  Thời gian triển khai dài do phải thực hiện, kiểm tra, nghiệm
                  thu nhiều giai đoạn.
                </Bullet>
                <Bullet kind="con">
                  Chi phí cao khi vận hành song song, đào tạo, hỗ trợ và bảo trì
                  hai hệ thống.
                </Bullet>
                <Bullet kind="con">
                  Quản lý phức tạp hơn khi hệ thống cũ và mới cùng hoạt động.
                </Bullet>
                <Bullet kind="con">
                  Nguy cơ sai lệch, trùng lặp dữ liệu; khó tích hợp nếu các
                  module phụ thuộc nhau.
                </Bullet>
                <Bullet kind="con">
                  Bị giới hạn nếu chức năng không thể tách rời các chức năng
                  khác.
                </Bullet>
              </ul>
            </div>
          </R>
        </div>
        <div>
          <R i={4}>
            <Label className="mb-3">4.5 · Trường hợp phù hợp</Label>
          </R>
          <div className="grid grid-cols-4 gap-5">
            {SUIT.map((s, k) => (
              <R key={s.t} i={5 + k}>
                <div className="island island-tint h-full p-6">
                  <div className="flex items-center gap-3 text-brand-deep dark:text-[#ff8c91] [&_svg]:size-7">
                    {s.i}{" "}
                    <span className="h-card !text-[22px] text-foreground">
                      {s.t}
                    </span>
                  </div>
                  <p className="p-small mt-2 !text-[18.5px]">{s.d}</p>
                </div>
              </R>
            ))}{" "}
          </div>
        </div>
      </div>
    </Frame>
  );
}
const STAGES = [
  { g: "Giai đoạn 1", t: "Quản lý kho", d: "Kiểm tra số liệu tồn kho." },
  {
    g: "Giai đoạn 2",
    t: "Bán hàng",
    d: "Kiểm tra giao dịch, kết nối với dữ liệu kho.",
  },
  { g: "Giai đoạn 3", t: "Quản lý nhân viên", d: "Chuyển module nhân sự." },
  { g: "Giai đoạn 4", t: "Kế toán, báo cáo", d: "Kiểm tra dữ liệu tổng thể." },
];
/* ── 09 · Kiểm soát rủi ro + ví dụ siêu thị ── */ export function PhasedRiskExample() {
  return (
    <Frame
      section="04 · Chuyển đổi từng giai đoạn · 4.4 và 4.5"
      title={
        <>
          Khoanh vùng sự cố, ví dụ <Hl>siêu thị</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[1000px_1fr] gap-8">
        <div className="flex flex-col gap-5">
          <R i={2}>
            <Label>4.4 · Khả năng kiểm soát rủi ro</Label>
            <p className="p-small mt-2 !text-[20px]">
              Chuyển theo giai đoạn giúp khoanh vùng sự cố và phát hiện sớm,
              nhưng <B>không loại bỏ rủi ro</B>. Mỗi giai đoạn cần tiêu chí đánh
              giá rõ ràng, chỉ chuyển tiếp khi dữ liệu và nghiệp vụ đã ổn
              định.{" "}
            </p>
          </R>
          <Table
            i={3}
            cols="300px 1fr"
            head={["Rủi ro có thể xảy ra", "Biện pháp kiểm soát"]}
            rows={[
              [
                "Lỗi khi đưa module mới vào hoạt động",
                "Kiểm thử trước triển khai; theo dõi sau khi đưa vào dùng; chỉ chuyển tiếp khi đạt tiêu chí nghiệm thu.",
              ],
              [
                "Mất hoặc sai lệch dữ liệu",
                "Sao lưu; đối chiếu dữ liệu trước và sau chuyển; kiểm tra tính đầy đủ và chính xác.",
              ],
              [
                "Gián đoạn nghiệp vụ",
                "Chuyển vào thời điểm phù hợp; duy trì phương án dự phòng và quy trình quay lại hệ thống cũ.",
              ],
              [
                "Lỗi tích hợp cũ – mới",
                "Kiểm tra giao tiếp, đồng bộ dữ liệu và các chức năng liên quan giữa hai hệ thống.",
              ],
              [
                "Người dùng thao tác sai, chưa quen",
                "Đào tạo, hướng dẫn, hỗ trợ giai đoạn đầu và thu thập phản hồi.",
              ],
            ]}
          />
        </div>
        <R i={4} className="h-full">
          <div className="island island-tint flex h-full flex-col p-8">
            <Label>Ví dụ minh họa</Label>
            <p className="p-small mt-2 !text-[20px]">
              Siêu thị thay hệ thống quản lý cũ, triển khai theo 4 giai đoạn
              thay vì một lần.{" "}
            </p>
            <div className="relative mt-6 flex flex-1 flex-col justify-between">
              <motion.div
                className="absolute top-6 bottom-6 left-[22px] w-[3px] origin-top rounded-full bg-brand/40"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 1.4, delay: 0.6, ease: EASE }}
              />
              {STAGES.map((s, k) => (
                <R key={s.g} i={5 + k} x={20} y={0}>
                  <div className="relative flex items-start gap-5">
                    <Num
                      n={k + 1}
                      className="relative z-10 !bg-brand text-white"
                    />
                    <div className="island flex-1 !rounded-2xl px-5 py-3.5">
                      <div className="label !text-[14px]">{s.g}</div>
                      <div className="h-card !text-[24px]">{s.t}</div>
                      <p className="p-small !text-[18.5px]">{s.d}</p>
                    </div>
                  </div>
                </R>
              ))}{" "}
            </div>
            <p className="p-small mt-5 !text-[18.5px]">
              Sau mỗi giai đoạn: đánh giá, xử lý lỗi, chỉ tiếp tục khi phần đã
              chuyển ổn định.{" "}
            </p>
          </div>
        </R>
      </div>
    </Frame>
  );
}
