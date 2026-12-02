"""Tạo file PPTX cho bài thuyết trình Nhóm 7 (chữ lớn, ít nội dung).
Chạy: python3 pptx/build_pptx.py
"""
import os
from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
IMG = os.path.join(ROOT, "public", "images")
VID = os.path.join(ROOT, "public", "videos")
OUT = os.path.join(HERE, "Nhom7_ChuyenDoiHeThong.pptx")

BRAND = RGBColor(0xE7, 0x20, 0x23)
DEEP = RGBColor(0xA8, 0x14, 0x1A)
DARK = RGBColor(0x11, 0x11, 0x11)
GRAY = RGBColor(0x4B, 0x4B, 0x4B)
CARD = RGBColor(0xF2, 0xF2, 0xF2)
TINT = RGBColor(0xFD, 0xEA, 0xEA)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
GREEN = RGBColor(0x15, 0x80, 0x3D)
FONT = "Arial"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
BLANK = prs.slide_layouts[6]
W, H = 13.333, 7.5


def new_slide(dark=False):
    s = prs.slides.add_slide(BLANK)
    bg = s.background.fill
    bg.solid()
    bg.fore_color.rgb = BRAND if dark else WHITE
    return s


def rect(s, x, y, w, h, fill=None, line=None, shape=MSO_SHAPE.ROUNDED_RECTANGLE, radius=0.12, lw=1.5):
    sh = s.shapes.add_shape(shape, Inches(x), Inches(y), Inches(w), Inches(h))
    if shape == MSO_SHAPE.ROUNDED_RECTANGLE:
        sh.adjustments[0] = radius
    if fill is None:
        sh.fill.background()
    else:
        sh.fill.solid()
        sh.fill.fore_color.rgb = fill
    if line is None:
        sh.line.fill.background()
    else:
        sh.line.color.rgb = line
        sh.line.width = Pt(lw)
    sh.shadow.inherit = False
    return sh


def text(s, x, y, w, h, paras, size=28, color=DARK, bold=False, align=PP_ALIGN.LEFT,
         anchor=MSO_ANCHOR.MIDDLE, shape=None, margin=0.1, spacing=None):
    """paras: str | list of (str | list of runs); run = (text, {size,color,bold})"""
    sh = shape or s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = sh.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = Inches(margin)
    tf.margin_top = tf.margin_bottom = Inches(0.05)
    if isinstance(paras, str):
        paras = [paras]
    for i, p in enumerate(paras):
        para = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        para.alignment = align
        if spacing:
            para.space_after = Pt(spacing)
        runs = p if isinstance(p, list) else [(p, {})]
        for t, o in runs:
            r = para.add_run()
            r.text = t
            f = r.font
            f.name = FONT
            f.size = Pt(o.get("size", size))
            f.bold = o.get("bold", bold)
            f.color.rgb = o.get("color", color)
    return sh


def card(s, x, y, w, h, paras, fill=CARD, line=None, size=28, color=DARK, bold=False,
         align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE, margin=0.2):
    sh = rect(s, x, y, w, h, fill, line)
    text(s, x, y, w, h, paras, size=size, color=color, bold=bold, align=align,
         anchor=anchor, shape=sh, margin=margin)
    return sh


def num(s, x, y, n, d=0.8, size=32, fill=BRAND, color=WHITE):
    sh = rect(s, x, y, d, d, fill, None, shape=MSO_SHAPE.OVAL)
    text(s, x, y, d, d, str(n), size=size, color=color, bold=True, align=PP_ALIGN.CENTER,
         shape=sh, margin=0)
    return sh


def arrow(s, x, y, w=0.5, h=0.5, color=BRAND):
    sh = rect(s, x, y, w, h, color, None, shape=MSO_SHAPE.RIGHT_ARROW)
    return sh


def header(s, tag, title_runs):
    rect(s, 0, 0, W, 0.14, BRAND, None, shape=MSO_SHAPE.RECTANGLE)
    text(s, 0.6, 0.3, 12, 0.4, tag.upper(), size=22, color=BRAND, bold=True)
    text(s, 0.6, 0.7, 12.2, 1.0, [title_runs], size=42, bold=True, anchor=MSO_ANCHOR.MIDDLE)


