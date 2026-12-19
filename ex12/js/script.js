const form = document.getElementById("form-lich");
const nhapNgay = document.getElementById("nhap-ngay");
const nhapThang = document.getElementById("nhap-thang");
const nhapNam = document.getElementById("nhap-nam");
const thongBaoLoi = document.getElementById("thong-bao-loi");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// Chữ cái đầu mỗi từ viết hoa: "thứ năm" -> "Thứ Năm"
function vietHoaDauTu(chuoi) {
  return chuoi
    .split(" ")
    .map(function (tu) {
      return tu.charAt(0).toUpperCase() + tu.slice(1);
    })
    .join(" ");
}

// Trả về Date hợp lệ hoặc null (ví dụ 31/02 là không hợp lệ)
function taoNgay(ngay, thang, nam) {
  if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
    return null;
  }

  const date = new Date(2000, 0, 1);
  date.setFullYear(nam, thang - 1, ngay); // tránh lỗi năm 0–99 bị cộng 1900

  const hopLe =
    nam >= 1 &&
    date.getFullYear() === nam &&
    date.getMonth() === thang - 1 &&
    date.getDate() === ngay;

  return hopLe ? date : null;
}

function hienThiLich(date) {
  document.getElementById("nam").textContent = date.getFullYear();
  document.getElementById("thang").textContent = "Tháng " + (date.getMonth() + 1);
  document.getElementById("ngay").textContent = date.getDate();
  document.getElementById("thu").textContent = vietHoaDauTu(dinhDangThu.format(date));
}

function hienThiLoiChao() {
  const gio = new Date().getHours();
  let loiChao = "Chào buổi tối!";

  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  }

  document.getElementById("loi-chao").textContent = loiChao;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const date = taoNgay(
    Number(nhapNgay.value),
    Number(nhapThang.value),
    Number(nhapNam.value)
  );

  if (date === null) {
    thongBaoLoi.textContent = "Ngày tháng năm không hợp lệ, vui lòng nhập lại.";
    return;
  }

  thongBaoLoi.textContent = "";
  hienThiLich(date);
});

// Khi mở trang: hiển thị ngày hôm nay và điền sẵn vào biểu mẫu
const homNay = new Date();
nhapNgay.value = homNay.getDate();
nhapThang.value = homNay.getMonth() + 1;
nhapNam.value = homNay.getFullYear();
hienThiLich(homNay);
hienThiLoiChao();
