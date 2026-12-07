"use strict";
const J = x => JSON.parse(JSON.stringify(x));
const test = require("node:test"), assert = require("node:assert/strict"), { nap } = require("./nap"), nt = require("../cong-cu/nhap-tthc.js"), cz = require("../cong-cu/nhap-nguyen-van.js");
const C = nap(), nm = s => C.norm(s).replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();

test("9 thủ tục (4 cấp tỉnh, 5 cấp xã), quyết định 3044/QĐ-UBND, đủ 11 mục", () => {
  assert.equal(C.TTHC.length, 9); assert.equal(C.TTHC.filter(t => t.cap === "tinh").length, 4); assert.equal(C.TTHC.filter(t => t.cap === "xa").length, 5);
  assert.deepEqual(J(C.TTHC.map(t => t.id)), ["t1", "t2", "t3", "t4", "x1", "x2", "x3", "x4", "x5"]);
  assert.equal(C.TTHC_QD.so, "3044/QĐ-UBND"); assert.equal(C.TTHC_QD.ngay, "06/12/2026");
  for (const t of C.TTHC) {
    assert.ok(t.ten.length > 10 && t.buoc.length >= 3 && t.cachThuc.length === 3 && t.thanhPhan.length >= 1 && t.doiTuong.length && t.dieuKien.length && t.mau.length && t.coQuan.length, t.id);
    assert.equal(t.soLuong, "01 bộ."); assert.match(t.phi, /^Không/); assert.match(t.ketQua, /Mẫu số 03/); assert.match(t.canCu, /42\/2026\/NQ-HĐND/);
    assert.match(t.buoc[0].b, /Bước 1/); assert.ok(t.buoc.every(b => b.t && /Bước \d/.test(b.b)), t.id + " bước thiếu tiêu đề");
  }
});
test("thời hạn: 10 ngày làm việc ở cấp xã số 2, 3; còn lại 19 ngày", () => {
  assert.deepEqual(J(C.TTHC.map(t => C.soNgayTT(t))), [19, 19, 19, 19, 19, 10, 10, 19, 19]);
  C.TTHC.forEach(t => assert.match(t.thoiHan, /không bao gồm thời gian chi trả/));
});
test("nơi nộp lấy từ Bước 1", () => {
  C.TTHC.filter(t => t.cap === "tinh").forEach(t => assert.match(C.noiNop(t), /Sở Nông nghiệp và Môi trường tại Trung tâm Phục vụ hành chính công cấp tỉnh/));
  C.TTHC.filter(t => t.cap === "xa").forEach(t => assert.match(C.noiNop(t), /Trung tâm Phục vụ hành chính công cấp xã/));
});
test("ánh xạ chính sách ↔ thủ tục đầy đủ và nhất quán", () => {
  assert.deepEqual(J(Object.keys(C.TTHC_CS).sort()), J(C.CS.map(c => c.id).sort()));
  const dung = new Set(); Object.values(C.TTHC_CS).forEach(a => a.forEach(id => { assert.ok(C.tthcById(id), id); dung.add(id); })); assert.equal(dung.size, 9, "mọi thủ tục phải có chính sách");
  assert.equal(C.capDuyet(C.byId("d4")), "ca-hai"); assert.equal(C.capDuyet(C.byId("d8")), "tinh"); assert.equal(C.capDuyet(C.byId("d5")), "xa");
  for (const c of C.CS) { const cd = C.capDuyet(c); assert.ok(["tinh", "xa", "ca-hai"].includes(cd)); if (c.id !== "d4") assert.equal(cd === "tinh", /^UBND tỉnh phê duyệt/.test(c.tq), c.id + ": cấp duyệt theo thủ tục khác cột Thẩm quyền"); }
  assert.ok(C.TTHC_GHI_CHU.x4 && C.TTHC_GHI_CHU.t1 && C.TTHC_GHI_CHU.x1);
});
test("đối chiếu: hồ sơ theo Phụ lục II nằm trong thành phần hồ sơ của thủ tục (trừ cấp xã số 4, đã ghi chú)", () => {
  for (const [pid, ids] of Object.entries(C.TTHC_CS)) for (const id of ids) {
    const hay = nm(C.tthcById(id).thanhPhan.join(" ")), miss = C.dsHoSo(C.byId(pid)).filter(x => !hay.includes(nm(x).slice(0, 40)));
    if (id === "x4") assert.ok(miss.length > 0, "x4 đã đủ tài liệu? cập nhật TTHC_GHI_CHU.x4"); else assert.equal(miss.length, 0, pid + " → " + id + " thiếu: " + miss[0]);
  }
});
test("chọn thủ tục theo nhu cầu và địa bàn", () => {
  assert.deepEqual(J(C.chonThuTuc("vay", false, false).tt.map(t => t.id)), ["x1"]);                  // cá nhân, một xã: cấp xã
  for (const [x, dn] of [[true, false], [false, true], [true, true]]) assert.deepEqual(J(C.chonThuTuc("vay", x, dn).tt.map(t => t.id)), ["t1"], "vay x=" + x + " dn=" + dn);   // theo điểm d khoản 3 Điều 11 NQ: DN, HTX hoặc từ 2 xã: cấp tỉnh
  assert.deepEqual(J(C.chonThuTuc("sam", true).tt.map(t => t.id)), ["t2"]); assert.equal(C.chonThuTuc("sam", true).canh.length, 0);
  assert.deepEqual(J(C.chonThuTuc("ca-phe", false).tt.map(t => t.id)), ["x2"]); assert.equal(C.chonThuTuc("ca-phe", false).canh.length, 0);
  assert.equal(C.chonThuTuc("ca-phe", true).canh.length, 1, "từ 2 xã trở lên, thủ tục cấp xã: phải cảnh báo");
  assert.deepEqual(J(C.chonThuTuc("huu-co", false).tt.map(t => t.id)), ["x4"]); assert.deepEqual(J(C.chonThuTuc("quy-trinh", false).tt.map(t => t.id).sort()), ["t3", "x3", "x4"]);
  assert.deepEqual(J(C.chonThuTuc("khong-co", false)), { tt: [], canh: [], tinh: false });
  assert.equal(C.chonThuTuc("ca-phe", true).tinh, true); assert.equal(C.chonThuTuc("ca-phe", false).tinh, false); assert.equal(C.chonThuTuc("sam", false).tinh, true);
});
test("danh mục hồ sơ dạng văn bản và phiếu tóm tắt có thủ tục", () => {
  const t = C.tthcById("x2"), x = C.hoSoTthcText(t, { "tt:x2:0": true, "d5:2": true });
  assert.match(x, /\[x\] Danh sách hộ gia đình, cá nhân đề nghị hỗ trợ theo Mẫu số 04/); assert.match(x, /Nơi nộp: .*cấp xã/); assert.match(x, /Phí, lệ phí: Không/); assert.match(x, /\[x\] Giấy tờ chứng minh quyền sử dụng/);
  const tt = C.tomTatText(C.byId("d4")); assert.match(tt, /Cấp tỉnh số 1/); assert.match(tt, /Cấp xã số 1/);
});
test("tìm kiếm có thủ tục hành chính", () => {
  assert.equal(C.search("trung tam phuc vu hanh chinh cong").tt.length, 9);
  assert.ok(C.search("flycam").tt.length >= 1 || C.search("tau bay khong nguoi lai").tt.some(t => t.id === "x4"));
  assert.equal(C.search("khoan 6 dieu 7").tt.length, 0);
});
test("Mẫu số 03: nội dung, số tiền bằng chữ, cấp xã", () => {
  const M = Object.assign({}, C.M3_RONG, { cap: "xa", donVi: "Chiềng Mai", tenCS: "Hỗ trợ tàu bay không người lái", doiTuong: "HTX Chiềng Mai", tien: "125340000", dtNgay: "2026-12-20", namDT: "03" });
  const j = JSON.stringify(C.mauKhoi03(M));
  for (const k of ["Mẫu số 03", "XÃ/PHƯỜNG Chiềng Mai", "Hỗ trợ tàu bay không người lái", "125.340.000", "Một trăm hai mươi lăm triệu ba trăm bốn mươi nghìn đồng", "ngày 20 tháng 12 năm 2026", "duy trì mục đích sử dụng trong thời hạn 03 năm", "khoản 6 Điều 3", "Điều 3. Quyết định này có hiệu lực"]) assert.ok(j.includes(k), k);
  assert.ok(JSON.stringify(C.mauKhoi03(C.M3_RONG)).includes("TỈNH SƠN LA"));
});
test("Mẫu số 04: dán từ Excel, tổng hộ và kinh phí, bảng 7 cột", () => {
  const raw = "Lò Văn A\t012345678901\tBản Mai\tTái canh 1,5 ha\t12.000.000\nQuàng Thị B;012345678902;Bản Pom;Che bóng 2 ha;8000000\n\n";
  const ho = C.parseHo(raw); assert.equal(ho.length, 2); assert.equal(ho[1].ten, "Quàng Thị B"); assert.equal(C.tongHo(ho), 20000000);
  const b = C.mauKhoi04(Object.assign({}, C.M4_RONG, { raw })).find(x => x.k === "bang");
  assert.equal(b.dau.length, 7); assert.equal(b.hang.length, 2); assert.deepEqual(J(b.hang[0].slice(0, 6)), ["1", "Lò Văn A", "012345678901", "Bản Mai", "Tái canh 1,5 ha", "12.000.000"]); assert.deepEqual(J(b.chan), ["Tổng cộng: 2 hộ", "20.000.000"]);
  const xml = cz.docZip(Buffer.from(C.taoDocx(C.mauKhoi04(Object.assign({}, C.M4_RONG, { raw })))), "word/document.xml").toString("utf8");
  assert.match(xml, /gridSpan w:val="5"/); assert.match(xml, /Tổng cộng: 2 hộ/); assert.equal((xml.match(/<w:gridCol /g) || []).length, 7); assert.match(xml, /Quàng Thị B/);
  assert.equal(C.parseHo("").length, 0); assert.equal(C.mauKhoi04(C.M4_RONG).find(x => x.k === "bang").chan[0], "Tổng cộng: …… hộ");
});
test("công cụ nhập thủ tục: nhóm đoạn theo thụt lề", () => {
  const dong = [{ t: "Bước 1. Nộp hồ sơ.", ind: true }, { t: "Tổ chức, cá nhân chuẩn bị 01 bộ hồ sơ,", ind: true }, { t: "gửi đến Bộ phận tiếp nhận.", ind: false }, { t: "Bộ phận kiểm tra hồ sơ.", ind: true }, { t: "a) Trong 02 ngày", ind: true }, { t: "làm việc.", ind: false }];
  assert.deepEqual(J(nt.nhomDoan(dong)), ["Bước 1. Nộp hồ sơ.", "Tổ chức, cá nhân chuẩn bị 01 bộ hồ sơ, gửi đến Bộ phận tiếp nhận.", "Bộ phận kiểm tra hồ sơ.", "a) Trong 02 ngày làm việc."]);
  assert.deepEqual(J(nt.nhomDoan([{ t: "Nghị quyết số 42/2026/NQ-", ind: true }, { t: "HĐND ngày 19/11/2026", ind: false }])), ["Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026"]);
  assert.throws(() => nt.trichXuat("không phải quyết định"), /Phần II/);
});
