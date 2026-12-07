#!/usr/bin/env node
/* Sinh js/tthc.js (9 thủ tục hành chính, 11 mục mỗi thủ tục) từ Quyết định công bố thủ tục hành chính.
 * Dùng: node cong-cu/nhap-tthc.js <quyet-dinh.pdf | quyet-dinh.txt> [đầu-ra=js/tthc.js]
 *  - Đầu vào .pdf: cần công cụ `pdftotext` (poppler-utils) có trong máy; hoặc đưa vào tệp .txt đã trích bằng `pdftotext -layout`.
 *  - Văn bản gốc được giữ nguyên (kể cả lỗi chính tả của văn bản nguồn); chỉ nối các dòng bị ngắt do xuống dòng.
 *  - Tự kiểm tra: đủ 9 thủ tục (4 cấp tỉnh, 5 cấp xã), mỗi thủ tục đủ 11 mục; lỗi thì dừng, không ghi tệp. */
"use strict";
const fs = require("fs"), path = require("path"), cp = require("child_process");

function layText(vao) {
  if (/\.pdf$/i.test(vao)) { try { return cp.execFileSync("pdftotext", ["-layout", vao, "-"], { encoding: "utf8", maxBuffer: 64 << 20 }); } catch (e) { throw new Error("Không chạy được pdftotext (cài poppler-utils) hoặc đưa vào tệp .txt: " + e.message); } }
  return fs.readFileSync(vao, "utf8");
}
const BAT_DAU = /^(Bước \d+[.:]|[a-zđ]\)\s|- |\d+\.\s)/;
/* Đoạn mới bắt đầu ở dòng thụt lề (văn bản nguồn thụt đầu dòng mỗi đoạn, dòng ngắt do xuống dòng nằm sát lề) hoặc dòng có dấu đầu mục. */
function nhomDoan(dong) {
  const out = [];
  for (const o of dong) { const l = typeof o === "string" ? o : o.t, moi = typeof o === "string" ? true : o.ind; if (!out.length || moi || BAT_DAU.test(l)) out.push(l); else out[out.length - 1] += (/[A-Za-zĐđ0-9]-$/.test(out[out.length - 1]) ? "" : " ") + l; }   // dấu gạch nối cuối dòng (NQ-/HĐND, các-/bon): nối liền
  return out.map(x => x.replace(/\s+/g, " ").trim()).filter(Boolean);
}
/* Sửa lỗi chính tả hiển nhiên của văn bản nguồn (đã được chủ dự án đồng ý). Mọi lần sửa được ghi vào js/tthc.js (biến TTHC_SUA_LOI). */
const SUA_CHINH_TA = [[/sốhính(\s+)sách/g, "số chính$1sách"], [/cuẩ hồ sơ/g, "của hồ sơ"], [/cácbon/g, "các-bon"]];
function suaChinhTa(txt) { const ghi = []; let kq = txt; for (const [re, thay] of SUA_CHINH_TA) { const n = (kq.match(re) || []).length; if (n) { kq = kq.replace(re, thay); ghi.push({ tu: re.source, thanh: thay, so: n }); } } return { txt: kq, ghi }; }
function trichXuat(txt0) {
  const sua = suaChinhTa(txt0), txt = sua.txt;
  const rows = txt.split("\n").map(raw => ({ t: raw.trim(), ind: /^\s{4,}/.test(raw) })).filter(o => o.t && !/^\d{1,3}$/.test(o.t)), all = rows.map(o => o.t);
  const i2 = all.findIndex(l => /^Phần II\./.test(l)); if (i2 < 0) throw new Error("Không thấy 'Phần II. NỘI DUNG CỦA THỦ TỤC HÀNH CHÍNH'");
  const iB = all.findIndex((l, i) => i > i2 && /^B\. CẤP XÃ/.test(l)), iA = all.findIndex((l, i) => i > i2 && /^A\. CẤP TỈNH/.test(l));
  if (iA < 0 || iB < 0) throw new Error("Không thấy mục A. CẤP TỈNH / B. CẤP XÃ");
  const so = (txt.match(/Số:\s*(\d+)\s*\/(QĐ-[A-Z]+)/) || []), ngay = txt.match(/ngày\s+(\d{1,2})\s+tháng\s+(\d{1,2})\s+năm\s+(\d{4})/);
  const meta = { so: so[1] ? so[1] + "/" + so[2] : "", ngay: ngay ? String(ngay[1]).padStart(2, "0") + "/" + String(ngay[2]).padStart(2, "0") + "/" + ngay[3] : "" };
  // vị trí mục (1) của từng thủ tục; tiêu đề = từ dòng "n. ..." gần nhất phía trên
  const starts = [];
  all.forEach((l, i) => { if (i > i2 && /^\(1\)\s*Trình tự thực hiện/.test(l)) { let j = i - 1; while (j > i2 && !/^\d\.\s/.test(all[j])) j--; starts.push({ tieuDe: j, muc1: i }); } });
  if (starts.length !== 9) throw new Error("Cần đúng 9 thủ tục, tìm thấy " + starts.length);
  const ds = [];
  starts.forEach((s, k) => {
    const cap = s.tieuDe < iB ? "tinh" : "xa", ketThuc = k + 1 < starts.length ? starts[k + 1].tieuDe : all.length;
    const stt = parseInt(all[s.tieuDe], 10), ten = all.slice(s.tieuDe, s.muc1).join(" ").replace(/^\d\.\s*/, "").replace(/\s+/g, " ").trim();
    let khoi = rows.slice(s.muc1, ketThuc); const cut = khoi.findIndex(o => /^Mẫu số 0\d/.test(o.t)); if (cut >= 0) khoi = khoi.slice(0, cut);
    // tách mục (n)
    const muc = {}; let cur = null;
    for (const o of khoi) { const m = o.t.match(/^\((\d{1,2})\)\s*(.*)$/); if (m && +m[1] >= 1 && +m[1] <= 11 && !muc[m[1]]) { cur = m[1]; muc[cur] = { nhan: m[2], dong: [] }; } else if (cur) muc[cur].dong.push(o); }
    for (let n = 1; n <= 11; n++) if (!muc[n]) throw new Error("Thủ tục " + (cap === "tinh" ? "A" : "B") + stt + " thiếu mục (" + n + ")");
    // nhãn có thể chứa luôn nội dung sau dấu hai chấm, ví dụ "Thời hạn giải quyết: 19 ngày…"
    const nd = n => { const x = muc[n], phan = x.nhan.split(/:\s*/); const dau = phan.length > 1 ? phan.slice(1).join(": ").trim() : ""; return nhomDoan((dau ? [{ t: dau, ind: true }] : []).concat(x.dong)); };
    // trình tự: gom theo "Bước n."
    const buoc = []; nhomDoan(muc[1].dong).forEach(d => { if (/^Bước \d+[.:]/.test(d)) { const m = d.match(/^(Bước \d+)[.:]\s*(.*)$/); buoc.push({ b: m[1], t: m[2], nd: [] }); } else if (buoc.length) buoc[buoc.length - 1].nd.push(d); });
    // thành phần hồ sơ: các dòng bắt đầu "- " sau "a) Thành phần hồ sơ", số lượng "b) Số lượng hồ sơ:"
    const p3 = nd(3), iTP = p3.findIndex(x => /^a\)\s*Thành phần/.test(x)), iSL = p3.findIndex(x => /^b\)\s*Số lượng/.test(x));
    const thanhPhan = p3.slice(iTP + 1, iSL < 0 ? undefined : iSL).filter(x => /^- /.test(x)).map(x => x.replace(/^- /, ""));
    const soLuong = iSL >= 0 ? p3[iSL].replace(/^b\)\s*Số lượng hồ sơ:\s*/, "") : "";
    const tt = { id: (cap === "tinh" ? "t" : "x") + stt, cap, stt, ten, buoc, cachThuc: nd(2).map(x => x.replace(/^- /, "").replace(/\.$/, "")), thanhPhan, soLuong,
      thoiHan: nd(4).join(" "), doiTuong: nd(5), coQuan: nd(6).map(x => x.replace(/^- /, "")), ketQua: nd(7).join(" "), phi: nd(8).join(" "), mau: nd(9).map(x => x.replace(/^- /, "")), dieuKien: nd(10), canCu: nd(11).join(" ") };
    ds.push(tt);
  });
  return { meta, ds, sua: sua.ghi };
}
function kiemTra(r) {
  const e = []; if (r.ds.filter(t => t.cap === "tinh").length !== 4 || r.ds.filter(t => t.cap === "xa").length !== 5) e.push("Cần 4 thủ tục cấp tỉnh và 5 cấp xã");
  r.ds.forEach(t => { if (!t.buoc.length) e.push(t.id + ": không có bước"); if (!t.thanhPhan.length) e.push(t.id + ": không có thành phần hồ sơ"); if (!/\d+ ngày làm việc/.test(t.thoiHan)) e.push(t.id + ": thời hạn không nhận ra: " + t.thoiHan); if (!t.cachThuc.length) e.push(t.id + ": thiếu cách thức"); if (!t.dieuKien.length) e.push(t.id + ": thiếu điều kiện"); });
  if (e.length) throw new Error(e.join("\n"));
}
if (require.main === module) {
  const vao = process.argv[2], ra = process.argv[3] || path.join(__dirname, "..", "js", "tthc.js");
  if (!vao) { console.error("Dùng: node cong-cu/nhap-tthc.js <quyet-dinh.pdf|.txt> [đầu-ra]"); process.exit(1); }
  const r = trichXuat(layText(vao)); kiemTra(r);
  fs.writeFileSync(ra, "/* TỆP SINH TỰ ĐỘNG bởi cong-cu/nhap-tthc.js từ Quyết định công bố thủ tục hành chính. Không sửa tay. */\nvar TTHC_QD=" + JSON.stringify(r.meta) + ";\nvar TTHC=" + JSON.stringify(r.ds) + ";\nvar TTHC_SUA_LOI=" + JSON.stringify(r.sua) + ";\n");
  console.log("Đã ghi " + ra + ": " + r.ds.length + " thủ tục (" + r.ds.map(t => t.id).join(", ") + "), quyết định " + r.meta.so + " ngày " + r.meta.ngay + ".");
}
module.exports = { trichXuat, kiemTra, nhomDoan, suaChinhTa };
