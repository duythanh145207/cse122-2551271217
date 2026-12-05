const form = document.getElementById("form-dk");

const oHoTen = document.getElementById("ho-ten");
const oEmail = document.getElementById("email");
const oMatKhau = document.getElementById("mat-khau");
const oXacNhan = document.getElementById("xac-nhan");

const REGEX_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mỗi hàm trả về chuỗi lỗi, hoặc "" nếu hợp lệ.
function kiemTraHoTen() {
  const v = oHoTen.value.trim();
  if (v === "") return "Họ và tên không được để trống";
  if (v.length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
  return "";
}

function kiemTraEmail() {
  const v = oEmail.value.trim();
  if (v === "") return "Email không được để trống";
  if (!v.includes("@")) return "Email không hợp lệ (thiếu ký tự @)";
  if (!REGEX_EMAIL.test(v)) return "Email không hợp lệ (thiếu tên miền)";
  return "";
}

function kiemTraMatKhau() {
  if (oMatKhau.value.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
  return "";
}

function kiemTraXacNhan() {
  if (oXacNhan.value === "") return "Vui lòng nhập lại mật khẩu";
  if (oXacNhan.value !== oMatKhau.value) return "Mật khẩu xác nhận không khớp";
  return "";
}

const truong = [
  { o: oHoTen, tb: document.getElementById("tb-ho-ten"), kiemTra: kiemTraHoTen },
  { o: oEmail, tb: document.getElementById("tb-email"), kiemTra: kiemTraEmail },
  { o: oMatKhau, tb: document.getElementById("tb-mat-khau"), kiemTra: kiemTraMatKhau },
  { o: oXacNhan, tb: document.getElementById("tb-xac-nhan"), kiemTra: kiemTraXacNhan },
];

function hienKetQua(t) {
  const loi = t.kiemTra();
  const hopLe = loi === "";

  t.o.classList.toggle("ok", hopLe);
  t.o.classList.toggle("loi", !hopLe);
  t.tb.classList.toggle("ok", hopLe);
  t.tb.classList.toggle("loi", !hopLe);
  t.tb.textContent = hopLe ? "✓ Hợp lệ" : "✗ " + loi;

  return hopLe;
}

// Kiểm tra ngay khi người dùng gõ (input event)
truong.forEach((t) => {
  t.o.addEventListener("input", () => {
    hienKetQua(t);
    // Đổi mật khẩu thì kiểm tra lại ô xác nhận nếu đã nhập
    if (t.o === oMatKhau && oXacNhan.value !== "") {
      hienKetQua(truong[3]);
    }
  });
});

// Kiểm tra toàn bộ khi bấm nút Đăng ký
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let tatCaHopLe = true;
  truong.forEach((t) => {
    if (!hienKetQua(t)) tatCaHopLe = false;
  });

  if (tatCaHopLe) {
    alert("Đăng ký thành công!");
  }
});
