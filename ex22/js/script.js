const congGat = document.getElementById("cong-gat");
const trangThai = document.getElementById("trang-thai");
const KHOA_LUU = "giao-dien";

// Đọc và ghi lựa chọn của người dùng; bọc try/catch vì localStorage có thể bị chặn
function docLuaChon() {
  try {
    return localStorage.getItem(KHOA_LUU);
  } catch (loi) {
    return null;
  }
}

function luuLuaChon(giaTri) {
  try {
    localStorage.setItem(KHOA_LUU, giaTri);
  } catch (loi) {
    // Không lưu được thì thôi, trang vẫn hoạt động bình thường
  }
}

// Áp dụng giao diện: thêm/bỏ class .toi trên <body> và cập nhật nút, dòng trạng thái
function apDungGiaoDien(laToi) {
  document.body.classList.toggle("toi", laToi);
  congGat.setAttribute("aria-checked", String(laToi));
  congGat.setAttribute("aria-label", laToi ? "Tắt chế độ tối" : "Bật chế độ tối");
  trangThai.textContent = laToi
    ? "Đây là giao diện ở chế độ TỐI (đang bật)."
    : "Đây là giao diện ở chế độ SÁNG (đang tắt chế độ tối).";
}

// Giao diện ban đầu: lựa chọn đã lưu, nếu chưa có thì theo cài đặt của hệ điều hành
const daLuu = docLuaChon();
const heThongToi = window.matchMedia("(prefers-color-scheme: dark)").matches;
apDungGiaoDien(daLuu === null ? heThongToi : daLuu === "toi");

// Bật hiệu ứng chuyển màu sau lần vẽ đầu tiên để trang không bị nháy khi vừa tải
requestAnimationFrame(function () {
  requestAnimationFrame(function () {
    document.body.classList.add("san-sang");
  });
});

congGat.addEventListener("click", function () {
  const laToi = !document.body.classList.contains("toi");
  apDungGiaoDien(laToi);
  luuLuaChon(laToi ? "toi" : "sang");
});
