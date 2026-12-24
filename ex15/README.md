# Bài 15 – Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

Môn: CSE122 – Lập trình tương tác với JavaScript
Sinh viên: <Lê Duy Thanh> – MSSV 2551271217

## Description

Máy tính bỏ túi hoạt động thực tế, gồm màn hình hai dòng và bàn phím lưới
4 cột × 5 hàng. Biểu thức được tính bằng bộ phân tích riêng, không dùng `eval`.

- Màn hình `.man-hinh` nền `#022c22`, chữ `#4ade80`, phông monospace, căn phải.
  Dòng trên `.phep-tinh` hiện biểu thức, dòng dưới `.ket-qua` cỡ 34px hiện kết quả.
- Bàn phím `grid-template-columns: repeat(4, 1fr)`, nút `0` chiếm 2 cột
  (`grid-column: span 2`).
- Hỗ trợ `+`, `−`, `×`, `÷`, `%`, dấu ngoặc, số âm, số thập phân.
- Xem trước kết quả ngay khi nhập; báo "Lỗi" khi chia cho 0.
- Hỗ trợ bàn phím vật lý: số, `+ - * / %`, `( )`, `Enter`, `Backspace`, `Esc`.
- Hỗ trợ responsive và chế độ tối (dark mode).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Không cần cài đặt thêm, chỉ cần trình duyệt hiện đại.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex15
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Bấm nút hoặc gõ phím để nhập biểu thức, bấm `=` hoặc `Enter` để tính.
3. Nút `C` (hoặc `Esc`) xóa hết, `Backspace` xóa một ký tự.
4. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex15/`

## Cấu trúc thư mục

```
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
