"use strict";
const J = x => JSON.parse(JSON.stringify(x)); // đưa dữ liệu từ ngữ cảnh vm về cùng "prototype"
const test = require("node:test"), assert = require("node:assert/strict"), { nap } = require("./nap");
const C = nap();
const ids = r => r.cs.map(x => x.p.id);

test("chuẩn hóa không dấu giữ nguyên độ dài", () => {
  for (const s of ["Đường Điện mặt trời", "Hỗ trợ lãi suất", "dạng tổ hợp (nếu có)"]) assert.equal(C.norm(s).length, s.length);
  assert.equal(C.norm("Đ"), "d"); assert.equal(C.norm("Hợp tác xã"), "hop tac xa");
});
test("từ khóa thông dụng, có dấu và không dấu", () => {
  assert.equal(ids(C.search("flycam"))[0], "d7-6");
  assert.equal(ids(C.search("drone"))[0], "d7-6");
  assert.equal(ids(C.search("tàu bay"))[0], "d7-6");
  assert.equal(ids(C.search("ca phe"))[0], "d5");
  assert.equal(ids(C.search("cà phê"))[0], "d5");
  assert.equal(ids(C.search("dien mat troi"))[0], "d7-10");
  assert.equal(ids(C.search("lai suat"))[0], "d4");
  assert.ok(ids(C.search("vay von ngan hang")).includes("d4"));
  assert.ok(ids(C.search("carbon")).includes("d7-2"));
});
test("tra theo số hiệu Điều, khoản, mẫu", () => {
  assert.deepEqual(J(ids(C.search("khoan 6 dieu 7"))), ["d7-6"]);
  assert.deepEqual(J(ids(C.search("khoản 10 điều 7"))), ["d7-10"]);
  assert.deepEqual(J(ids(C.search("dieu 4"))), ["d4"]);
  assert.equal(C.search("dieu 7").cs.length, 10);
  const m = C.search("mau 04"); assert.equal(m.cs.length, 0); assert.deepEqual(J(m.mau.map(x => x.so)), ["04"]);
});
test("tìm trong nguyên văn", () => {
  const r = C.search("tỷ lệ cây sống"); assert.ok(r.vb.length >= 3);
  assert.ok(C.search("hoàn trả").vb.some(e => e.d === 3));
});
test("không có kết quả cho từ vô nghĩa", () => { const r = C.search("xyzabc"); assert.equal(r.tong, 0); assert.ok(!r.sua); });
test("sửa lỗi gõ", () => {
  const a = C.search("tau bai khong nguoi lai"); assert.ok(a.sua && /tau bay/.test(a.sua)); assert.equal(a.cs[0].p.id, "d7-6");
  const b = C.search("dien mat troy"); assert.ok(b.sua); assert.equal(b.cs[0].p.id, "d7-10");
  const c = C.search("huu coo"); assert.ok(c.sua); assert.ok(c.tong > 0);
  const d = C.search("ca phe"); assert.ok(!d.sua, "từ đúng không bị sửa");
});
test("bộ tính khoảng cách Levenshtein", () => {
  assert.equal(C.lev("tau", "tau", 2), 0); assert.equal(C.lev("tau", "tai", 2), 1); assert.ok(C.lev("abcdef", "uvwxyz", 2) > 2);
});
