# Bài 29 – Bảng dữ liệu sinh viên & Phân trang (Bootstrap 6)

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Giao diện "Bảng kết quả học tập" dựng bằng **Bootstrap 6.0.0-alpha.2** nạp từ CDN
jsDelivr (JS nạp dạng module), không dùng ảnh ngoài.

- Khung `.container > .card.shadow-sm > .card-body.p-7`, nền trang `bg-1`.
- Thanh tiêu đề `d-flex justify-content-between align-items-center mb-5` gồm
  tiêu đề `h4` và huy hiệu học kỳ `badge badge-lg theme-primary`.
- Bảng `table table-striped table-hover align-middle` trong `.table-responsive`
  (thu nhỏ xuống 375px sẽ có thanh cuộn ngang). Đầu bảng dùng
  `<thead data-bs-theme="dark">` thay cho `.table-dark` đã bị bỏ ở Bootstrap 6.
- 5 sinh viên; trạng thái dùng huy hiệu `theme-success` ("Đạt") và
  `theme-warning` ("Thi lại").
- Phân trang `ul.pagination.justify-content-center.mb-0`: Trước, 1, 2, 3, Sau.
- Script module nhỏ: bấm số trang thì lớp `.active` chuyển theo; "Trước"/"Sau" đi lùi/tiến
  một trang và tự tắt ở trang đầu/cuối (cập nhật cả `aria-current`, `aria-disabled`).
- Có thêm chế độ tối (`prefers-color-scheme: dark`).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Cần có Internet để trình duyệt tải Bootstrap từ CDN.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex29
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Rê chuột lên các dòng để thấy hiệu ứng hover.
3. Bấm các nút 1, 2, 3, Trước, Sau để thử phân trang.
4. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex29/`

## Cấu trúc thư mục

```
ex29/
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