def hl(t):
    return (t, {"color": BRAND})


def pt(t):
    return (t, {})


def bullets(s, x, y, w, h, items, kind="pro", size=28, gap=10):
    col = GREEN if kind == "pro" else BRAND
    paras = [[("●  ", {"color": col, "size": size - 8}), (t, {})] for t in items]
    text(s, x, y, w, h, paras, size=size, anchor=MSO_ANCHOR.TOP, spacing=gap)


def pros_cons(s, pros, cons, y=1.95, h=3.9, size=28):
    card(s, 0.6, y, 5.95, h, "", fill=TINT)
    text(s, 0.85, y + 0.15, 5.4, 0.6, "Ưu điểm", size=32, color=GREEN, bold=True)
    bullets(s, 0.85, y + 0.85, 5.5, h - 1.0, pros, "pro", size)
    card(s, 6.8, y, 5.95, h, "", fill=CARD)
    text(s, 7.05, y + 0.15, 5.4, 0.6, "Nhược điểm", size=32, color=BRAND, bold=True)
    bullets(s, 7.05, y + 0.85, 5.5, h - 1.0, cons, "con", size)


def footer_note(s, runs, y=6.1, h=1.0, fill=BRAND, color=WHITE, size=30):
    sh = rect(s, 0.6, y, 12.15, h, fill)
    text(s, 0.6, y, 12.15, h, [runs], size=size, color=color, bold=True, align=PP_ALIGN.CENTER,
         shape=sh)


def steps_row(s, steps, y, h=1.9, x0=0.6, total=12.15, size=28, desc=24):
    n = len(steps)
    gap = 0.3
    w = (total - gap * (n - 1)) / n
    for k, (t, d) in enumerate(steps):
        x = x0 + k * (w + gap)
        rect(s, x, y, w, h, CARD)
        num(s, x + 0.2, y + 0.2, k + 1, d=0.7, size=26)
        text(s, x + 0.05, y + 0.95, w - 0.1, h - 1.0,
             [[(t, {"bold": True, "size": size})]] + ([[(d, {"size": desc, "color": GRAY})]] if d else []),
             anchor=MSO_ANCHOR.TOP, margin=0.15)


# ───────── 1 · Bìa ─────────
s = new_slide(dark=True)
text(s, 0.8, 0.6, 12, 0.5, "TIỂU LUẬN TIN HỌC  ·  NHÓM 7  ·  CHỦ ĐỀ 14", size=22, color=WHITE, bold=True)
text(s, 0.8, 1.2, 12, 3.6,
     [[("Chuyển đổi", {})], [("hệ thống cũ", {})], [("sang mới", {"color": RGBColor(0xFF, 0xE0, 0x8A)})]],
     size=72, color=WHITE, bold=True, anchor=MSO_ANCHOR.MIDDLE)
text(s, 0.8, 4.95, 12, 0.7, "Trực tiếp · Song song · Từng giai đoạn · Thí điểm", size=32, color=WHITE)
c = rect(s, 0.8, 5.95, 6.6, 1.1, WHITE)
text(s, 0.8, 5.95, 6.6, 1.1,
     [[("Nhóm trưởng: ", {"size": 24, "color": GRAY}), ("Trần Lê Phú Quý", {"bold": True, "size": 32, "color": BRAND})],
      [("26722791", {"size": 24, "color": GRAY})]],
     shape=c, margin=0.3)

