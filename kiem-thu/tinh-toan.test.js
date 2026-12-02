"use strict";
const J = x => JSON.parse(JSON.stringify(x)); // đưa dữ liệu từ ngữ cảnh vm về cùng "prototype"
const test = require("node:test"), assert = require("node:assert/strict"), zlib = require("node:zlib"), { nap } = require("./nap");
const C = nap(), cz = require("../cong-cu/nhap-nguyen-van.js");
const kh = d => C.TT.thoiHan.khoa(d);

test("bộ tính: lãi suất tín dụng (Điều 4)", () => {
  assert.equal(C.tinhCalc("loan", 0, { debt: 3000, rate: 9.5, months: 24 }).amt, 504);          // 3000 × 8,4% × 2 năm
  assert.equal(C.tinhCalc("loan", 0, { debt: 2000, rate: 6, months: 12 }).amt, 120);            // lãi thực tế thấp hơn 8,4%
  const t = C.tinhCalc("loan", 0, { debt: 100000, rate: 10, months: 48 }); assert.equal(t.amt, 5000); assert.ok(t.capped);
  assert.equal(C.tinhCalc("loan", 1, { debt: 100000, rate: 10, months: 48 }).amt, 100);          // cá nhân tối đa 100 triệu
  assert.ok(C.tinhCalc("loan", 0, { debt: 50, rate: 9, months: 12 }).w.length, "dưới hạn mức vay phải cảnh báo");
});
test("bộ tính: cà phê, sâm, hữu cơ, tàu bay, vùng nguyên liệu", () => {
  assert.equal(C.tinhCalc("coffee", 0, { area: 3, cost: 20 }).amt, 30);
  assert.equal(C.tinhCalc("coffee", 1, { area: 3, cost: 20 }).amt, 27);
  assert.equal(C.tinhCalc("coffee", 0, { area: 25, cost: 100 }).amt, 100);                        // diện tích bị chặn 10 ha
  assert.equal(C.tinhCalc("ginseng", 0, { area: 5, cost: 800 }).amt, 2000);                       // 50% × 800 = 400 triệu/ha × 5
  assert.equal(C.tinhCalc("ginseng", 1, { area: 10, cost: 2000 }).amt, 5000);                     // 500 triệu/ha × 10 = trần 5.000
  assert.equal(C.tinhCalc("organic", 0, { qty: 20000 }).amt, 100);
  assert.equal(C.tinhCalc("organic", 3, { qty: 100000 }).amt, 300);                               // trần 300 triệu
  assert.equal(C.tinhCalc("uav", 0, { cost: 250 }).amt, 125);
  assert.equal(C.tinhCalc("uav", 0, { cost: 1000 }).amt, 200);
  assert.equal(C.tinhCalc("solar", 0, { cost: 400, kwp: 30 }).amt, 150);                       // 50% × 400 = 200, trần 150
  assert.equal(C.tinhCalc("solar", 0, { cost: 200, kwp: 30 }).amt, 100);
  assert.equal(C.tinhCalc("raw", 0, { cost: 8000, area: 400 }).amt, 4000);
  assert.equal(C.tinhCalc("raw", 0, { cost: 40000, area: 400 }).amt, 10000);
  assert.ok(C.tinhCalc("raw", 0, { cost: 8000, area: 200 }).w.length, "dưới 300 ha phải cảnh báo");
  assert.equal(C.tinhCalc("comm", 0, { months: 30 }).amt, 48);
});
test("đọc số tiền bằng chữ", () => {
  const c = { 0: "Không đồng", 5: "Năm đồng", 15: "Mười lăm đồng", 21: "Hai mươi mốt đồng", 105: "Một trăm lẻ năm đồng", 1000: "Một nghìn đồng", 1005000: "Một triệu không trăm lẻ năm nghìn đồng", 2500000000: "Hai tỷ năm trăm triệu đồng", 125340000: "Một trăm hai mươi lăm triệu ba trăm bốn mươi nghìn đồng" };
  for (const [n, s] of Object.entries(c)) assert.equal(C.docTien(+n), s, n);
});
test("thời hạn giải quyết: 19 ngày làm việc, qua dịp Tết Dương lịch", () => {
  const x = C.tinhThoiHan("2026-12-14", false);
  assert.equal(kh(x.t1.ngayHen), "2027-01-05"); assert.equal(kh(x.tt.ngayHen), "2027-01-11"); assert.ok(x.khop);
  assert.equal(kh(x.t4.ngayHen), "2027-01-18");
});
test("thời hạn rút ngắn 10 ngày làm việc (Điều 5, khoản 4 Điều 7)", () => {
  const x = C.tinhThoiHan("2026-12-14", true);
  assert.equal(kh(x.t1.ngayHen), "2026-12-23"); assert.equal(kh(x.tt.ngayHen), "2026-12-28"); assert.ok(x.khop);
});
test("thời hạn: cảnh báo Tết tạm tính; ngày không hợp lệ", () => {
  assert.ok(C.tinhThoiHan("2027-01-28", false).cb.some(c => /TẠM TÍNH/.test(c)));
  assert.equal(C.tinhThoiHan("", false), null);
});
test("Mẫu 01, 02: dựng khối, tổng kinh phí, số tiền bằng chữ", () => {
  const M1 = Object.assign({}, C.M1_RONG, { ten: "HTX Chiềng Mai", hotro: "125340000" });
  const M2 = { ten: "", cs: "Tàu bay", rows: [{ nd: "a", dvt: "cái", kl: "1", cp: "250", mh: "50%", kp: "125.34" }, { nd: "b", dvt: "", kl: "", cp: "", mh: "", kp: "10" }] };
  const k = C.mauKhoi(M1, M2), j = JSON.stringify(k.tatca);
  assert.match(j, /HTX Chiềng Mai/); assert.match(j, /Một trăm hai mươi lăm triệu ba trăm bốn mươi nghìn đồng/);
  assert.equal(k.m2.find(b => b.k === "bang").chan[1], "135,34");
  const M3 = { ten: "", cs: "", rows: [{ nd: "", dvt: "", kl: "", cp: "", mh: "", kp: "0,1" }, { nd: "", dvt: "", kl: "", cp: "", mh: "", kp: "0,2" }] };
  assert.equal(C.mauKhoi(M1, M3).m2.find(b => b.k === "bang").chan[1], "0,3");
});
test("xuất .docx: gói ZIP hợp lệ, CRC đúng, nội dung đủ", () => {
  const M1 = Object.assign({}, C.M1_RONG, { ten: "Hộ ông Nguyễn Văn A", hotro: "5000000", nd: "Mua <tàu bay> & phụ kiện" });
  const M2 = { ten: "", cs: "", rows: [{ nd: "x", dvt: "", kl: "", cp: "", mh: "", kp: "5" }] };
  const u8 = C.taoDocx(C.mauKhoi(M1, M2).tatca), buf = Buffer.from(u8);
  const xml = cz.docZip(buf, "word/document.xml").toString("utf8");
  assert.match(xml, /ĐƠN ĐỀ NGHỊ HỖ TRỢ/); assert.match(xml, /Bằng chữ: Năm triệu đồng/); assert.match(xml, /Mua &lt;tàu bay&gt; &amp; phụ kiện/);
  assert.match(xml, /w:br w:type="page"/); assert.match(xml, /<w:tbl>/);
  for (const ten of ["[Content_Types].xml", "_rels/.rels", "word/styles.xml", "word/_rels/document.xml.rels"]) assert.ok(cz.docZip(buf, ten).length > 50, ten);
  // CRC trong mục lục trung tâm khớp dữ liệu
  const e = buf.length - 22, n = buf.readUInt16LE(e + 10); let p = buf.readUInt32LE(e + 16);
  for (let i = 0; i < n; i++) { const crc = buf.readUInt32LE(p + 16), nl = buf.readUInt16LE(p + 28), off = buf.readUInt32LE(p + 42), sz = buf.readUInt32LE(p + 20), ds = off + 30 + buf.readUInt16LE(off + 26) + buf.readUInt16LE(off + 28); assert.equal(zlib.crc32(buf.subarray(ds, ds + sz)), crc); p += 46 + nl; }
});
test("công cụ nhập văn bản: đọc ZIP và dựng cấu trúc", () => {
  const xml = ["Căn cứ A;", "Chương I", "QUY ĐỊNH CHUNG", "Điều 1. Phạm vi", "Nội dung 1", "1. Khoản", "a) Điểm", "Nơi nhận:"].map(t => "<w:p><w:r><w:t>" + t + "</w:t></w:r></w:p>").join("");
  const ph = cz.phanTich(cz.trichDong(xml));
  assert.deepEqual(J(ph.cancu), ["Căn cứ A;"]); assert.equal(ph.VB[0].c, "Chương I. QUY ĐỊNH CHUNG");
  assert.deepEqual(J(ph.VB[0].p.map(x => x[0])), [0, 1, 2]);
  assert.throws(() => cz.kiemTra(ph.VB), /thứ tự/);
});

