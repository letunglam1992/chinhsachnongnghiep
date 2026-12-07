"use strict";
const J = x => JSON.parse(JSON.stringify(x));
const test = require("node:test"), assert = require("node:assert/strict"), { nap } = require("./nap"), nq = require("../cong-cu/nhap-quy-trinh.js"), nt = require("../cong-cu/nhap-tthc.js");
const C = nap(), kh = d => C.TT.thoiHan.khoa(d);

test("quy trình nội bộ: 9 quy trình khớp 9 thủ tục, tổng thời gian khớp thời hạn", () => {
  assert.equal(C.QUY_TRINH.length, 9);
  for (const q of C.QUY_TRINH) {
    const t = C.tthcById(q.id); assert.ok(t, q.id); assert.equal(q.cap, t.cap); assert.equal(q.stt, t.stt);
    if (q.id === "x4") { assert.match(q.ten, /^Hỗ trợ phát triển nông nghiệp hữu cơ, truy xuất nguồn gốc, tàu bay không người lái và điện mặt trời$/); assert.match(t.ten, /chi phí chứng nhận sản phẩm hữu cơ; điểm giới thiệu bán hàng; truyền thông/); }   // Phụ lục II ghi tên rút gọn, đã ghi chú ở Lưu ý áp dụng
    else assert.equal(q.ten.replace(/\s+/g, " "), t.ten, q.id + ": tên khác tên thủ tục");
    assert.equal(C.tongNgayQT(q), C.soNgayTT(t), q.id + ": tổng các bước khác thời hạn giải quyết"); assert.equal(parseFloat(q.tongBang), C.soNgayTT(t));
    assert.deepEqual(J(q.buoc.map(b => b.tt)), J(q.buoc.map((_, i) => "B" + (i + 1))), q.id + ": số thứ tự bước");
    q.buoc.forEach(b => { assert.ok(b.ngay > 0 && b.cv.length > 5, q.id + " " + b.tt); });
  }
  assert.deepEqual(J(C.QUY_TRINH.map(q => q.buoc.length)), [9, 11, 11, 11, 7, 7, 7, 7, 7]);
});
test("quy trình nội bộ khớp các mốc của Nghị quyết (khoản 3 Điều 11)", () => {
  for (const q of C.QUY_TRINH) {
    const ngan = C.soNgayTT(C.tthcById(q.id)) === 10, sum = (a, b) => q.buoc.slice(a, b).reduce((s, x) => s + x.ngay, 0);
    const iTD = q.buoc.findIndex(b => /thẩm định hồ sơ/.test(b.cv) && q.cap === "xa");
    if (q.cap === "tinh") { const lt = q.buoc.find(b => /Liên thông UBND tỉnh/.test(b.cv)); assert.equal(lt.ngay, 3, q.id + ": phê duyệt cấp tỉnh 03 ngày"); }
    else { assert.ok(iTD >= 0, q.id); assert.equal(sum(0, iTD + 1), ngan ? 7 : 15, q.id + ": thẩm định 07 hoặc 15 ngày"); assert.equal(sum(iTD + 1, iTD + 3), ngan ? 2 : 3, q.id + ": phê duyệt 02 hoặc 03 ngày"); assert.equal(sum(iTD + 3, q.buoc.length), 1, q.id + ": gửi quyết định và trả kết quả 01 ngày"); }
  }
});
test("áp dụng theo Nghị quyết: không còn 'Hội đồng thẩm định', đối tượng và mục (10) đã hiệu chỉnh", () => {
  assert.ok(!C.QUY_TRINH.some(q => q.buoc.some(b => /Hội đồng thẩm định/.test(b.cv + b.ai + b.sp))), "nội dung các bước không còn Hội đồng thẩm định");
  assert.ok(C.QUY_TRINH.filter(q => q.cap === "xa").every(q => q.buoc.some(b => b.hc && /cơ quan chủ trì thẩm định/i.test(b.cv))));
  assert.match(C.tthcById("t1").doiTuong[0], /điểm d khoản 3 Điều 11 Nghị quyết/);
  assert.match(C.tthcById("x1").doiTuong[0], /^Cá nhân vay vốn/); assert.ok(!/^Doanh nghiệp/.test(C.tthcById("x1").doiTuong[0])); assert.match(C.tthcById("x1").doiTuong[0], /thủ tục cấp tỉnh số 1/);
  const t2 = C.tthcById("t2").doiTuong; assert.equal(t2.length, 3); assert.match(t2[0], /khoản 1 Điều 6/); assert.match(t2[2], /hộ gia đình, cá nhân, cộng đồng dân cư/);
  const x4 = C.tthcById("x4"); assert.ok(!x4.doiTuong.some(x => /chế phẩm sinh học/.test(x)), "bỏ đoạn đối tượng của thủ tục chế phẩm sinh học");
  assert.deepEqual(J(x4.dieuKien.filter(x => /^[a-zđ]\)\s/.test(x)).map(x => x[0])), ["a", "b", "c", "d", "e", "f", "g"]);
  assert.ok(C.HIEU_CHINH_NQ.length >= 4); assert.ok(C.TTHC_GHI_CHU.t1 && C.TTHC_GHI_CHU.x1 && C.TTHC_GHI_CHU.t2 && C.TTHC_GHI_CHU.x4);
});
test("sửa chính tả: không còn lỗi trong dữ liệu hiển thị, lỗi đã sửa được ghi lại", () => {
  const all = JSON.stringify([C.TTHC, C.QUY_TRINH]);
  for (const re of [/sốhính/, /cuẩ/, /cácbon/, /\b(Phòng|Chi cục|phòng)\s+\1\b/i]) assert.ok(!re.test(all), String(re));
  assert.match(C.TTHC.find(t => t.id === "x1").canCu, /một số chính sách hỗ trợ/); assert.ok(/của hồ sơ/.test(JSON.stringify(C.TTHC.find(t => t.id === "x4").buoc)));
  assert.ok(C.TTHC_SUA_LOI.some(x => /sốhính/.test(x.tu)) && C.TTHC_SUA_LOI.some(x => /cuẩ/.test(x.tu)));
  assert.match(C.byId("d8").dk.join(" "), /duy trì mục đích sử dụng công trình và hợp đồng liên kết/);
});
test("lịch hạn dự kiến theo quy trình nội bộ khớp bộ tính thời hạn", () => {
  const t1 = C.lichQuyTrinh(C.quyTrinhCuaTT("t1"), "2026-12-14"); assert.equal(kh(t1.cuoi), "2027-01-11"); assert.equal(kh(t1.cuoi), kh(C.tinhThoiHan("2026-12-14", false).tt.ngayHen));
  const x2 = C.lichQuyTrinh(C.quyTrinhCuaTT("x2"), "2026-12-14"); assert.equal(kh(x2.cuoi), "2026-12-28"); assert.equal(kh(x2.cuoi), kh(C.tinhThoiHan("2026-12-14", true).tt.ngayHen));
  for (const q of C.QUY_TRINH) { const l = C.lichQuyTrinh(q, "2026-06-03"); let truoc = 0; l.buoc.forEach(b => { assert.ok(b.han.getTime() >= truoc, q.id + " hạn giảm dần"); truoc = b.han.getTime(); }); }
  assert.equal(C.lichQuyTrinh(C.quyTrinhCuaTT("t1"), ""), null); assert.equal(C.ngayQTText(0.25), "1/4 ngày"); assert.equal(C.ngayQTText(13), "13 ngày");
});
test("tìm kiếm trong quy trình nội bộ", () => {
  assert.ok(C.search("chuyen vien ke hoach tai chinh").tt.some(t => t.id === "t1"));
  assert.ok(C.search("co quan chu tri tham dinh").tt.some(t => t.cap === "xa"));
});
test("công cụ nhập quy trình: tách hàng gộp ô, hàng nhánh, đánh số lại, kiểm tra tổng", () => {
  const tc = t => "<w:tc><w:p><w:r><w:t>" + t + "</w:t></w:r></w:p></w:tc>", tr = a => "<w:tr>" + a.map(tc).join("") + "</w:tr>";
  const bang = [["TT", "Trình tự", "Trách nhiệm", "Sản phẩm", "Thời gian"], ["B1", "Tiếp nhận", "Bộ phận một cửa", "Scan", "1/2 ngày"], ["B2", "Phân công", "Lãnh đạo Phòng Phòng", "Ý kiến", "1/2 ngày"], ["", "Hội đồng thẩm định", "Nếu không đủ điều kiện thì thông báo", "Công văn", "14 ngày"], ["", "", "Nếu đủ điều kiện thì trình", "Tờ trình", ""], ["B4", "Liên thông", "3 ngày"], ["Tổng thời gian thực hiện", "", "18 ngày"]];
  const para = t => "<w:p><w:r><w:t>" + t + "</w:t></w:r></w:p>";
  const xml = "<w:body>" + para("A. CẤP TỈNH") + para("1. Hỗ trợ cácbon rừng") + para("- Thời gian giải quyết: 18 ngày làm việc") + "<w:tbl>" + bang.map(tr).join("") + "</w:tbl></w:body>";
  const q = nq.trichXuat(xml).ds[0]; assert.equal(q.id, "t1"); assert.equal(q.ten, "Hỗ trợ các-bon rừng"); assert.deepEqual(J(q.buoc.map(b => b.tt)), ["B1", "B2", "B3", "B4"]);
  assert.equal(q.buoc[1].ai, "Lãnh đạo Phòng"); assert.equal(q.buoc[2].nhanh.length, 1); assert.equal(q.buoc[3].ai, ""); assert.equal(q.buoc[3].ngay, 3);
  assert.equal(q.buoc.reduce((s, b) => s + b.ngay, 0), 18); assert.equal(q.tongBang, "18 ngày");
  assert.throws(() => nq.kiemTra({ ds: [Object.assign({}, q, { tongBang: "19 ngày", tong: "19 ngày" })] }), /Cần 9 bảng|tổng các bước/);
  assert.equal(nq.phanSo("1/2 ngày"), 0.5); assert.equal(nq.phanSo("03 ngày"), 3); assert.equal(nq.phanSo("1/4  ngày"), 0.25); assert.ok(isNaN(nq.phanSo("")));
});
test("công cụ nhập thủ tục: sửa chính tả có ghi lại, kể cả lỗi nằm ở chỗ xuống dòng", () => {
  const r = nt.suaChinhTa("một sốhính\nsách và cuẩ hồ sơ, cácbon rừng, cuẩ hồ sơ");
  assert.equal(r.txt, "một số chính\nsách và của hồ sơ, các-bon rừng, của hồ sơ"); assert.deepEqual(J(r.ghi.map(x => x.so)), [1, 2, 1]);
  assert.deepEqual(J(nt.suaChinhTa("sạch").ghi), []);
});
