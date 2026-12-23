# Bài 13 – Đồng hồ số điện tử thời gian thực (setInterval)

Môn: CSE122 – Lập trình tương tác với JavaScript
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Trang web hiển thị đồng hồ điện tử LED 7 thanh theo định dạng hh:mm:ss,
tự nhảy mỗi giây, kèm lời chào theo giờ hệ thống.

- Khung đồng hồ nền đen `#000000`, gồm 6 ảnh chữ số (giờ, phút, giây)
  và 2 ảnh dấu hai chấm `haicham.gif` nhấp nháy.
- Mỗi số được tách thành hàng chục `Math.floor(n / 10)` và hàng đơn vị
  `n % 10` để chọn ảnh `00.gif` … `09.gif`.
- `setInterval(capNhat, 1000)` cập nhật đồng hồ mỗi giây.
- Lời chào đổi theo giờ: sáng (trước 12h), chiều (12h–17h59), tối (từ 18h).
- Hỗ trợ responsive và chế độ tối (dark mode).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Không cần cài đặt thêm, chỉ cần trình duyệt hiện đại.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex13
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Đồng hồ tự chạy theo giờ của máy tính, không cần thao tác thêm.
3. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex13/`

## Cấu trúc thư mục

```
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/          # 00.gif … 09.gif và haicham.gif
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
