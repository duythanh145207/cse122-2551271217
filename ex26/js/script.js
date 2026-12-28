// Bài 26 - Form đăng ký CLB Lập trình Web
(function () {
  'use strict';

  var form = document.getElementById('frmClb');
  var ketQua = document.getElementById('ketQua');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (!form.checkValidity()) {
      // Báo trình duyệt tô viền và nhắc ô đầu tiên chưa hợp lệ
      form.reportValidity();
      ketQua.classList.add('d-none');
      return;
    }

    var hoTen = document.getElementById('hoTen').value.trim();
    var maSv = document.getElementById('maSv').value.trim();
    var lop = document.getElementById('lop').value;
    var kyNang = form.querySelector('input[name="kn"]:checked').value;

    // textContent để không chèn HTML người dùng nhập vào trang
    ketQua.textContent = 'Đăng ký thành công: ' + hoTen + ' (' + maSv + ' - ' + lop +
      ') | Kỹ năng: ' + kyNang;
    ketQua.classList.remove('d-none');
  });

  // Trình duyệt tự chặn gửi khi có ô chưa hợp lệ (sự kiện submit không chạy),
  // nên ẩn thông báo cũ ngay khi một ô báo "invalid" để không hiện kết quả sai.
  form.addEventListener('invalid', function () {
    ketQua.classList.add('d-none');
  }, true);

  form.addEventListener('reset', function () {
    ketQua.classList.add('d-none');
    ketQua.textContent = '';
  });
})();
