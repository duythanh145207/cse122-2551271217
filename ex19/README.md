# Bài 19 – Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Trang giới thiệu đồi cát Mũi Né (Phan Thiết, Bình Thuận) với bố cục 2 cột:
ảnh bên trái, tiêu đề và nội dung bên phải. Bài chỉ dùng HTML và CSS.

- Khung `.bai-viet` rộng 880px, `display: grid` với `grid-template-columns: 300px 1fr`
  và `gap: 28px`.
- Ảnh đồi cát rộng 100% cột, bo góc 8px, có `box-shadow`.
- Tiêu đề `<h1>` màu vàng đồng `#C9A227`, cỡ 28px, `text-shadow` kép tạo cảm giác nổi khối.
- Khung nội dung viền nét đứt `2px dashed #E07B00`, bo góc 8px, `padding: 20px`.
- Hai địa danh Phan Thiết (lần đầu) và Hòn Rơm in đậm màu đỏ `#C62828`
  bằng `<span class="nhan-do">`.
- Hỗ trợ responsive (dưới 720px chuyển về 1 cột) và chế độ tối (dark mode).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Không cần cài đặt thêm, chỉ cần trình duyệt hiện đại.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex19
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex19/`

## Cấu trúc thư mục

```
ex19/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   └── muine.jpg    # ảnh đồi cát Mũi Né
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
