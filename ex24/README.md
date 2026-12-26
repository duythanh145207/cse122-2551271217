Bài 24 – Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

Môn: CSE122 – CSS3 hiện đại: bố cục và hiệu ứng nâng cao Sinh viên: <Họ và tên> – MSSV 2551271217

Description

Bảng giá khoá học gồm 3 gói Starter, Pro, Team, trong đó gói Pro ở giữa được làm nổi bật. Bài chỉ dùng HTML và CSS thuần, không nạp thư viện nào.

Lưới .plans: repeat(3, 1fr), gap: 20px, align-items: stretch nên 3 thẻ cao bằng nhau.
Thẻ .plan: nền #FFFFFF, viền #e2e8f0, bo góc 14px, padding: 26px 22px, là cột Flexbox; danh sách quyền lợi flex: 1 đẩy nút xuống đáy, cả 3 nút thẳng hàng.
Gói nổi bật .plan.hot: viền 2px solid #4f46e5, transform: translateY(-10px), box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22).
Nhãn .tag: nền #eef2ff, chữ #4338ca, bo 999px, 12px, đậm 700.
Giá .price: #1e293b, 36px, đậm 800; đơn vị nhỏ trong <span> 14px màu #64748b.
Nút gói Pro nền chàm #4f46e5, chữ trắng.
Màn hình ≤ 768px: lưới thành 1 cột và bỏ translateY của gói Pro.
Hỗ trợ chế độ tối (dark mode) và prefers-reduced-motion.
Screenshot

Giao diện trang

Installation

Không cần cài đặt thêm, chỉ cần trình duyệt hiện đại.

bash
git clone https://github.com/<tên-tài-khoản>/cse122-2551271217.git
cd cse122-2551271217/ex24
Usage
Mở file index.html bằng trình duyệt (hoặc dùng Live Server của VS Code).
Rê chuột lên từng thẻ để xem hiệu ứng nhấc lên.
Bản trực tuyến qua GitHub Pages: https://<tên-tài-khoản>.github.io/cse122-2551271217/ex24/
Cấu trúc thư mục
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── docs/
    └── screenshot.png
Author / Contact
Sinh viên: <Họ và tên>
MSSV: 2551271217
Email: <email của bạn>
