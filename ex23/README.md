Bài 23 – Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao Sinh viên: Lê Duy Thanh – MSSV 2551271217

Description

Thư viện 6 ảnh danh thắng Việt Nam xếp trên lưới 3 cột. Khi rê chuột vào một ảnh, ảnh phóng to mượt mà nhưng vẫn nằm gọn trong khung bo góc. Bài chỉ dùng HTML và CSS.

Lưới .luoi-anh: repeat(3, 1fr), gap: 16px, khung tối đa 1000px.
Ô ảnh <figure class="o-anh">: bo góc 12px, đổ bóng mềm, position: relative và overflow: hidden để ảnh phóng to không tràn ra ngoài.
Ảnh cao 180px (object-fit: cover), mặc định scale(1.02); khi rê chuột .o-anh:hover img thành scale(1.12) với transition: transform 0.4s ease.
Lớp phủ <figcaption class="lop-phu"> đặt ở đáy ảnh bằng position: absolute, nền linear-gradient(transparent, rgba(0, 0, 0, 0.75)), chữ trắng ghi tên địa danh.
Hỗ trợ responsive (3 → 2 → 1 cột), chế độ tối (dark mode) và prefers-reduced-motion.
Screenshot

Giao diện trang

Installation

Không cần cài đặt thêm, chỉ cần trình duyệt hiện đại.

bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex23
Usage
Mở file index.html bằng trình duyệt (hoặc dùng Live Server của VS Code).
Rê chuột lên từng ảnh để xem hiệu ứng phóng to và lớp phủ chú thích.
Bản trực tuyến qua GitHub Pages: https://<tên-tài-khoản>.github.io/cse122-2551271217/ex23/
Cấu trúc thư mục
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
├── images/          # 1-vinh-ha-long.jpg … 6-phong-nha.jpg
└── docs/
    └── screenshot.png
Author / Contact
Sinh viên: Lê Duy Thanh
MSSV: 2551271217
Email: <email của bạn>
