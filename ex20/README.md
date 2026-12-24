# Bài 20 – Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Trang thử nghiệm 13 hiệu ứng ảnh bằng CSS3 Filter, Transform và bộ lọc SVG.
Bài chỉ dùng HTML và CSS, không có JavaScript: các nút là radio ẩn kết hợp
bộ chọn `:has(...:checked)`.

- Khung ảnh `.khung-anh` nền `#1c2226`, bo góc 12px, có ảnh `hoahong.gif` và dòng chữ
  nghiêng "Special For You" tô gradient vàng ánh kim bằng `background-clip: text`.
- Thanh điều khiển `.thanh-nut` gồm 13 nút: Gray, Xray, Invert, FlipH, FlipV, Glow,
  Shadow, Bold Shadow, DropShadow, Blur, Wave, Mask, Alpha.
- Mặc định chọn Gray. Nút đang chọn sáng màu xanh `#0d6efd`, ảnh đổi hiệu ứng
  có `transition` mượt.
- Wave dùng `<svg><filter id="song">` với `feTurbulence` và `feDisplacementMap`.

| Hiệu ứng | CSS |
|---|---|
| Gray | `grayscale(1)` |
| Xray | `invert(1) grayscale(1)` |
| Invert | `invert(1)` |
| FlipH / FlipV | `transform: scaleX(-1)` / `scaleY(-1)` |
| Glow | `drop-shadow(0 0 14px #ffd700)` |
| Shadow / Bold Shadow / DropShadow | `drop-shadow(...)` mềm, cứng, đổ xa |
| Blur | `blur(3px)` |
| Wave | `url(#song)` + `skewX(6deg)` |
| Mask | `contrast(1.8) brightness(0.85)` |
| Alpha | `opacity(0.4)` |

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Không cần cài đặt thêm, chỉ cần trình duyệt hiện đại hỗ trợ `:has()`
(Chrome 105+, Edge 105+, Safari 15.4+, Firefox 121+).

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex20
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Bấm từng nút để xem hiệu ứng tương ứng trên ảnh.
3. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex20/`

## Cấu trúc thư mục

```
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── hoahong.gif
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