test("soạn thư giải đáp, kiến nghị, phản ánh gửi hộp thư của Sở", () => {
  const f = { loai: "Phản ánh", ten: "Lò Văn A", dv: "Bản Mai, xã Chiềng Mai", dt: "0912345678", em: "a@example.com", cs: "d7-6", nd: "Hồ sơ nộp đã quá 19 ngày làm việc nhưng chưa có kết quả." };
  const r = C.soanThu(f), u = new URL(r.href);
  assert.equal(r.to, "snnmt@sonla.gov.vn"); assert.equal(u.protocol, "mailto:"); assert.equal(u.pathname, "snnmt@sonla.gov.vn");
  assert.equal(u.searchParams.get("subject"), "[Chính sách nông nghiệp - NQ 42/2026/NQ-HĐND] Phản ánh về Khoản 6 Điều 7");
  const b = u.searchParams.get("body");
  assert.match(b, /Kính gửi Sở Nông nghiệp và Môi trường tỉnh Sơn La/); assert.match(b, /Chính sách liên quan: Khoản 6 Điều 7\. Hỗ trợ sử dụng tàu bay/);
  assert.match(b, /- Họ và tên: Lò Văn A/); assert.match(b, /- Điện thoại: 0912345678/); assert.match(b, /đã quá 19 ngày làm việc/);
  assert.ok(r.ok && !r.dai); assert.ok(!/\n\n\n/.test(b), "không có hai dòng trống liên tiếp");
});
test("soạn thư: thiếu nội dung, loại lạ, nội dung quá dài", () => {
  assert.equal(C.soanThu({ loai: "Giải đáp", nd: "ngắn" }).ok, false);
  const x = C.soanThu({ loai: "không có", nd: "Nội dung đủ dài để hợp lệ." }); assert.match(x.subject, /Giải đáp$/); assert.ok(x.ok);
  const dai = C.soanThu({ loai: "Kiến nghị", nd: "Một câu rất dài ".repeat(200) }); assert.ok(dai.dai);
  assert.ok(!/undefined|null/.test(C.soanThu({}).body));
});
