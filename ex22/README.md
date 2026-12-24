# Bài 22 – Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Trang minh họa kỹ thuật Dark / Light Theme hiện đại: toàn bộ màu sắc nằm trong
biến CSS, nút gạt chỉ việc thêm hoặc bỏ class `.toi` trên `<body>`.

- Chế độ Sáng khai báo trong `:root`: `--nen #ffffff`, `--chu #0f172a`, `--the #f1f5f9`,
  `--vien #e2e8f0`, `--nhan #2563eb`.
- Chế độ Tối ghi đè trong `body.toi`: `--nen #0f172a`, `--chu #e2e8f0`, `--the #1e293b`,
  `--vien #334155`, `--nhan #60a5fa`.
- Nút gạt `.cong-gat` hình viên thuốc 64px × 32px, chấm tròn trắng `::after` trượt bằng
  `transform: translateX(32px)`.
- 3 thẻ `.the` nền `var(--the)`, viền `var(--vien)`, bo góc 10px, đổi màu mượt bằng `transition`.
- Dòng trạng thái ở cuối trang cho biết đang ở chế độ Sáng hay Tối.
- Ghi nhớ lựa chọn bằng `localStorage`; lần đầu vào trang thì theo cài đặt của hệ điều hành.
- Nút gạt là `<button role="switch">`, dùng được bằng bàn phím (Space hoặc Enter).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Không cần cài đặt thêm, chỉ cần trình duyệt hiện đại.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex22
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Bấm nút gạt ở góc trên bên phải để chuyển giữa chế độ Sáng và Tối.
3. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex22/`

## Cấu trúc thư mục

```
ex22/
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
