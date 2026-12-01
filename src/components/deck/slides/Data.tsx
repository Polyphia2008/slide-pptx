"use client";
import { motion } from "motion/react";
import { ListChecks } from "lucide-react";
import { EASE, Frame, Hl, Num, R } from "../ui";
import { B, Bullet, Img, Label, Table } from "../parts";
/* ── 12 · Khái niệm + quy trình ── */ export function DataProcess() {
  return (
    <Frame
      section="06 · Chuyển đổi và di chuyển dữ liệu · 6.1 – 6.2"
      title={
        <>
          Di chuyển dữ liệu: <Hl>đầy đủ, chính xác, nhất quán</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[1fr_620px] gap-8">
        <div className="flex flex-col gap-6">
          <R i={2}>
            <div className="island island-tint p-8">
              <Label>6.1 · Khái niệm</Label>
              <p className="p-body mt-2 !text-[21.5px]">
                <B>Data Migration</B> là quá trình đưa dữ liệu từ hệ thống cũ
                sang hệ thống mới. Mục tiêu: dữ liệu được chuyển{" "}
                <B>đầy đủ, chính xác, nhất quán</B> và tiếp tục sử dụng được
                trên hệ thống mới.{" "}
              </p>
            </div>
          </R>
          <R i={3}>
            <Label>6.2 · Quy trình thực hiện (5 giai đoạn)</Label>
          </R>
          <div className="relative flex min-h-0 flex-1 flex-col justify-between">
            <motion.div
              className="absolute top-8 bottom-8 left-[22px] w-[3px] origin-top rounded-full bg-brand/35"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.3, delay: 0.5, ease: EASE }}
            />
            {[
              [
                "Xác định phạm vi",
                "Khảo sát dữ liệu, chọn dữ liệu cần chuyển, xác định mối liên hệ giữa các nhóm dữ liệu.",
              ],
              [
                "Sao lưu và làm sạch",
                "Sao lưu, thử khôi phục; loại bỏ trùng lặp, chuẩn hóa định dạng, xử lý dữ liệu thiếu hoặc không hợp lệ.",
              ],
              [
                "Ánh xạ và chuyển đổi",
                "Đối chiếu trường cũ – mới; chuyển kiểu dữ liệu, mã định danh, điều chỉnh cấu trúc khi cần.",
              ],
              [
                "Nạp dữ liệu",
                "Đưa dữ liệu đã xử lý vào hệ thống mới theo từng nhóm hoặc đợt; ghi lại kết quả và lỗi.",
              ],
              [
                "Kiểm tra và vận hành",
                "Đối chiếu dữ liệu, kiểm thử chức năng, sửa lỗi; chỉ dùng khi kết quả được xác nhận.",
              ],
            ].map(([t, d], k) => (
              <R key={t} i={4 + k * 0.8} x={18} y={0}>
                <div className="flex items-center gap-5">
                  <Num
                    n={k + 1}
                    className="relative z-10 !bg-brand text-white"
                  />
                  <div className="island flex-1 !rounded-2xl px-6 py-3.5">
                    <div className="h-card !text-[23px]">{t}</div>
                    <p className="p-small !text-[18.5px] !leading-[1.4]">{d}</p>
                  </div>
                </div>
              </R>
            ))}{" "}
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <R i={3}>
            <Img
              src="/images/etl.jpg"
              alt="Quy trình ETL: Extract, Transform, Load"
              w={1024}
              h={820}
              white
            />
          </R>
          <R i={5}>
            <div className="island island-tint p-6">
              <p className="p-small !text-[19.5px]">
                <B>Lưu ý:</B> có thể dùng quy trình <B>ETL</B> gồm Extract
                (trích xuất), Transform (chuyển đổi) và Load (nạp dữ liệu) để tổ
                chức quá trình di chuyển.{" "}
              </p>
            </div>
          </R>
        </div>
      </div>
    </Frame>
  );
}
/* ── 13 · Vấn đề thường gặp + kiểm tra + ví dụ ── */ export function DataIssues() {
  return (
    <Frame
      section="06 · Chuyển đổi và di chuyển dữ liệu · 6.3 – 6.5"
      title={
        <>
          Vấn đề thường gặp và cách <Hl>kiểm tra dữ liệu</Hl>
        </>
      }
    >
      <div className="grid h-full grid-cols-[1040px_1fr] gap-8">
        <div className="flex flex-col gap-5">
          <R i={2}>
            <Label>6.3 · Vấn đề thường gặp và cách khắc phục</Label>
          </R>
          <Table
            i={3}
            cols="300px 1fr"
            head={["Vấn đề", "Biện pháp"]}
            rows={[
              [
                "Khác tên trường, cấu trúc bảng",
                "Lập bảng ánh xạ; xác định trường/bảng tương ứng, tách hoặc gộp dữ liệu theo cấu trúc mới.",
              ],
              [
                "Khác kiểu và định dạng",
                "Thiết lập quy tắc chuyển đổi; kiểm tra ngày tháng, số, văn bản và mã hóa.",
              ],
              [
                "Sai mã định danh, liên kết",
                "Duy trì bảng đối chiếu ID; kiểm tra khóa chính, khóa ngoại và quan hệ giữa các bảng.",
              ],
              [
                "Dữ liệu trùng, thiếu hoặc lỗi thời",
                "Làm sạch dữ liệu; xác minh trước khi gộp, bổ sung hoặc loại bỏ.",
              ],
              [
                "Khác quy tắc nghiệp vụ",
                "Thống nhất quy tắc giữa các bên; xử lý riêng các bản ghi không đáp ứng điều kiện hệ thống mới.",
              ],
            ]}
          />
          <R i={5} className="min-h-0 flex-1">
            <div className="island h-full p-7">
              <div className="flex items-center gap-3">
                <ListChecks className="size-6 text-brand" />
                <Label>6.4 · Kiểm tra để tránh mất hoặc sai lệch</Label>
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-x-8 gap-y-3">
                <Bullet>
                  Đối chiếu số lượng bản ghi trước và sau khi chuyển.
                </Bullet>
                <Bullet>
                  Kiểm tra trường quan trọng, dữ liệu mẫu, giá trị tổng hợp.
                </Bullet>
                <Bullet>
                  Kiểm tra khóa chính, khóa ngoại, bản ghi trùng hoặc thiếu.
                </Bullet>
                <Bullet>
                  Lưu nhật ký chuyển đổi; thử trước, có phương án khôi phục.
                </Bullet>
              </ul>
            </div>
          </R>
        </div>
        <R i={4} className="h-full">
          <div className="island island-tint flex h-full flex-col p-8">
            <Label>6.5 · Ví dụ minh họa</Label>
            <p className="p-small mt-2 !text-[19.5px]">
              Hệ thống cũ lưu họ tên, ngày sinh, giới tính, địa chỉ trong{" "}
              <B>một bảng</B>. Hệ thống mới tách thành hai bảng.{" "}
            </p>
            <svg
              viewBox="0 0 540 400"
              className="mt-4 w-full flex-1"
              role="img"
              aria-label="Tách một bảng thành bảng Khách hàng và bảng Địa chỉ"
            >
              <rect
                x="0"
                y="40"
                width="190"
                height="230"
                rx="18"
                className="fill-card stroke-foreground/30"
                strokeWidth="1.6"
              />
              <rect
                x="0"
                y="40"
                width="190"
                height="42"
                rx="18"
                className="fill-foreground"
              />
              <rect
                x="0"
                y="62"
                width="190"
                height="20"
                className="fill-foreground"
              />
              <text
                x="95"
                y="68"
                textAnchor="middle"
                className="fill-background font-mono text-[15px]"
              >
                BẢNG CŨ
              </text>
              {["Họ tên", "Ngày sinh", "Giới tính", "Địa chỉ"].map((f, k) => (
                <text
                  key={f}
                  x="22"
                  y={116 + k * 42}
                  className="fill-foreground font-sans text-[18px]"
                >
                  {f}
                </text>
              ))}{" "}
              <motion.g
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9, duration: 0.6 }}
              >
                <path
                  d="M196 120 C260 120 270 70 330 70"
                  className="flow-dash fill-none stroke-brand"
                  strokeWidth="3"
                />
                <path
                  d="M196 200 C260 200 270 270 330 270"
                  className="flow-dash fill-none stroke-brand"
                  strokeWidth="3"
                />
              </motion.g>
              <motion.g
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.7, ease: EASE }}
              >
                <rect
                  x="330"
                  y="0"
                  width="210"
                  height="150"
                  rx="18"
                  className="fill-card stroke-brand"
                  strokeWidth="2"
                />
                <rect
                  x="330"
                  y="0"
                  width="210"
                  height="42"
                  rx="18"
                  className="fill-brand"
                />
                <rect
                  x="330"
                  y="22"
                  width="210"
                  height="20"
                  className="fill-brand"
                />
                <text
                  x="435"
                  y="28"
                  textAnchor="middle"
                  className="fill-white font-mono text-[15px]"
                >
                  KHÁCH HÀNG
                </text>
                {[
                  "Họ tên",
                  "Ngày sinh (đổi định dạng)",
                  "Giới tính (ánh xạ mã)",
                ].map((f, k) => (
                  <text
                    key={f}
                    x="346"
                    y={76 + k * 30}
                    className="fill-foreground font-sans text-[15.5px]"
                  >
                    {f}
                  </text>
                ))}{" "}
              </motion.g>
              <motion.g
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.5, duration: 0.7, ease: EASE }}
              >
                <rect
                  x="330"
                  y="220"
                  width="210"
                  height="120"
                  rx="18"
                  className="fill-card stroke-brand"
                  strokeWidth="2"
                />
                <rect
                  x="330"
                  y="220"
                  width="210"
                  height="42"
                  rx="18"
                  className="fill-brand"
                />
                <rect
                  x="330"
                  y="242"
                  width="210"
                  height="20"
                  className="fill-brand"
                />
                <text
                  x="435"
                  y="248"
                  textAnchor="middle"
                  className="fill-white font-mono text-[15px]"
                >
                  ĐỊA CHỈ
                </text>
                {["Địa chỉ đã tách", "Khóa liên kết khách hàng"].map((f, k) => (
                  <text
                    key={f}
                    x="346"
                    y={296 + k * 30}
                    className="fill-foreground font-sans text-[15.5px]"
                  >
                    {f}
                  </text>
                ))}{" "}
              </motion.g>
              <motion.path
                d="M525 150 V220"
                className="fill-none stroke-brand"
                strokeWidth="3"
                strokeDasharray="2 7"
                strokeLinecap="round"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 0.5 }}
              />
              <text
                x="270"
                y="392"
                textAnchor="middle"
                className="fill-muted-foreground font-sans text-[16px]"
              >
                Sau đó: đối chiếu số lượng, kiểm tra các mối liên kết{" "}
              </text>
            </svg>
          </div>
        </R>
      </div>
    </Frame>
  );
}
