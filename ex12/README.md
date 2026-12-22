# Bài 12 – Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

Môn: CSE122 – Lập trình tương tác với JavaScript
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Trang web mô phỏng một tờ lịch bloc truyền thống kết hợp biểu mẫu tra cứu.
Người dùng nhập Ngày, Tháng, Năm rồi bấm "In lịch"; tờ lịch cập nhật ngay
mà không tải lại trang.

- Tờ lịch gồm 4 dòng: năm, tháng, ngày (52px, in đậm) và thứ trong tuần.
- Thứ trong tuần được tính tự động bằng `new Date(...)` và
  `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
- Lời chào tự đổi theo giờ của máy: sáng (trước 12h), chiều (12h–17h59),
  tối (từ 18h).
- Biểu mẫu dùng `event.preventDefault()` để chặn tải lại trang và kiểm tra
  ngày không hợp lệ (ví dụ 31/02).
- Hỗ trợ responsive và chế độ tối (dark mode).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Không cần cài đặt thêm, chỉ cần trình duyệt hiện đại.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex12
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Nhập Ngày, Tháng, Năm rồi bấm "In lịch".
3. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex12/`

## Cấu trúc thư mục

```
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
│   └── nen.gif      # ảnh nền lặp
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
