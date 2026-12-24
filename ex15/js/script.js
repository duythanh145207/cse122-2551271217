const phepTinhEl = document.getElementById("phep-tinh");
const ketQuaEl = document.getElementById("ket-qua");

const TOAN_TU = ["+", "−", "×", "÷"];

let bieuThuc = "";      // biểu thức đang nhập, dùng ký hiệu + − × ÷ %
let daTinh = false;     // true khi vừa bấm "=", để lần nhập tiếp theo bắt đầu mới

/* ---------- Tính giá trị biểu thức an toàn (không dùng eval) ---------- */

// Tách chuỗi thành các token: số, toán tử, ngoặc, %
function tachToken(chuoi) {
  const token = [];
  let i = 0;

  while (i < chuoi.length) {
    const c = chuoi[i];

    if (/[0-9.]/.test(c)) {
      let so = "";
      while (i < chuoi.length && /[0-9.]/.test(chuoi[i])) {
        so += chuoi[i++];
      }
      if (so.split(".").length > 2 || so === ".") {
        throw new Error("So khong hop le");
      }
      token.push({ loai: "so", giaTri: parseFloat(so) });
      continue;
    }

    if ("+−×÷()%".includes(c)) {
      token.push({ loai: c });
      i++;
      continue;
    }

    throw new Error("Ky tu khong hop le");
  }

  return token;
}

// Phân tích đệ quy: expr -> term -> unary -> postfix(%) -> primary
function tinhGiaTri(chuoi) {
  const token = tachToken(chuoi);
  let vt = 0;

  function xem() {
    return token[vt] ? token[vt].loai : null;
  }

  function primary() {
    const t = token[vt];
    if (!t) {
      throw new Error("Thieu toan hang");
    }
    if (t.loai === "so") {
      vt++;
      return t.giaTri;
    }
    if (t.loai === "(") {
      vt++;
      const giaTri = expr();
      if (xem() !== ")") {
        throw new Error("Thieu dau ngoac dong");
      }
      vt++;
      return giaTri;
    }
    throw new Error("Cu phap sai");
  }

  function postfix() {
    let giaTri = primary();
    while (xem() === "%") {
      vt++;
      giaTri = giaTri / 100;
    }
    return giaTri;
  }

  function unary() {
    if (xem() === "−") {
      vt++;
      return -unary();
    }
    if (xem() === "+") {
      vt++;
      return unary();
    }
    return postfix();
  }

  function term() {
    let giaTri = unary();
    while (xem() === "×" || xem() === "÷") {
      const phep = token[vt++].loai;
      const ve = unary();
      if (phep === "÷" && ve === 0) {
        throw new Error("Chia cho 0");
      }
      giaTri = phep === "×" ? giaTri * ve : giaTri / ve;
    }
    return giaTri;
  }

  function expr() {
    let giaTri = term();
    while (xem() === "+" || xem() === "−") {
      const phep = token[vt++].loai;
      const ve = term();
      giaTri = phep === "+" ? giaTri + ve : giaTri - ve;
    }
    return giaTri;
  }

  const ketQua = expr();
  if (vt !== token.length) {
    throw new Error("Cu phap sai");
  }
  return ketQua;
}

// Làm tròn để tránh lỗi số thực: 0.1 + 0.2 -> 0.3
function dinhDangSo(so) {
  if (!Number.isFinite(so)) {
    throw new Error("Khong hop le");
  }
  return String(parseFloat(so.toPrecision(12)));
}

