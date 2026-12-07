#!/usr/bin/env node
/* Sinh js/quy-trinh.js (quy trình nội bộ giải quyết 09 thủ tục hành chính) từ Phụ lục II của Quyết định công bố thủ tục (tệp Word .docx).
 * Dùng: node cong-cu/nhap-quy-trinh.js <phu-luc-II.docx> [đầu-ra=js/quy-trinh.js]
 *  - Mỗi thủ tục là một bảng: TT, Trình tự thực hiện, Trách nhiệm thực hiện, Sản phẩm thực hiện, Thời gian thực hiện.
 *  - Hàng gộp ô (cấp tỉnh: "Liên thông UBND tỉnh" chỉ có TT, nội dung, thời gian) và hàng nhánh (thiếu TT và nội dung) được xử lý riêng.
 *  - Tự kiểm tra: đủ 9 bảng; tổng thời gian các bước đúng bằng "Tổng thời gian thực hiện"; lỗi thì dừng, không ghi tệp.
 *  - Sửa lỗi chính tả hiển nhiên (lặp từ "Phòng Phòng", "Chi cục Chi cục", "cácbon"); mọi lần sửa ghi trong QT_SUA_LOI. */
"use strict";
const fs = require("fs"), path = require("path");
const { docZip } = require("./nhap-nguyen-van.js");
const un = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d)).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, "&");
const SUA = [[/\b(Phòng|Chi cục|phòng)\s+\1\b/gi, "$1"], [/cácbon/g, "các-bon"]];
function sua(t, ghi) { let kq = t; for (const [re, thay] of SUA) { const n = (kq.match(re) || []).length; if (n) { kq = kq.replace(re, thay); const k = re.source + " → " + thay; ghi[k] = (ghi[k] || 0) + n; } } return kq; }
function doan(p) { return un((p.match(/<w:(?:t|br|tab)\b[^>]*?(?:\/>|>[\s\S]*?<\/w:t>)/g) || []).map(x => /^<w:br/.test(x) ? "\n" : /^<w:tab/.test(x) ? " " : x.replace(/^<w:t[^>]*>/, "").replace(/<\/w:t>$/, "")).join("")); }
function cacBang(xml) {
  const thanBody = xml.slice(xml.indexOf("<w:body>")), phan = [];
  const re = /<w:tbl>[\s\S]*?<\/w:tbl>|<w:p[ >][\s\S]*?<\/w:p>/g; let m;
  while ((m = re.exec(thanBody))) {
    if (m[0].startsWith("<w:tbl>")) phan.push({ b: (m[0].match(/<w:tr[ >][\s\S]*?<\/w:tr>/g) || []).map(tr => (tr.match(/<w:tc>[\s\S]*?<\/w:tc>/g) || []).map(tc => (tc.match(/<w:p[ >][\s\S]*?<\/w:p>/g) || []).map(doan).map(x => x.trim()).filter(Boolean).join("\n"))) });
    else { const t = doan(m[0]).trim(); if (t) phan.push({ p: t }); }
  }
  return phan;
}
const phanSo = s => { s = String(s || "").toLowerCase().replace(/ngày/g, "").replace(/\s+/g, " ").trim(); let m = s.match(/^(\d+)\s*\/\s*(\d+)$/); if (m) return +m[1] / +m[2]; m = s.match(/^(\d+(?:[.,]\d+)?)$/); return m ? parseFloat(m[1].replace(",", ".")) : NaN; };
function trichXuat(xml) {
  const phan = cacBang(xml), ghi = {}, ds = []; let cap = "tinh", stt = 0, ten = "", tong = "";
  const dem = { tinh: 0, xa: 0 };
  for (let i = 0; i < phan.length; i++) {
    const x = phan[i];
    if (x.p) {
      if (/^A\.\s*CẤP TỈNH/i.test(x.p)) cap = "tinh"; else if (/^B\.\s*CẤP XÃ/i.test(x.p)) cap = "xa";
      else if (/^\d\.\s/.test(x.p)) { stt = parseInt(x.p, 10); ten = sua(x.p.replace(/^\d\.\s*/, ""), ghi).replace(/\s+/g, " "); }
      else if (/^-\s*Thời gian giải quyết/i.test(x.p)) tong = x.p.replace(/^-\s*Thời gian giải quyết:\s*/i, "");
      continue;
    }
    const hang = x.b; if (!hang.length || !/^TT/i.test(hang[0][0] || "")) continue;
    const buoc = []; let tongBang = "";
    for (const r of hang.slice(1)) {
      if (/^Tổng thời gian/i.test(r[0] || "")) { tongBang = r[r.length - 1]; continue; }
      const tt = (r[0] || "").trim();
      if (r.length === 3) { buoc.push({ tt, cv: sua(r[1], ghi), ai: "", sp: "", tg: r[2].trim(), nhanh: [] }); continue; }
      const cv = sua(r[1] || "", ghi), ai = sua(r[2] || "", ghi), sp = sua(r[3] || "", ghi), tg = (r[4] || "").replace(/\s+/g, " ").trim();
      if (!tt && !cv && buoc.length) { buoc[buoc.length - 1].nhanh.push({ ai, sp }); continue; }
      buoc.push({ tt, cv, ai, sp, tg, nhanh: [] });
    }
    buoc.forEach((b, k) => { b.tt = "B" + (k + 1); b.ngay = phanSo(b.tg); });   // đánh số lại liền mạch (văn bản nguồn bỏ trống nhãn B3 ở cấp xã)
    ds.push({ id: (cap === "tinh" ? "t" : "x") + stt, cap, stt, ten, tong: tong || tongBang, tongBang, buoc }); dem[cap]++;
  }
  return { ds, ghi };
}
function kiemTra(r) {
  const e = []; if (r.ds.length !== 9) e.push("Cần 9 bảng quy trình, tìm thấy " + r.ds.length);
  r.ds.forEach(q => {
    const t = q.buoc.reduce((a, b) => a + (isNaN(b.ngay) ? NaN : b.ngay), 0), muc = phanSo(q.tongBang);
    if (isNaN(t)) e.push(q.id + ": có bước thời gian không đọc được"); else if (Math.abs(t - muc) > 1e-9) e.push(q.id + ": tổng các bước " + t + " khác tổng ghi trong bảng " + q.tongBang);
    if (parseFloat(q.tong) !== parseFloat(q.tongBang)) e.push(q.id + ": thời gian giải quyết ghi ở đầu mục (" + q.tong + ") khác tổng trong bảng (" + q.tongBang + ")");
    if (q.buoc.length < 7) e.push(q.id + ": quá ít bước (" + q.buoc.length + ")");
  });
  if (e.length) throw new Error(e.join("\n"));
}
if (require.main === module) {
  const vao = process.argv[2], ra = process.argv[3] || path.join(__dirname, "..", "js", "quy-trinh.js");
  if (!vao) { console.error("Dùng: node cong-cu/nhap-quy-trinh.js <phu-luc-II.docx> [đầu-ra]"); process.exit(1); }
  const r = trichXuat(docZip(fs.readFileSync(vao), "word/document.xml").toString("utf8")); kiemTra(r);
  fs.writeFileSync(ra, "/* TỆP SINH TỰ ĐỘNG bởi cong-cu/nhap-quy-trinh.js từ Phụ lục II (quy trình nội bộ). Không sửa tay. */\nvar QUY_TRINH=" + JSON.stringify(r.ds) + ";\nvar QT_SUA_LOI=" + JSON.stringify(Object.keys(r.ghi).map(k => ({ sua: k, so: r.ghi[k] }))) + ";\n");
  console.log("Đã ghi " + ra + ": " + r.ds.length + " quy trình (" + r.ds.map(q => q.id + "=" + q.buoc.length + " bước/" + q.tongBang).join(", ") + "). Lỗi chính tả đã sửa: " + JSON.stringify(r.ghi));
}
module.exports = { trichXuat, kiemTra, phanSo, cacBang };
