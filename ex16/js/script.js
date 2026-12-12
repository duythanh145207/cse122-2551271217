const form = document.getElementById("form-them");
const oNhap = document.getElementById("o-nhap");
const dsViec = document.getElementById("ds-viec");
const chanTrang = document.getElementById("chan-trang");

// Mảng trạng thái: mỗi công việc là một đối tượng { ten, done }.
const viecs = [
  { ten: "Đọc chương HTML5 cơ bản", done: true },
  { ten: "Làm bài tập CSS Grid", done: false },
  { ten: "Quay video OBS nộp bài", done: false },
];

// Vẽ lại toàn bộ danh sách từ mảng và cập nhật bộ đếm.
function veLai() {
  dsViec.innerHTML = "";

  viecs.forEach((viec, i) => {
    const li = document.createElement("li");
    if (viec.done) li.classList.add("done");

    const oKiem = document.createElement("span");
    oKiem.className = "o-kiem";

    const ten = document.createElement("span");
    ten.className = "ten-viec";
    ten.textContent = viec.ten;

    const nutXoa = document.createElement("button");
    nutXoa.type = "button";
    nutXoa.className = "nut-xoa";
    nutXoa.textContent = "Xoá";

    // Bấm vào dòng (hoặc ô vuông) thì bật/tắt trạng thái hoàn thành.
    li.addEventListener("click", () => {
      viecs[i].done = !viecs[i].done;
      veLai();
    });

    // Bấm Xoá thì bỏ công việc; stopPropagation để không kích hoạt sự kiện của dòng.
    nutXoa.addEventListener("click", (e) => {
      e.stopPropagation();
      viecs.splice(i, 1);
      veLai();
    });

    li.append(oKiem, ten, nutXoa);
    dsViec.appendChild(li);
  });

  const conLai = viecs.filter((v) => !v.done).length;
  chanTrang.textContent = "Còn " + conLai + " việc chưa hoàn thành";
}

// Thêm việc mới khi bấm nút Thêm hoặc nhấn Enter (cả hai đều gửi form).
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const ten = oNhap.value.trim();
  if (ten === "") return;

  viecs.push({ ten: ten, done: false });
  oNhap.value = "";
  veLai();
});

veLai();
