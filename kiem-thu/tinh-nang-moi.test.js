"use strict";
const J = x => JSON.parse(JSON.stringify(x));
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path"), { nap, GOC } = require("./nap");
const C = nap();

test("phiên bản khớp package.json và CHANGELOG, lịch sử cập nhật hợp lệ", () => {
  const pkg = JSON.parse(fs.readFileSync(path.join(GOC, "package.json"), "utf8")), log = fs.readFileSync(path.join(GOC, "CHANGELOG.md"), "utf8");
  assert.equal(C.PHIEN_BAN.so, pkg.version);
  assert.ok(log.includes("## " + C.PHIEN_BAN.so), "CHANGELOG thiếu mục phiên bản hiện tại");
  assert.equal(C.LICH_SU[0].so, C.PHIEN_BAN.so); assert.match(C.PHIEN_BAN.ngay, /^\d{2}\/\d{2}\/\d{4}$/);
  C.LICH_SU.forEach(x => { assert.match(x.so, /^\d+\.\d+\.\d+$/); assert.ok(x.nd.length && x.nd.every(t => t.length > 10)); });
});
test("trích dẫn pháp lý", () => {
  assert.equal(C.trichDan(C.byId("d7-6")), "Khoản 6 Điều 7 Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La");
  assert.equal(C.trichDanDieu(4), "Điều 4 Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La");
});
test("phiếu tóm tắt: đủ mục, đúng thời hạn, có hộp thư và phiên bản", () => {
  for (const p of C.CS) {
    const t = C.tomTatText(p);
    for (const m of ["MỨC HỖ TRỢ", "ĐỐI TƯỢNG", "ĐIỀU KIỆN", "HỒ SƠ", "THẨM QUYỀN", "THỜI HẠN GIẢI QUYẾT", "LƯU Ý CHUNG"]) assert.ok(t.includes(m), p.id + " thiếu " + m);
    assert.ok(t.includes("snnmt@sonla.gov.vn") && t.includes("phiên bản " + C.PHIEN_BAN.so), p.id);
    assert.ok(t.includes(p.ngan ? "10 ngày làm việc" : "19 ngày làm việc"), p.id + " sai thời hạn");
    assert.equal(!!p.duy, t.includes("DUY TRÌ TÀI SẢN"), p.id + " duy trì tài sản");
  }
});
test("quy tắc chung khớp nguyên văn Điều 3", () => {
  const d3 = C.VB.find(v => v.d === 3).p.map(x => x[1]).join(" ");
  for (const k of ["10.000 triệu đồng", "05 năm", "03 năm", "hoàn trả", "Không hỗ trợ trùng lặp"]) assert.ok(d3.includes(k), k);
  assert.ok(C.QUY_TAC_CHUNG.some(x => x.includes("10.000 triệu đồng")) && C.QUY_TAC_CHUNG.some(x => x.includes("05 năm hoặc 03 năm")));
});
test("trợ lý điều kiện: lọc theo đối tượng và nhu cầu", () => {
  C.NHU_CAU.forEach(n => n.ids.forEach(id => assert.ok(C.byId(id), n.id + " trỏ id lạ " + id)));
  const r = C.sangLoc("hgd", ["sam", "tau-bay"]);
  assert.deepEqual(J(r.phu.map(p => p.id)), ["d6-3", "d7-6"]); assert.deepEqual(J(r.khong.map(p => p.id)), ["d6-1", "d6-2"]);   // hộ gia đình không thuộc đối tượng thuê chuyên gia, vườn giống
  assert.deepEqual(J(C.sangLoc("cd", ["thuy-san"]).phu.map(p => p.id)), ["d9"]);
  assert.deepEqual(J(C.sangLoc("hgd", ["thuy-san"]).phu), []);
  assert.deepEqual(J(C.sangLoc("dn", ["vung-nl", "vay"]).phu.map(p => p.id)), ["d8", "d4"]);   // thứ tự theo thứ tự nhu cầu được chọn
  assert.deepEqual(J(C.sangLoc("dn", []).phu), []);
});
test("trợ lý điều kiện: kết luận theo số điều kiện đã tích", () => {
  const p = C.byId("d8"), tick = {};
  assert.deepEqual(J(C.ketLuanDK(p, tick)), { dat: 0, tong: p.dk.length, du: false, thieu: J(p.dk) });
  p.dk.forEach((_, i) => { tick["d8:" + i] = true; }); const k = C.ketLuanDK(p, tick); assert.ok(k.du && k.thieu.length === 0 && k.dat === k.tong);
  tick["d8:1"] = false; assert.equal(C.ketLuanDK(p, tick).thieu.length, 1);
});
test("tìm kiếm: từ đồng nghĩa địa phương", () => {
  const top = q => C.search(q).cs.map(x => x.p.id);
  assert.equal(top("may bay phun thuoc")[0], "d7-6"); assert.equal(top("máy bay phun thuốc")[0], "d7-6");
  assert.ok(top("tam pin").includes("d7-10")); assert.ok(top("nha khoa hoc").includes("d7-3"));
  assert.ok(C.search("thu hoi tien").luuy.length > 0 || C.search("thu hoi tien").vb.length > 0, "thu hồi tiền phải ra phần hoàn trả");
  assert.ok(C.search("bao lau").luuy.length + C.search("bao lau").vb.length > 0);
});

test("danh sách hồ sơ: viết hoa chữ đầu, đủ số mục", () => {
  for (const p of C.CS) { const a = C.dsHoSo(p); assert.equal(a.length, p.hs.split("; ").length); a.forEach(x => assert.equal(x[0], x[0].toUpperCase(), p.id + ": " + x.slice(0, 20))); }
});