# ───────── 2 · Thành viên ─────────
s = new_slide()
header(s, "Mở đầu", [pt("Thành viên "), hl("Nhóm 7")])
MEM = [
    ("Trần Lê Phú Quý", "26722791", True),
    ("Lê Huy Quang", "26721341", False),
    ("Nguyễn Ngọc Quí", "26715171", False),
    ("Quách Ngọc Như Quỳnh", "26719421", False),
    ("Huỳnh Lê Hữu Tài", "26720071", False),
    ("Trần Hữu Tài", "26721361", False),
    ("La Hoài Tấn", "26722431", False),
    ("Ngô Thị Bảo Thi", "26723511", False),
    ("Nguyễn Chất Thiện", "26715361", False),
    ("Ngô Thị Thoa", "26714371", False),
]
for k, (n, i, lead) in enumerate(MEM):
    col, row = k // 5, k % 5
    x = 0.6 + col * 6.2
    y = 1.85 + row * 1.02
    sh = rect(s, x, y, 5.95, 0.92, BRAND if lead else CARD)
    fg = WHITE if lead else DARK
    text(s, x + 0.9, y, 5.0, 0.92,
         [[(n, {"bold": True, "size": 28, "color": fg})],
          [(i, {"size": 22, "color": WHITE if lead else GRAY})]],
         margin=0.05)
    text(s, x + 0.1, y, 0.8, 0.92, f"{k+1:02d}", size=28, bold=True, color=WHITE if lead else BRAND, align=PP_ALIGN.CENTER)
text(s, 0.6, 7.0, 12, 0.4, "01 = Nhóm trưởng", size=22, color=GRAY)

# ───────── 3 · Mục lục ─────────
s = new_slide()
header(s, "Mục lục", [pt("Nội dung bài thuyết trình")])
AG = [
    ("Tổng quan chuyển đổi", "Khái niệm, mục tiêu"),
    ("Chuyển đổi trực tiếp", "Tắt cũ, bật mới"),
    ("Chuyển đổi song song", "Chạy cả hai hệ thống"),
    ("Chuyển đổi từng giai đoạn", "Quy trình 6 bước"),
    ("Chuyển đổi thí điểm", "Thử ở phạm vi nhỏ"),
    ("Di chuyển dữ liệu", "Quy trình ETL"),
    ("Rủi ro, kiểm thử, dự phòng", "Sao lưu, đào tạo"),
]
for k, (t_, d) in enumerate(AG):
    y = 1.8 + k * 0.76
    rect(s, 0.6, y, 12.15, 0.66, TINT if k % 2 == 0 else CARD)
    num(s, 0.7, y + 0.0, k + 1, d=0.66, size=26)
    text(s, 1.55, y, 6.6, 0.66, t_, size=32, bold=True)
    text(s, 8.0, y, 4.7, 0.66, d, size=24, color=GRAY, align=PP_ALIGN.RIGHT)

# ───────── 4 · Video ─────────
s = new_slide()
header(s, "Mở đầu", [pt("Video "), hl("mở bài")])
poster = os.path.join(VID, "intro-poster.jpg")
vw = 9.6
vh = vw * 9 / 16
s.shapes.add_movie(os.path.join(VID, "intro.mp4"), Inches((W - vw) / 2), Inches(1.75),
                   Inches(vw), Inches(vh), poster_frame_image=poster, mime_type="video/mp4")

