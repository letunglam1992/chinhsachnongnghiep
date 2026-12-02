#!/usr/bin/env node
/* Sinh js/nguyen-van.js (nguyên văn Điều 1–13 và căn cứ ban hành) từ tệp Word (.docx) của Nghị quyết.
 * Dùng: node cong-cu/nhap-nguyen-van.js <đường-dẫn.docx|.doc> [đầu-ra=js/nguyen-van.js]
 * Không cần thư viện ngoài. Chỉ ĐỌC dữ liệu văn bản trong word/document.xml; không chạy macro nhúng trong tệp. */
"use strict";
const fs = require("fs"), zlib = require("zlib"), path = require("path");

function docZip(buf, ten) { // đọc mục lục trung tâm của ZIP; chịu được mục trùng tên
  let e = -1; for (let i = buf.length - 22; i >= Math.max(0, buf.length - 70000); i--) if (buf.readUInt32LE(i) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error("Không phải tệp .docx hợp lệ (thiếu EOCD)");
  let n = buf.readUInt16LE(e + 10), p = buf.readUInt32LE(e + 16);
  for (let k = 0; k < n; k++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error("Mục lục ZIP hỏng");
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20), nl = buf.readUInt16LE(p + 28), el = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nl);
    if (name === ten) {
      const lnl = buf.readUInt16LE(off + 26), lel = buf.readUInt16LE(off + 28), ds = off + 30 + lnl + lel, raw = buf.subarray(ds, ds + csize);
      return method === 0 ? raw : zlib.inflateRawSync(raw);
    }
    p += 46 + nl + el + cl;
  }
  throw new Error("Không thấy " + ten + " trong tệp");
}
const un = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");

function trichDong(xml) {
  return (xml.match(/<w:p[ >].*?<\/w:p>/gs) || []).map(p => un((p.replace(/<w:tab\/>/g, "\t").match(/<w:t(?: [^>]*)?>.*?<\/w:t>/gs) || []).map(t => t.replace(/^<w:t[^>]*>/, "").replace(/<\/w:t>$/, "")).join("")));
}
function phanTich(dong) {
  const i0 = dong.findIndex(l => l.trim() === "Chương I"), i1 = dong.findIndex(l => l.startsWith("Nơi nhận"));
  if (i0 < 0 || i1 < 0) throw new Error("Không nhận ra cấu trúc Nghị quyết (thiếu 'Chương I' hoặc 'Nơi nhận')");
  const cancu = dong.slice(0, i0).map(l => l.trim()).filter(l => /^(Căn cứ|Xét |Hội đồng nhân dân ban hành)/.test(l));
  const VB = []; let cur = null, chuong = null, cho = false;
  for (const raw of dong.slice(i0, i1)) {
    const s = raw.trim(); if (!s) continue;
    let m = s.match(/^Chương ([IVX]+)$/); if (m) { chuong = "Chương " + m[1]; cho = true; continue; }
    if (cho && !/^Điều /.test(s)) { chuong += ". " + s; cho = false; continue; } cho = false;
    m = s.match(/^Điều (\d+)\. (.*)$/);
    if (m) { cur = { d: +m[1], t: m[2].trim(), p: [] }; if (chuong) { cur.c = chuong; chuong = null; } VB.push(cur); continue; }
    if (!cur) continue;
    cur.p.push([/^\d+\.\s/.test(s) ? 1 : (/^[a-zđ]\)\s/.test(s) ? 2 : 0), s]);
  }
  return { cancu, VB };
}
function kiemTra(VB) {
  const ds = VB.map(v => v.d); if (ds.join() !== [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].join()) throw new Error("Số Điều không đúng thứ tự 1–13: " + ds.join(","));
  VB.forEach(v => { if (!v.p.length) throw new Error("Điều " + v.d + " không có nội dung"); });
}
if (require.main === module) {
  const vao = process.argv[2], ra = process.argv[3] || path.join(__dirname, "..", "js", "nguyen-van.js");
  if (!vao) { console.error("Dùng: node cong-cu/nhap-nguyen-van.js <tệp.docx> [đầu-ra]"); process.exit(1); }
  const { cancu, VB } = phanTich(trichDong(docZip(fs.readFileSync(vao), "word/document.xml").toString("utf8")));
  kiemTra(VB);
  fs.writeFileSync(ra, "/* TỆP SINH TỰ ĐỘNG bởi cong-cu/nhap-nguyen-van.js từ tệp Word của Nghị quyết. Không sửa tay. */\nvar CANCU=" + JSON.stringify(cancu) + ";\nvar VB=" + JSON.stringify(VB) + ";\n");
  console.log("Đã ghi " + ra + ": " + VB.length + " điều, " + VB.reduce((a, v) => a + v.p.length, 0) + " đoạn, " + cancu.length + " căn cứ.");
}
module.exports = { docZip, trichDong, phanTich, kiemTra };
