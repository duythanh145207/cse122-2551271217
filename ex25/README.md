# Bài 25 – Trang du lịch với Bootstrap 6 (Navbar & Grid)

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Trang giới thiệu du lịch "CSE.TLU Travel" dựng bằng **Bootstrap 6.0.0-alpha.2**
nạp từ CDN jsDelivr (không tải thư viện về máy).

- Navbar `lg:navbar-expand bg-primary` với `data-bs-theme="dark"`:
  từ 1024px trở lên menu nằm ngang, dưới 1024px hiện nút hamburger
  mở menu dạng ngăn kéo (`<dialog class="drawer drawer-end">`).
- Khối giới thiệu: `p-7 mb-7 bg-white rounded-5 shadow-sm`.
- Lưới `row g-7` gồm 3 thẻ `md:col-4` (từ 768px trở lên 3 cột, dưới đó 1 cột),
  mỗi thẻ `card h-100` nên cao bằng nhau.
- Ảnh thẻ `.card-img-top` cao 180px, `object-fit: cover` (viết trong `css/style.css`).
- Chân trang nền đen chữ trắng.
- Bootstrap 6 yêu cầu nạp JS dạng module: `<script type="module" ...>`.
- Có thêm chế độ tối (`prefers-color-scheme: dark`).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Cần có Internet để trình duyệt tải Bootstrap từ CDN.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex25
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Thu nhỏ cửa sổ dưới 1024px, bấm nút hamburger để mở menu.
3. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex25/`

## Cấu trúc thư mục

```
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 3-thac-ban-gioc.jpg
│   └── 4-fansipan.jpg
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
