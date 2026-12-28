# Bài 30 – Bảng điều khiển quản trị Admin Dashboard (Bootstrap 6)

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Giao diện "CSE.TLU Admin" toàn màn hình dựng bằng **Bootstrap 6.0.0-alpha.2** nạp từ
CDN jsDelivr (JS nạp dạng module), không dùng ảnh ngoài. Đây là bài tổng hợp cuối.

- Khung `.container-fluid.px-0 > .row.g-0.min-vh-100`: cao tối thiểu 100vh,
  sidebar dính sát vùng nội dung.
- Sidebar `aside.sidebar.bg-inverse.fg-white.p-5` rộng 230px (khai báo trong
  `css/style.css`), menu dọc `nav flex-column gap-1`; mục "Tổng quan" đang chọn
  (`active bg-primary`, `aria-current="page"`), các mục khác chữ trắng mờ `fg-opacity-50`.
- Nội dung `main.col.p-7`: thanh tiêu đề và nút "+ Thêm bài tập" (`btn-solid theme-primary btn-sm`).
- 4 thẻ chỉ số `row g-5` + `md:col-3` (từ 768px xếp 4 cột, dưới đó mỗi thẻ một hàng),
  mỗi thẻ có thanh `.progress` cao 6px (`--bs-progress-height: 6px`) và `progress-bar theme-*`.
- Khối "Tiến độ theo chương": `list-group list-group-flush` với 4 huy hiệu `badge theme-*`.
- Màn hình dưới 768px: sidebar trải rộng nằm trên nội dung, menu xếp ngang.
- Có thêm chế độ tối (`prefers-color-scheme: dark`).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Cần có Internet để trình duyệt tải Bootstrap từ CDN.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex30
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Thu nhỏ cửa sổ dưới 768px để xem bố cục di động.
3. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex30/`

## Cấu trúc thư mục

```
ex30/
├── index.html
├── README.md
├── css/
│   └── style.css
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
