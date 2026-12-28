# Bài 26 – Form đăng ký CLB Lập trình Web với Bootstrap 6

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Biểu mẫu "Đăng ký Câu lạc bộ Lập trình Web" dựng bằng **Bootstrap 6.0.0-alpha.2**
nạp từ CDN jsDelivr (JS nạp dạng module), không dùng ảnh ngoài.

- Thẻ `.card.club-card.shadow-sm.mx-auto`, `max-width: 720px` khai báo trong `css/style.css`;
  tiêu đề `.card-header` nền xanh lá `bg-success fg-contrast-success`.
- Lưới biểu mẫu `form.row.g-5`: hàng 1 và 2 chia đôi bằng `md:col-6` (từ 768px),
  các mục dài dùng `col-12`. Mỗi ô là một `.form-field` (nhãn trên, điều khiển dưới).
- Ô nhập và `<select>` dùng `.form-control`; radio dùng `.radio`, checkbox dùng `.check`
  (Bootstrap 6 không còn `.form-check`, `.form-select`).
- Ba radio "Kỹ năng yêu thích" nằm ngang trong `d-flex flex-wrap gap-7`.
- Thuộc tính `data-bs-validate` chỉ tô viền đỏ sau khi người dùng đã tương tác.
- JavaScript (`js/script.js`): chặn tải lại trang, kiểm tra bằng `checkValidity()`;
  hợp lệ thì hiện `.alert.theme-success` với dòng
  `Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ...`.
  Bấm "Nhập lại" thì ẩn thông báo.
- Có thêm chế độ tối (`prefers-color-scheme: dark`).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Cần có Internet để trình duyệt tải Bootstrap từ CDN.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex26
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Điền thông tin rồi bấm "Đăng ký ngay" để xem thông báo kết quả.
3. Bỏ trống ô bắt buộc hoặc nhập email sai để thấy cảnh báo.
4. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex26/`

## Cấu trúc thư mục

```
ex26/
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
