# Bài 27 – Trang sản phẩm du lịch với Card, Dialog & Accordion (Bootstrap 6)

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Trang "Danh lam thắng cảnh" dựng bằng **Bootstrap 6.0.0-alpha.2** nạp từ CDN
jsDelivr (JS nạp dạng module). Trang kết hợp 3 thành phần:

- **Card:** lưới `row g-7`, mỗi cột `sm:col-6 lg:col-4` (1 cột trên điện thoại,
  2 cột từ 576px, 3 cột từ 1024px). Thẻ `card h-100 shadow-sm`, ảnh `.card-img-top`
  cao 175px, `object-fit: cover` (viết trong `css/style.css`); nút "Chi tiết"
  dùng `mt-auto` nên 3 nút thẳng hàng ở đáy thẻ.
- **Dialog:** `<dialog class="dialog" id="md">` dùng thẻ gốc của trình duyệt
  (tự có nền mờ, phím Esc, giữ tiêu điểm). Nút "Chi tiết" mang `data-title` và
  `data-info`; script module lắng nghe `show.bs.dialog` rồi đọc
  `event.relatedTarget` để đổ nội dung vào `#mdTitle` và `#mdBody`.
- **Accordion:** hai `<details class="accordion-item" name="ac">`, cùng `name`
  nên mở mục này thì mục kia tự đóng, không cần JavaScript. Mục 1 mở sẵn.
- Có thêm chế độ tối (`prefers-color-scheme: dark`).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Cần có Internet để trình duyệt tải Bootstrap từ CDN.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex27
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Bấm "Chi tiết" ở mỗi thẻ để mở hộp thoại; đóng bằng nút "Đóng", nút X hoặc phím Esc.
3. Bấm vào "Chi phí dự kiến" để thấy mục "Kinh nghiệm du lịch" tự đóng lại.
4. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex27/`

## Cấu trúc thư mục

```
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 2-son-doong.jpg
│   ├── 5-mekong.jpg
│   └── 6-phong-nha.jpg
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