# ───────── 5 · Khái niệm + lý do ─────────
s = new_slide()
header(s, "01 · Tổng quan", [pt("Vì sao phải "), hl("chuyển đổi?")])
card(s, 0.6, 1.95, 4.6, 1.6, [[("Hệ thống cũ", {"bold": True, "size": 34})], [("Lạc hậu, khó bảo trì", {"size": 24, "color": GRAY})]], fill=CARD)
arrow(s, 5.4, 2.4, 0.9, 0.7)
card(s, 6.5, 1.95, 6.25, 1.6, [[("Hệ thống mới", {"bold": True, "size": 34, "color": WHITE})], [("Hiện đại, an toàn, dễ mở rộng", {"size": 24, "color": WHITE})]], fill=BRAND)
text(s, 0.6, 3.75, 12, 0.6, "Lý do cần chuyển đổi", size=30, color=BRAND, bold=True)
for k, t in enumerate(["Công nghệ lỗi thời", "Chi phí bảo trì cao", "Khó tích hợp", "Nghiệp vụ thay đổi"]):
    x = 0.6 + (k % 2) * 6.2
    y = 4.5 + (k // 2) * 1.2
    card(s, x, y, 5.95, 1.05, t, fill=TINT, size=30, bold=True)

# ───────── 6 · Mục tiêu / khó khăn / chuẩn bị ─────────
s = new_slide()
header(s, "01 · Tổng quan", [pt("Mục tiêu, khó khăn, "), hl("chuẩn bị")])
COLS = [
    ("Mục tiêu", GREEN, ["Hiệu năng ổn định", "Bảo mật, tuân thủ", "Tối ưu chi phí", "Dễ dùng hơn"]),
    ("Khó khăn", BRAND, ["Mất, sai dữ liệu", "Gián đoạn hoạt động", "Chi phí phát sinh", "Người dùng chưa quen"]),
    ("Chuẩn bị", DARK, ["Đánh giá hiện trạng", "Làm sạch dữ liệu", "Chọn chiến lược", "Kiểm thử, đào tạo"]),
]
for k, (t, col, items) in enumerate(COLS):
    x = 0.6 + k * 4.1
    card(s, x, 1.95, 3.95, 0.95, t, fill=col, color=WHITE, size=32, bold=True)
    for j, it in enumerate(items):
        card(s, x, 3.05 + j * 1.0, 3.95, 0.88, it, fill=CARD, size=26, bold=True)

# ───────── 7 · Trực tiếp: quy trình ─────────
s = new_slide()
header(s, "02 · Chuyển đổi trực tiếp", [pt("Tắt cũ, bật mới "), hl("cùng lúc")])
card(s, 0.6, 1.95, 4.6, 1.3, "Hệ thống cũ", fill=CARD, size=32, bold=True)
text(s, 5.2, 1.95, 2.9, 1.3, [[("thời điểm chuyển", {"size": 24, "color": BRAND, "bold": True})]], align=PP_ALIGN.CENTER)
arrow(s, 5.85, 2.9, 1.6, 0.35)
card(s, 8.15, 1.95, 4.6, 1.3, "Hệ thống mới", fill=BRAND, color=WHITE, size=32, bold=True)
text(s, 0.6, 3.5, 12, 0.6, "Quy trình 4 bước", size=30, color=BRAND, bold=True)
steps_row(s, [("Chuẩn bị", "Kiểm thử, đào tạo"), ("Sao lưu, tắt cũ", ""), ("Chuyển dữ liệu", ""), ("Mở chính thức", "")], y=4.25, h=2.6, size=30)

# ───────── 8 · Trực tiếp: ưu nhược ─────────
s = new_slide()
header(s, "02 · Chuyển đổi trực tiếp", [pt("Nhanh và rẻ, nhưng "), hl("rủi ro cao nhất")])
pros_cons(s,
          ["Tiết kiệm chi phí", "Chuyển đổi nhanh gọn", "Không cần đối chiếu"],
          ["Khó quay lại khi lỗi nặng", "Áp lực lớn cho kỹ thuật", "Người dùng lúng túng"],
          y=1.95, h=3.9)
footer_note(s, [("Rủi ro: CAO  ·  Hợp khi: hệ thống cũ hỏng, quy mô nhỏ", {})], size=30)

# ───────── 9 · Song song ─────────
s = new_slide()
header(s, "03 · Chuyển đổi song song", [pt("Chạy "), hl("song song"), pt(", đối chiếu rồi tắt cũ")])
P3 = [("Đưa hệ thống mới vào", CARD, DARK), ("Chạy song song, đối chiếu", BRAND, WHITE), ("Tắt hệ thống cũ", CARD, DARK)]
for k, (t, f, c) in enumerate(P3):
    x = 0.6 + k * 4.2
    card(s, x, 1.95, 3.75, 1.35, t, fill=f, color=c, size=28, bold=True)
    if k < 2:
        arrow(s, x + 3.8, 2.4, 0.4, 0.45)
pros_cons(s,
          ["An toàn, không gián đoạn", "Phát hiện lỗi nhờ đối chiếu", "Có thời gian làm quen"],
          ["Chi phí cao", "Nhập liệu, đối soát 2 lần", "Kéo dài thời gian"],
          y=3.55, h=3.4, size=26)

# ───────── 10 · Từng giai đoạn: quy trình ─────────
s = new_slide()
header(s, "04 · Chuyển đổi từng giai đoạn", [pt("Chuyển "), hl("từng phần"), pt(", không cùng lúc")])
text(s, 0.6, 1.8, 12.1, 0.7, "Chuyển theo module. Phần chưa chuyển vẫn chạy hệ thống cũ.", size=26, color=GRAY)
ST = [("Lập kế hoạch", "Phạm vi, thứ tự"), ("Chuẩn bị", "Dữ liệu, đào tạo"), ("Chuyển một phần", "Module đầu tiên"),
      ("Kiểm tra", "Xử lý lỗi"), ("Chuyển phần tiếp", "Lặp từng module"), ("Hoàn tất", "Ngừng hệ thống cũ")]
for k, (t, d) in enumerate(ST):
    col, row = k % 3, k // 3
    x = 0.6 + col * 4.1
    y = 2.6 + row * 2.2
    rect(s, x, y, 3.95, 2.0, CARD if k != 5 else TINT)
    num(s, x + 0.25, y + 0.25, k + 1, d=0.75, size=28)
    text(s, x + 1.1, y + 0.1, 2.8, 1.8,
         [[(t, {"bold": True, "size": 28})], [(d, {"size": 24, "color": GRAY})]], margin=0.05)

# ───────── 11 · Từng giai đoạn: ưu nhược ─────────
s = new_slide()
header(s, "04 · Chuyển đổi từng giai đoạn", [pt("Giảm rủi ro, đổi lại "), hl("tốn thời gian")])
pros_cons(s,
          ["Rủi ro nhỏ mỗi giai đoạn", "Ít gián đoạn", "Dễ kiểm tra, sửa lỗi"],
          ["Thời gian triển khai dài", "Chi phí cao, phức tạp", "Dễ lệch, trùng dữ liệu"],
          y=1.95, h=3.9)
footer_note(s, [("Hợp khi: tổ chức lớn, module tách được", {})], size=28)

# ───────── 12 · Từng giai đoạn: ví dụ siêu thị ─────────
s = new_slide()
header(s, "04 · Chuyển đổi từng giai đoạn", [pt("Ví dụ: "), hl("siêu thị"), pt(", 4 giai đoạn")])
SM = [("Quản lý kho", "Kiểm tra tồn kho"), ("Bán hàng", "Kiểm tra giao dịch"), ("Nhân viên", "Module nhân sự"), ("Kế toán, báo cáo", "Kiểm tra tổng thể")]
steps_row(s, SM, y=1.95, h=2.65, size=28, desc=24)
text(s, 0.6, 4.7, 12, 0.6, "Giúp khoanh vùng sự cố, nhưng không loại bỏ rủi ro", size=28, color=BRAND, bold=True)
RK = [("Lỗi module mới", "Kiểm thử"), ("Mất, sai dữ liệu", "Sao lưu"), ("Gián đoạn nghiệp vụ", "Quay lại cũ")]
for k, (a, b) in enumerate(RK):
    x = 0.6 + k * 4.1
    rect(s, x, 5.45, 3.95, 1.5, TINT)
    text(s, x, 5.45, 3.95, 1.5,
         [[(a, {"bold": True, "size": 26})], [("→ " + b, {"size": 24, "color": BRAND, "bold": True})]],
         align=PP_ALIGN.CENTER)

# ───────── 13 · Thí điểm ─────────
s = new_slide()
header(s, "05 · Chuyển đổi thí điểm", [pt("Thử ở "), hl("phạm vi nhỏ"), pt(", sửa lỗi rồi mở rộng")])
for k, (t, f, c) in enumerate([("Thử ở phạm vi nhỏ", CARD, DARK), ("Khắc phục vấn đề", CARD, DARK), ("Mở rộng", BRAND, WHITE)]):
    x = 0.6 + k * 4.2
    card(s, x, 1.95, 3.75, 1.2, t, fill=f, color=c, size=28, bold=True)
    if k < 2:
        arrow(s, x + 3.8, 2.3, 0.4, 0.45)
rect(s, 0.6, 3.45, 5.95, 3.5, TINT)
text(s, 0.85, 3.55, 5.4, 0.7, "Cách chọn nơi thử", size=32, color=BRAND, bold=True)
bullets(s, 0.85, 4.35, 5.5, 2.5, ["Giống người dùng thật", "Nhiều loại công việc", "Khối lượng vừa phải"], "con", 28)
rect(s, 6.8, 3.45, 5.95, 3.5, CARD)
text(s, 7.05, 3.55, 5.4, 0.7, "Đánh giá kết quả", size=32, color=BRAND, bold=True)
bullets(s, 7.05, 4.35, 5.5, 2.5, ["Trước: khảo sát hiện trạng", "Trong: theo dõi liên tục", "Sau: lấy ý kiến, báo cáo"], "con", 28)

# ───────── 14 · Thí điểm: lỗi ─────────
s = new_slide()
header(s, "05 · Chuyển đổi thí điểm", [pt("Phát hiện, sửa lỗi "), hl("trước khi mở rộng")])
for k, t in enumerate(["Phát hiện lỗi", "Sửa lỗi", "Kiểm tra lại"]):
    x = 0.6 + k * 4.2
    card(s, x, 1.95, 3.75, 1.2, t, fill=BRAND if k == 1 else CARD, color=WHITE if k == 1 else DARK, size=30, bold=True)
    if k < 2:
        arrow(s, x + 3.8, 2.3, 0.4, 0.45)
pros_cons(s,
          ["Thu hẹp phạm vi ảnh hưởng", "Hỗ trợ tập trung ít người", "Sửa lỗi trước khi mở rộng"],
          ["Mất thêm thời gian", "Thử quá nhiều dễ kéo dài"],
          y=3.45, h=3.5, size=26)

# ───────── 15 · ETL ─────────
s = new_slide()
header(s, "06 · Di chuyển dữ liệu", [pt("Dữ liệu "), hl("đầy đủ, chính xác, nhất quán")])
DS = ["Xác định phạm vi", "Sao lưu, làm sạch", "Ánh xạ, chuyển đổi", "Nạp dữ liệu", "Kiểm tra, vận hành"]
for k, t in enumerate(DS):
    y = 1.95 + k * 1.0
    rect(s, 0.6, y, 7.2, 0.88, CARD)
    num(s, 0.7, y + 0.08, k + 1, d=0.72, size=26)
    text(s, 1.6, y, 6.1, 0.88, t, size=30, bold=True)
rect(s, 8.1, 1.95, 4.65, 4.88, WHITE, CARD, lw=2)
s.shapes.add_picture(os.path.join(IMG, "etl.jpg"), Inches(8.25), Inches(2.1), width=Inches(4.35))
card(s, 8.1, 5.95, 4.65, 0.88, "Extract · Transform · Load", fill=BRAND, color=WHITE, size=24, bold=True)

# ───────── 16 · Dữ liệu: vấn đề ─────────
s = new_slide()
header(s, "06 · Di chuyển dữ liệu", [pt("Vấn đề thường gặp và "), hl("kiểm tra dữ liệu")])
rect(s, 0.6, 1.95, 7.2, 0.8, BRAND)
text(s, 0.6, 1.95, 3.6, 0.8, "Vấn đề", size=28, color=WHITE, bold=True, align=PP_ALIGN.CENTER)
text(s, 4.2, 1.95, 3.6, 0.8, "Biện pháp", size=28, color=WHITE, bold=True, align=PP_ALIGN.CENTER)
TB = [("Khác cấu trúc bảng", "Bảng ánh xạ"), ("Khác kiểu dữ liệu", "Quy tắc chuyển đổi"),
      ("Sai mã định danh", "Bảng đối chiếu ID"), ("Trùng, thiếu dữ liệu", "Làm sạch")]
for k, (a, b) in enumerate(TB):
    y = 2.85 + k * 1.0
    rect(s, 0.6, y, 7.2, 0.9, CARD if k % 2 == 0 else TINT)
    text(s, 0.6, y, 3.6, 0.9, a, size=24, bold=True, margin=0.2)
    text(s, 4.2, y, 3.6, 0.9, b, size=24, margin=0.2)
rect(s, 8.1, 1.95, 4.65, 4.9, TINT)
text(s, 8.3, 2.05, 4.3, 0.7, "Cách kiểm tra", size=32, color=BRAND, bold=True)
bullets(s, 8.3, 2.95, 4.35, 3.8, ["Đối chiếu số bản ghi", "Kiểm tra khóa, dữ liệu mẫu", "Lưu nhật ký, có phương án khôi phục"], "con", 26, gap=14)

# ───────── 17 · Rủi ro + kiểm thử ─────────
s = new_slide()
header(s, "07 · Rủi ro và kiểm thử", [pt("Nhận diện "), hl("rủi ro"), pt(", kiểm thử trước triển khai")])
text(s, 0.6, 1.8, 6, 0.6, "Rủi ro chính", size=32, color=BRAND, bold=True)
for k, t in enumerate(["Mất, sai dữ liệu", "Lỗi phần mềm", "Không đạt kỳ vọng", "Gián đoạn hoạt động", "Người dùng chưa quen"]):
    card(s, 0.6, 2.5 + k * 0.88, 5.95, 0.78, t, fill=CARD, size=26, bold=True, align=PP_ALIGN.LEFT, margin=0.3)
text(s, 6.8, 1.8, 6, 0.6, "Các loại kiểm thử", size=32, color=BRAND, bold=True)
for k, (t, d) in enumerate([("Data Migration", "Dữ liệu chính xác"), ("Functional", "Tính năng, kết nối"),
                            ("Performance", "Tốc độ, chịu tải"), ("UAT", "Nghiệp vụ dùng thử")]):
    x = 6.8 + (k % 2) * 3.05
    y = 2.5 + (k // 2) * 2.2
    rect(s, x, y, 2.9, 2.0, TINT)
    text(s, x, y, 2.9, 2.0, [[(t, {"bold": True, "size": 26})], [(d, {"size": 24, "color": GRAY})]],
         align=PP_ALIGN.CENTER)

# ───────── 18 · Sao lưu, đào tạo, dự phòng ─────────
s = new_slide()
header(s, "07 · Sao lưu, đào tạo, dự phòng", [pt("Sao lưu chắc, đào tạo kỹ, "), hl("dự phòng rõ")])
for k, (n, t, d) in enumerate([("7.3", "Sao lưu", "Backup đầy đủ,\nthử khôi phục"),
                               ("7.4", "Đào tạo", "Theo nhóm,\ncó Helpdesk"),
                               ("7.5", "Dự phòng", "Rollback,\nchạy song song")]):
    x = 0.6 + k * 4.1
    rect(s, x, 1.95, 3.95, 3.3, TINT)
    text(s, x, 2.05, 3.95, 0.5, n, size=22, color=BRAND, bold=True, align=PP_ALIGN.CENTER)
    text(s, x, 2.55, 3.95, 0.9, t, size=40, bold=True, align=PP_ALIGN.CENTER)
    text(s, x, 3.5, 3.95, 1.6, d.split("\n"), size=26, color=GRAY, align=PP_ALIGN.CENTER)
sh = rect(s, 0.6, 5.55, 12.15, 1.45, BRAND)
text(s, 0.6, 5.55, 12.15, 1.45,
     [[("Chuyển đổi thành công nhờ đồng bộ", {"size": 34, "bold": True})],
      [("Công nghệ  +  Dữ liệu  +  Con người", {"size": 28, "color": RGBColor(0xFF, 0xE0, 0x8A), "bold": True})]],
     color=WHITE, align=PP_ALIGN.CENTER, shape=sh)

# ───────── 19 · Cảm ơn ─────────
s = new_slide(dark=True)
text(s, 0.8, 0.6, 12, 0.5, "KẾT THÚC BÀI TIỂU LUẬN", size=22, color=WHITE, bold=True)
text(s, 0.8, 1.4, 12, 3.2,
     [[("CẢM ƠN CÁC BẠN", {})], [("ĐÃ CHÚ Ý LẮNG NGHE", {"color": RGBColor(0xFF, 0xE0, 0x8A)})]],
     size=64, color=WHITE, bold=True)
c = rect(s, 0.8, 4.4, 11.7, 2.5, WHITE)
text(s, 0.8, 4.4, 11.7, 2.5,
     [[("Thuyết trình Nhóm 7", {})], [("Môn: Nhập môn Tin học", {})], [("Giảng viên: TS. Lê Nhật Duy", {})]],
     size=32, color=DARK, bold=True, shape=c, margin=0.5, spacing=6)

prs.save(OUT)
print("saved", OUT, len(prs.slides._sldIdLst), "slides")
