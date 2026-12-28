# Bài 28 – Trình chiếu ảnh Carousel & Tabs (Bootstrap 6)

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao
Sinh viên: <Họ và tên> – MSSV 2551271217

## Description

Trang "Khám phá điểm đến" dựng bằng **Bootstrap 6.0.0-alpha.2** nạp từ CDN
jsDelivr (JS nạp dạng module), kết hợp Carousel và Nav Pills / Tabs.

- **Carousel:** `div#trinh.carousel.carousel-overlay.slide` bo góc, đổ bóng
  (`rounded overflow-hidden shadow`), dựng trên CSS scroll-snap. Gồm 3 slide,
  ảnh `d-block w-100` cao 360px, `object-fit: cover` (viết trong `css/style.css`).
- Bootstrap 6 đã bỏ `.carousel-caption`, nên chú thích tự dựng bằng tiện ích:
  `position-absolute bottom-0 start-50 translate-middle-x mb-12 bg-black bg-opacity-50`.
- Hàng điều khiển `.carousel-overlay-controls` phủ trên ảnh: nút lùi, 3 chấm chỉ mục, nút tiến.
- **Tabs:** `ul.nav.nav-pills` bọc trong `d-flex justify-content-center mt-9`; 3 nút
  `data-bs-toggle="tab"` trỏ tới `#t1`, `#t2`, `#t3` trong `.tab-content`.
  Mỗi `.tab-pane` tự mờ dần khi hiện, không cần lớp `.fade`.
- Nội dung giới hạn `max-width: 900px`; có thêm chế độ tối (`prefers-color-scheme: dark`).

## Screenshot

![Giao diện trang](docs/screenshot.png)

## Installation

Cần có Internet để trình duyệt tải Bootstrap từ CDN.

```bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex28
```

## Usage

1. Mở file `index.html` bằng trình duyệt (hoặc dùng Live Server của VS Code).
2. Dùng nút mũi tên hoặc 3 chấm chỉ mục để chuyển ảnh (có thể vuốt trên điện thoại).
3. Bấm "Giới thiệu", "Lịch trình", "Chi phí" để đổi nội dung bên dưới.
4. Bản trực tuyến qua GitHub Pages:
   `https://<tên-tài-khoản>.github.io/cse122-2551271217/ex28/`

## Cấu trúc thư mục

```
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── 1-vinh-ha-long.jpg
│   ├── 2-son-doong.jpg
│   └── 3-thac-ban-gioc.jpg
└── docs/
    └── screenshot.png
```

## Author / Contact

- Sinh viên: <Họ và tên>
- MSSV: 2551271217
- Email: <email của bạn>
