const o = {
  gioChuc: document.getElementById("gio-chuc"),
  gioDonVi: document.getElementById("gio-donvi"),
  phutChuc: document.getElementById("phut-chuc"),
  phutDonVi: document.getElementById("phut-donvi"),
  giayChuc: document.getElementById("giay-chuc"),
  giayDonVi: document.getElementById("giay-donvi")
};
const haiCham = document.querySelectorAll(".hai-cham");
const loiChao = document.getElementById("loi-chao");

// Tải trước 10 ảnh số để đồng hồ không bị chớp khi đổi ảnh
for (let i = 0; i < 10; i++) {
  new Image().src = "images/0" + i + ".gif";
}

// Ánh xạ số 0–9 sang tên tệp ảnh 00.gif … 09.gif
function anhSo(so) {
  return "images/0" + so + ".gif";
}

// Tách số thành chữ số hàng chục (n / 10) và hàng đơn vị (n % 10)
function hienThiSo(oChuc, oDonVi, n) {
  oChuc.src = anhSo(Math.floor(n / 10));
  oDonVi.src = anhSo(n % 10);
}

function layLoiChao(gio) {
  if (gio < 12) {
    return "Chào buổi sáng";
  }
  if (gio < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function capNhat() {
  const bayGio = new Date();
  const gio = bayGio.getHours();
  const phut = bayGio.getMinutes();
  const giay = bayGio.getSeconds();

  hienThiSo(o.gioChuc, o.gioDonVi, gio);
  hienThiSo(o.phutChuc, o.phutDonVi, phut);
  hienThiSo(o.giayChuc, o.giayDonVi, giay);

  // Dấu hai chấm nhấp nháy theo giây chẵn/lẻ
  haiCham.forEach(function (anh) {
    anh.classList.toggle("tat", giay % 2 === 1);
  });

  loiChao.textContent = layLoiChao(gio);
}

capNhat();
setInterval(capNhat, 1000);