// Bỏ toán tử và dấu "(" thừa ở cuối: "9×" -> "9", "9+(" -> "9"
function catDuoi(chuoi) {
  return chuoi.replace(/[+−×÷(]+$/, "");
}

// Thêm các dấu ")" còn thiếu để tính được khi bấm "="
function dongNgoac(chuoi) {
  const sach = catDuoi(chuoi);
  const mo = (sach.match(/\(/g) || []).length;
  const dong = (sach.match(/\)/g) || []).length;
  return sach + ")".repeat(Math.max(0, mo - dong));
}

/* ---------- Hiển thị ---------- */

function hienThi(ketQua) {
  phepTinhEl.textContent = bieuThuc;
  ketQuaEl.textContent = ketQua;
  ketQuaEl.classList.toggle("dai", ketQua.length > 11);
}

// Xem trước kết quả ngay khi đang nhập (nếu biểu thức đã đủ để tính)
function xemTruoc() {
  if (bieuThuc === "") {
    return "0";
  }
  try {
    return dinhDangSo(tinhGiaTri(dongNgoac(bieuThuc)));
  } catch (loi) {
    return ketQuaEl.textContent === "Lỗi" ? "0" : ketQuaEl.dataset.cuoi || "0";
  }
}

function capNhatManHinh() {
  const ketQua = xemTruoc();
  ketQuaEl.dataset.cuoi = ketQua;
  hienThi(ketQua);
}

/* ---------- Xử lý nhập ---------- */

function kyTuCuoi() {
  return bieuThuc.slice(-1);
}

function laChuSo(c) {
  return c !== "" && /[0-9]/.test(c);
}

function nhapSo(c) {
  if (daTinh) {
    bieuThuc = "";
    daTinh = false;
  }

  // Lấy số đang nhập ở cuối biểu thức
  const soCuoi = bieuThuc.match(/[0-9.]*$/)[0];

  if (c === ".") {
    if (soCuoi.includes(".")) {
      return;
    }
    if (soCuoi === "") {
      bieuThuc += "0";
    }
  } else if (soCuoi === "0") {
    // Tránh số 0 đứng đầu: 0 rồi bấm 5 thành 5
    bieuThuc = bieuThuc.slice(0, -1);
  }

  if (kyTuCuoi() === ")" || kyTuCuoi() === "%") {
    bieuThuc += "×";
  }

  bieuThuc += c;
}

function nhapToanTu(c) {
  if (daTinh) {
    // Tiếp tục tính từ kết quả vừa có
    const kq = ketQuaEl.dataset.cuoi;
    bieuThuc = kq && kq !== "Lỗi" ? kq : "";
    daTinh = false;
  }

  const cuoi = kyTuCuoi();

  if (c === "%") {
    if (laChuSo(cuoi) || cuoi === ")" || cuoi === "%") {
      bieuThuc += "%";
    }
    return;
  }

  if (bieuThuc === "" || cuoi === "(") {
    // Chỉ cho phép dấu − hoặc + ở đầu (số âm)
    if (c === "−" || c === "+") {
      bieuThuc += c;
    }
    return;
  }

  if (TOAN_TU.includes(cuoi)) {
    const truoc = bieuThuc.slice(-2, -1);

    // Cho phép dấu âm sau × hoặc ÷: 2×−3
    if (c === "−" && (cuoi === "×" || cuoi === "÷")) {
      bieuThuc += c;
      return;
    }

    // Đang là dấu âm sau × ÷ (2×−): toán tử mới thay cả hai ký tự
    if ((cuoi === "−" || cuoi === "+") && (truoc === "×" || truoc === "÷")) {
      bieuThuc = bieuThuc.slice(0, -2) + c;
      return;
    }

    // Dấu đầu biểu thức hoặc sau "(" chỉ có thể là + hoặc −
    if (truoc === "" || truoc === "(") {
      if (c === "−" || c === "+") {
        bieuThuc = bieuThuc.slice(0, -1) + c;
      }
      return;
    }

    // Hai toán tử liên tiếp: thay toán tử cũ bằng toán tử mới
    bieuThuc = bieuThuc.slice(0, -1) + c;
    return;
  }

  bieuThuc += c;
}

function nhapNgoac() {
  if (daTinh) {
    bieuThuc = "";
    daTinh = false;
  }

  const mo = (bieuThuc.match(/\(/g) || []).length;
  const dong = (bieuThuc.match(/\)/g) || []).length;
  const cuoi = kyTuCuoi();
  const ketThucToanHang = laChuSo(cuoi) || cuoi === ")" || cuoi === "%";

  if (mo > dong && ketThucToanHang) {
    bieuThuc += ")";
  } else if (ketThucToanHang) {
    bieuThuc += "×(";   // ví dụ 2( thành 2×(
  } else {
    bieuThuc += "(";
  }
}

function xoaHet() {
  bieuThuc = "";
  daTinh = false;
  ketQuaEl.dataset.cuoi = "0";
  hienThi("0");
}

function xoaMotKyTu() {
  if (daTinh) {
    xoaHet();
    return;
  }
  bieuThuc = bieuThuc.slice(0, -1);
  capNhatManHinh();
}

function tinh() {
  if (bieuThuc === "") {
    return;
  }

  const day = dongNgoac(bieuThuc);

  if (day === "") {
    return;
  }

  try {
    const ketQua = dinhDangSo(tinhGiaTri(day));
    bieuThuc = day;
    phepTinhEl.textContent = day + " =";
    ketQuaEl.textContent = ketQua;
    ketQuaEl.classList.toggle("dai", ketQua.length > 11);
    ketQuaEl.dataset.cuoi = ketQua;
    daTinh = true;
  } catch (loi) {
    phepTinhEl.textContent = day + " =";
    ketQuaEl.textContent = "Lỗi";
    ketQuaEl.classList.remove("dai");
    ketQuaEl.dataset.cuoi = "";
    bieuThuc = "";
    daTinh = true;
  }
}

/* ---------- Sự kiện ---------- */

document.querySelector(".ban-phim").addEventListener("click", function (event) {
  const nut = event.target.closest("button");
  if (!nut) {
    return;
  }

  const giaTri = nut.dataset.giaTri;
  const hanhDong = nut.dataset.hanhDong;

  if (hanhDong === "xoa-het") {
    xoaHet();
    return;
  }
  if (hanhDong === "tinh") {
    tinh();
    return;
  }
  if (hanhDong === "ngoac") {
    nhapNgoac();
  } else if (/^[0-9.]$/.test(giaTri)) {
    nhapSo(giaTri);
  } else {
    nhapToanTu(giaTri);
  }

  capNhatManHinh();
});

// Bàn phím vật lý
document.addEventListener("keydown", function (event) {
  if (event.ctrlKey || event.metaKey || event.altKey) {
    return;
  }

  const k = event.key;
  const bangDoi = { "*": "×", "/": "÷", "-": "−" };

  if (/^[0-9.]$/.test(k)) {
    nhapSo(k);
  } else if (k === "+" || k === "-" || k === "*" || k === "/" || k === "%") {
    nhapToanTu(bangDoi[k] || k);
  } else if (k === "(" || k === ")") {
    nhapNgoac();
  } else if (k === "Enter" || k === "=") {
    tinh();
    event.preventDefault();
    return;
  } else if (k === "Backspace") {
    xoaMotKyTu();
    return;
  } else if (k === "Escape" || k === "c" || k === "C") {
    xoaHet();
    return;
  } else {
    return;
  }

  event.preventDefault();
  capNhatManHinh();
});
