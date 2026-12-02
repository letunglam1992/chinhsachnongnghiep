"use strict";
const J = x => JSON.parse(JSON.stringify(x)); // đưa dữ liệu từ ngữ cảnh vm về cùng "prototype"
const test = require("node:test"), assert = require("node:assert/strict"), { nap } = require("./nap");
const C = nap();
const vb = id => C.vbPartOf(C.byId(id)).p.map(x => x[1]).join(" ");
const so = s => (s.match(/\d[\d.,]*\d|\d/g) || []);

// Mỗi chính sách: các cụm số liệu PHẢI có nguyên văn trong khoản tương ứng, và các con số của chúng PHẢI có trong phần tóm lược.
const SUCTHAT = {
  d4: ["8,4%/năm", "5.000 triệu đồng/dự án", "tối đa 100 triệu đồng", "04 năm (48 tháng)"],
  d5: ["4.900 cây/ha", "10 triệu đồng/ha", "100 cây/ha", "9 triệu đồng/ha", "10 ha/tổ chức", "85%"],
  "d6-1": ["1.500 triệu đồng/dự án", "3,0 ha", "0,5 triệu cây", "40%", "30%", "31 tháng 12 năm 2027"],
  "d6-2": ["2.500 triệu đồng/vườn", "02 vườn", "0,5 ha", "2.000 cây giống gốc", "50%"],
  "d6-3": ["500 triệu đồng/ha", "5.000 triệu đồng/dự án", "30 ha", "50 triệu đồng/mã số vùng trồng", "07 năm", "80%", "30 tháng", "30 tháng 6 năm 2029"],
  "d7-1": ["5.000 đồng/kg", "2.000 đồng/kg", "3.000 đồng/kg", "10.000 đồng/kg hơi", "300 triệu đồng"],
  "d7-2": ["0,4 triệu đồng/ha", "1.500 triệu đồng/dự án", "03 dự án"],
  "d7-3": ["100%", "200 triệu đồng/dự án", "12 tháng"],
  "d7-4": ["50%", "01 triệu đồng/hộ gia đình", "10 triệu đồng/tổ chức"],
  "d7-5": ["05 triệu đồng/ha"],
  "d7-6": ["50% chi phí mua", "200 triệu đồng/tàu bay", "700 ha/năm", "06 tháng"],
  "d7-7": ["70%", "100 triệu đồng"],
  "d7-8": ["50 triệu đồng/điểm"],
  "d7-9": ["10 triệu đồng/tổ chức, cá nhân"],
  "d7-10": ["50%", "50 kWp/hệ thống", "150 triệu đồng/hệ thống"],
  d8: ["50%", "50 triệu đồng/ha", "10.000 triệu đồng/dự án", "05 năm", "25%", "300 ha", "03 dự án"],
  d9: ["02 triệu đồng/tổ chức cộng đồng/tháng", "24 tháng"]
};

test("17 chính sách, mã định danh duy nhất, đủ trường", () => {
  assert.equal(C.CS.length, 17);
  assert.equal(new Set(C.CS.map(c => c.id)).size, 17);
  for (const c of C.CS) {
    for (const k of ["ma", "ten", "nhom", "tt", "dt", "tq", "hs"]) assert.ok(c[k] && String(c[k]).length >= 2, c.id + " thiếu " + k);
    for (const k of ["muc", "dk", "pt", "who"]) assert.ok(Array.isArray(c[k]) && c[k].length, c.id + " thiếu " + k);
    assert.ok(c.hs.split("; ").length >= 1);
    assert.ok(C.NHOM[c.nhom], c.id + " nhóm lạ");
    c.who.forEach(w => assert.ok(C.WHO[w], c.id + " đối tượng lạ " + w));
  }
});
test("Nguyên văn: 13 điều đúng thứ tự, có căn cứ ban hành", () => {
  assert.deepEqual(J(C.VB.map(v => v.d)), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]);
  assert.ok(C.CANCU.length >= 15);
  assert.ok(C.VB.every(v => v.p.length > 0));
});
test("Mỗi chính sách có đoạn nguyên văn tương ứng", () => {
  for (const c of C.CS) { const v = C.vbPartOf(c); assert.ok(v && v.p.length, c.id); }
  assert.match(vb("d7-6"), /tàu bay không người lái/);
  assert.ok(!/tàu bay/.test(vb("d7-5")), "khoản 5 Điều 7 không được lẫn khoản 6");
});
test("Số liệu: cụm trong nguyên văn và con số có trong tóm lược", () => {
  for (const [id, cum] of Object.entries(SUCTHAT)) {
    const goc = vb(id), c = C.byId(id), tl = [c.tt, c.muc.join(" "), c.dk.join(" "), c.pt.join(" "), c.duy].join(" ");
    for (const x of cum) {
      assert.ok(goc.includes(x), id + ": nguyên văn không có “" + x + "”");
      for (const n of so(x)) assert.ok(tl.includes(n) || tl.includes(n.replace(/\./g, "")), id + ": tóm lược thiếu số " + n + " (của “" + x + "”)");
    }
  }
});
test("Tình huống, lưu ý, mẫu hợp lệ", () => {
  C.TINHHUONG.forEach(t => t.ids.forEach(id => assert.ok(C.byId(id), "tình huống trỏ id lạ " + id)));
  assert.ok(C.LUUY.length >= 14); C.LUUY.forEach(l => assert.ok(l.t && l.d && l.c && l.n));
  assert.deepEqual(J(C.MAU.map(m => m.so)), ["01", "02", "03", "04"]);
  C.DIEU.forEach(d => { if (d.cs) assert.ok(C.byId(d.cs)); });
});
test("Thời hạn rút ngắn chỉ ở Điều 5 và khoản 4 Điều 7", () => {
  assert.deepEqual(J(C.CS.filter(c => c.ngan).map(c => c.id)), ["d5", "d7-4"]);
  assert.deepEqual(J(C.CS.filter(c => c.chung).map(c => c.id)), ["d5", "d7-4"]);
});
