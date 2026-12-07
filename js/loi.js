/* Logic thuần (không phụ thuộc giao diện): chuẩn hóa, tìm kiếm, bộ tính, tính thời hạn. Dùng chung cho trình duyệt và kiểm thử Node. */
var fmt = function (x) { return x.toLocaleString("vi-VN", { maximumFractionDigits: 1 }); };
var byId = function (id) { return CS.filter(function (p) { return p.id === id; })[0]; };

/* ---- chuẩn hóa không dấu, giữ nguyên độ dài để tô sáng ---- */
function norm(s) {
  s = String(s).normalize("NFC"); var o = "";
  for (var i = 0; i < s.length; i++) { var c = s[i].toLowerCase(); if (c === "đ") { o += "d"; continue; } var d = c.normalize("NFD")[0]; o += d || c; }
  return o;
}

/* ---- chỉ mục tìm kiếm ---- */
var SYN = [["may bay phun thuoc", "tau bay khong nguoi lai", "may bay nong nghiep", "phun thuoc bang may bay"], ["tam pin", "dien mat troi", "pin nang luong mat troi"], ["nha khoa hoc", "chuyen gia", "ky su"], ["ho ngheo", "ho can ngheo", "dan toc thieu so", "thon dac biet kho khan"], ["thu hoi tien", "hoan tra", "tra lai tien ho tro"], ["don de nghi", "mau 01", "don xin ho tro"], ["bao nhieu tien", "muc ho tro", "muc toi da"], ["bao lau", "thoi han giai quyet", "ngay lam viec"], ["chu rung", "rung", "giao rung"], ["ca phe", "arabica", "ca phe che"], ["tau bay khong nguoi lai", "uav", "flycam", "drone", "may bay khong nguoi lai"], ["dien mat troi", "pin mat troi", "nang luong mat troi", "solar"], ["lai suat", "vay von", "tin dung", "ngan hang"], ["huu co", "organic"], ["cac bon", "carbon", "tin chi"], ["thuy san", "nguon loi thuy san"], ["htx", "hop tac xa"], ["lhhtx", "lien hop tac xa"], ["sam", "sam viet nam"], ["truy xuat", "ma so vung trong", "qr"], ["chung nhan", "giay chung nhan"], ["vung nguyen lieu", "nguyen lieu", "lien ket"], ["ho so", "mau 01", "mau 02", "mau 04"], ["thoi han", "ngay lam viec", "bao lau"], ["tran", "toi da", "muc toi da"]];
function alts(t) { var a = [t]; SYN.forEach(function (g) { if (g.some(function (x) { return x === t || x.indexOf(t) === 0 && t.length >= 3; })) g.forEach(function (x) { if (a.indexOf(x) < 0) a.push(x); }); }); return a; }
CS.forEach(function (p) {
  p._ten = norm(p.ten + " " + p.ma + " " + NHOM[p.nhom]);
  p._all = norm([p.ten, p.ma, p.syn, p.tt, p.muc.join(" "), p.dt, p.dk.join(" "), p.pt.join(" "), p.hs, p.tq, p.duy].join(" "));
});
function has(h, x) { return (" " + h).indexOf(" " + x) >= 0; }
function search(q, noSuggest) {
  var n = norm(q).replace(/\s+/g, " ").trim(); if (!n) return { cs: [], dieu: [], mau: [], luuy: [], vb: [], tt: [], toks: [], tong: 0 };
  var toks = n.split(" ").filter(Boolean), pg = alts(n), units = pg.length > 1 ? [n] : toks;
  var out = { cs: [], dieu: [], mau: [], luuy: [], vb: [], tt: [], toks: pg.length > 1 ? pg : toks };
  var mk = n.match(/(?:khoan (\d+) )?dieu (\d+)/), mm = n.match(/mau (?:so )?0?(\d)/);
  CS.forEach(function (p) {
    var sc = 0;
    if (mk) { var key = norm(p.ma), d = " dieu " + mk[2]; if ((" " + key).slice(-d.length) === d) { if (!mk[1] || key.indexOf("khoan " + mk[1] + " ") === 0) sc += 50; } }
    var ok = true;
    units.forEach(function (t) {
      var s = 0;
      alts(t).forEach(function (x, i) { var w = i ? .7 : 1; if (has(p._ten, x)) s = Math.max(s, 6 * w); else if (has(p._all, x)) s = Math.max(s, 2 * w); });
      if (!s && !/^(khoan|dieu|mau|so|\d+)$/.test(t)) ok = false; sc += s;
    });
    if (has(p._all, n)) sc += 8;
    if (mk || mm) { if (sc >= 50) out.cs.push({ p: p, sc: sc }); } else if (ok && sc > 0) out.cs.push({ p: p, sc: sc });
  });
  out.cs.sort(function (a, b) { return b.sc - a.sc; });
  var match = function (txt) { var h = norm(txt); return units.every(function (t) { return alts(t).some(function (x) { return has(h, x); }); }); };
  DIEU.forEach(function (d) { if (match("dieu " + d.d + " " + d.t + " " + d.s) || (mk && +mk[2] === d.d && !mk[1])) out.dieu.push(d); });
  MAU.forEach(function (m) { if (mm ? m.so === "0" + mm[1] : match("mau " + m.so + " " + m.ten + " " + m.ghi)) out.mau.push(m); });
  LUUY.forEach(function (l) { if (match(l.t + " " + l.d + " " + l.c)) out.luuy.push(l); });
  out.vb = searchVb(q, toks);
  if (typeof TTHC !== "undefined" && !(mk || mm)) TTHC.forEach(function (t) { if (match(tthcVanBan(t))) out.tt.push(t); });
  out.tong = out.cs.length + out.dieu.length + out.mau.length + out.luuy.length + out.vb.length + out.tt.length;
  if (!out.tong && !noSuggest) {
    var s = suggest(n);
    if (s && s !== n) { var o2 = search(s, true); if (o2.tong) { o2.sua = s; o2.goc = q; return o2; } }
  }
  return out;
}



/* ---- nguyên văn ---- */
function vbPartOf(p) {
  var m = p.id.match(/^d(\d+)(?:-(\d+))?$/); if (!m) return null; var d = +m[1], k = m[2] ? +m[2] : 0;
  var Dd = VB.filter(function (x) { return x.d === d; })[0]; if (!Dd) return null;
  if (!k || d === 9) return { d: d, k: 0, t: Dd.t, p: Dd.p };
  var out = [], on = false;
  Dd.p.forEach(function (x) { if (x[0] === 1) on = x[1].indexOf(k + ". ") === 0; if (on) out.push(x); });
  return { d: d, k: k, t: Dd.t, p: out };
}
var VBI = [];
VB.forEach(function (D) { var kh = 0; D.p.forEach(function (x, i) { if (x[0] === 1) kh = parseInt(x[1], 10) || 0; VBI.push({ d: D.d, k: kh, lv: x[0], x: x[1], n: norm(x[1]) }); }); });
function searchVb(q, toks) {
  var n = norm(q).replace(/\s+/g, " ").trim(); if (!n || /^(khoan|dieu|mau)\b/.test(n)) return [];
  var pg = alts(n), units = pg.length > 1 ? [n] : toks, r = [];
  VBI.forEach(function (e) { if (units.every(function (t) { return alts(t).some(function (a) { return has(e.n, a); }); })) r.push(e); });
  return r;
}


var CH = ["không", "một", "hai", "ba", "bốn", "năm", "sáu", "bảy", "tám", "chín"];
function doc3(n, full) {
  var tr = Math.floor(n / 100), ch = Math.floor(n % 100 / 10), dv = n % 10, s = "";
  if (tr > 0 || full) s += CH[tr] + " trăm";
  if (ch > 1) { s += (s ? " " : "") + CH[ch] + " mươi"; if (dv === 1) s += " mốt"; else if (dv === 5) s += " lăm"; else if (dv > 0) s += " " + CH[dv]; }
  else if (ch === 1) { s += (s ? " " : "") + "mười"; if (dv === 5) s += " lăm"; else if (dv > 0) s += " " + CH[dv]; }
  else if (dv > 0) { if (tr > 0 || full) s += " lẻ " + CH[dv]; else s += CH[dv]; }
  return s;
}
function docNhom(n, started) {
  var tr = Math.floor(n / 1e6), ng = Math.floor(n % 1e6 / 1e3), dv = n % 1e3, s = "";
  if (tr > 0) { s += doc3(tr, started) + " triệu"; started = true; }
  if (ng > 0) { s += (s ? " " : "") + doc3(ng, started) + " nghìn"; started = true; }
  if (dv > 0) s += (s ? " " : "") + doc3(dv, started);
  return s;
}
function docTien(n) {
  n = Math.round(n); if (!isFinite(n) || n < 0) return ""; if (n === 0) return "Không đồng";
  var ty = Math.floor(n / 1e9), rest = n % 1e9, s = "";
  if (ty > 0) s += docNhom(ty, false) + " tỷ";
  if (rest > 0) s += (s ? " " : "") + docNhom(rest, ty > 0);
  s = s.replace(/\s+/g, " ").trim(); return s.charAt(0).toUpperCase() + s.slice(1) + " đồng";
}

/* ---- bộ tính mức hỗ trợ ---- */
var CALCS = [
{ id: "loan", label: "Lãi suất tín dụng", ref: "Điều 4", ct: "Đối tượng vay", ch: [{ l: "Tổ chức (DN, HTX, LHHTX)", cap: 5000, min: 100 }, { l: "Cá nhân", cap: 100, min: 50 }], f: [["debt", "Dư nợ vay trong hạn", "triệu đồng", 2000], ["rate", "Lãi suất vay thực tế", "%/năm", 9.5], ["months", "Thời gian hỗ trợ", "tháng, tối đa 48", 24]],
  run: function (n, c) { var rt = Math.min(8.4, n.rate), m = Math.min(n.months, 48), w = []; if (n.debt < c.min) w.push("Hạn mức vay dưới " + c.min + " triệu đồng: chưa đáp ứng điểm b khoản 2 Điều 4."); if (n.months > 48) w.push("Thời gian hỗ trợ tối đa 48 tháng."); return { raw: n.debt * rt / 100 * m / 12, cap: c.cap, lines: ["Lãi suất được hỗ trợ: nhỏ hơn trong hai giá trị 8,4% và lãi suất thực tế = " + fmt(rt) + "%/năm.", "Thời gian tính " + m + " tháng; ước tính theo dư nợ không đổi."], w: w }; } },
{ id: "coffee", label: "Tái canh cà phê chè", ref: "Điều 5", ct: "Nội dung", ch: [{ l: "Tái canh, ghép cải tạo", cap: 10 }, { l: "Cây che bóng xen", cap: 9 }], f: [["area", "Diện tích đề nghị", "ha", 3], ["cost", "Chi phí cây giống", "triệu đồng/ha", 20]],
  run: function (n, c) { var ha = Math.min(n.area, 10), per = Math.min(.7 * n.cost, c.cap), w = []; if (n.area > 10) w.push("Diện tích hỗ trợ tối đa 10 ha/tổ chức, hộ gia đình, cá nhân."); return { raw: per * ha, cap: Infinity, lines: ["Mỗi ha: nhỏ hơn trong hai giá trị 70% chi phí giống và " + c.cap + " triệu đồng = " + fmt(per) + " triệu đồng/ha.", "Diện tích tính hỗ trợ: " + fmt(ha) + " ha."], w: w }; } },
{ id: "ginseng", label: "Trồng sâm dưới tán rừng", ref: "Khoản 3 Điều 6", ct: "Chủ rừng", ch: [{ l: "Tổ chức", pct: .5, minHa: 3 }, { l: "Cộng đồng, hộ gia đình, cá nhân", pct: .7, minHa: .5 }], f: [["area", "Diện tích trồng mới", "ha, tối đa 10", 5], ["cost", "Chi phí theo dự toán", "triệu đồng/ha", 800]],
  run: function (n, c) { var ha = Math.min(n.area, 10), per = Math.min(c.pct * n.cost, 500), w = []; if (n.area < c.minHa) w.push("Quy mô tối thiểu " + fmt(c.minHa) + " ha đối với đối tượng này."); if (n.area > 10) w.push("Diện tích hỗ trợ tối đa 10 ha/dự án; toàn tỉnh tối đa 03 dự án, 30 ha."); return { raw: per * ha, cap: 5000, lines: ["Mỗi ha: nhỏ hơn trong hai giá trị " + Math.round(c.pct * 100) + "% chi phí và 500 triệu đồng = " + fmt(per) + " triệu đồng/ha.", "Diện tích tính hỗ trợ: " + fmt(ha) + " ha. Hỗ trợ hai lần, mỗi lần 50% khi nghiệm thu."], w: w }; } },
{ id: "organic", label: "Sản phẩm hữu cơ", ref: "Khoản 1 Điều 7", ct: "Nhóm sản phẩm", ch: [{ l: "Trái cây, chè khô: 5.000 đ/kg", rate: 5000 }, { l: "Chuối, rau tươi, thóc: 2.000 đ/kg", rate: 2000 }, { l: "Gạo: 3.000 đ/kg", rate: 3000 }, { l: "Lợn, gà, bò hơi: 10.000 đ/kg", rate: 10000 }], f: [["qty", "Khối lượng tiêu thụ trong nước", "kg", 20000]],
  run: function (n, c) { return { raw: n.qty * c.rate / 1e6, cap: 300, lines: ["Đơn giá hỗ trợ: " + fmt(c.rate) + " đồng/kg."], w: ["Không hỗ trợ đồng thời thóc và gạo cho cùng một khối lượng sản phẩm."] }; } },
{ id: "expert", label: "Thuê chuyên gia quy trình", ref: "Khoản 3 Điều 7", ct: "", ch: [], f: [["cost", "Chi phí thuê chuyên gia", "triệu đồng", 150]], run: function (n) { return { raw: n.cost, cap: 200, lines: ["Hỗ trợ 100% chi phí, một lần."], w: [] }; } },
{ id: "cert", label: "Chứng nhận hữu cơ", ref: "Khoản 7 Điều 7", ct: "", ch: [], f: [["cost", "Chi phí chứng nhận", "triệu đồng", 120]], run: function (n) { return { raw: .7 * n.cost, cap: 100, lines: ["Hỗ trợ 70% chi phí chứng nhận (cấp lần đầu, cấp lại)."], w: [] }; } },
{ id: "uav", label: "Tàu bay không người lái", ref: "Khoản 6 Điều 7", ct: "", ch: [], f: [["cost", "Chi phí mua tàu bay", "triệu đồng", 250]], run: function (n) { return { raw: .5 * n.cost, cap: 200, lines: ["Hỗ trợ 50% chi phí mua; mỗi đối tượng tối đa 01 tàu bay."], w: ["Phải duy trì mục đích sử dụng tối thiểu 03 năm; có hợp đồng dịch vụ hoặc phương án phục vụ từ 700 ha/năm."] }; } },
{ id: "solar", label: "Điện mặt trời", ref: "Khoản 10 Điều 7", ct: "", ch: [], f: [["cost", "Chi phí đầu tư hệ thống", "triệu đồng", 400], ["kwp", "Công suất lắp đặt", "kWp", 30]], run: function (n) { return { raw: .5 * n.cost, cap: 150, lines: ["Hỗ trợ 50% chi phí đầu tư; mỗi đối tượng tối đa 01 hệ thống."], w: n.kwp > 50 ? ["Công suất tối đa được hỗ trợ là 50 kWp/hệ thống."] : [] }; } },
{ id: "raw", label: "Hạ tầng vùng nguyên liệu", ref: "Điều 8", ct: "", ch: [], f: [["cost", "Chi phí đầu tư hạ tầng", "triệu đồng", 8000], ["area", "Diện tích vùng nguyên liệu", "ha", 400]], run: function (n) { return { raw: Math.min(.5 * n.cost, 50 * n.area), cap: 10000, lines: ["Nhỏ hơn trong hai giá trị 50% chi phí hạ tầng và 50 triệu đồng/ha × diện tích."], w: n.area < 300 ? ["Quy mô vùng nguyên liệu tối thiểu 300 ha."] : [] }; } },
{ id: "comm", label: "Cộng đồng thủy sản", ref: "Điều 9", ct: "", ch: [], f: [["months", "Số tháng hỗ trợ", "tháng, tối đa 24", 24]], run: function (n) { return { raw: 2 * Math.min(n.months, 24), cap: Infinity, lines: ["Mức 02 triệu đồng/tổ chức cộng đồng/tháng."], w: n.months > 24 ? ["Thời gian hỗ trợ tối đa 24 tháng."] : [] }; } }
];

/* ---- sửa lỗi gõ: so khớp khoảng cách Levenshtein với từ vựng của chính dữ liệu ---- */
var VOCAB = null, VOCAB_W = null;
function vocab() {
  if (VOCAB) return VOCAB; var m = {};
  var add = function (s) { norm(s).split(/[^a-z0-9]+/).forEach(function (w) { if (w.length >= 3) m[w] = (m[w] || 0) + 1; }); };
  CS.forEach(function (c) { add(c._all); }); VBI.forEach(function (e) { add(e.n); });
  LUUY.forEach(function (l) { add(l.t + " " + l.d); }); DIEU.forEach(function (d) { add(d.t + " " + d.s); }); MAU.forEach(function (x) { add(x.ten + " " + x.ghi); });
  SYN.forEach(function (g) { g.forEach(add); });
  VOCAB = m; VOCAB_W = Object.keys(m); return m;
}
function lev(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  var prev = [], cur, i, j;
  for (j = 0; j <= b.length; j++) prev[j] = j;
  for (i = 1; i <= a.length; i++) {
    cur = [i]; var mn = i;
    for (j = 1; j <= b.length; j++) { cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (cur[j] < mn) mn = cur[j]; }
    if (mn > max) return max + 1; prev = cur;
  }
  return prev[b.length];
}
function suggest(n) {
  var v = vocab(), changed = false;
  // 1) cả cụm khớp gần với một cụm đồng nghĩa/chuyên môn (xử lý cả từ ngắn như "bay", "lai")
  var cum = null, lc = n.length >= 8 ? 2 : 1;
  if (n.length >= 6) SYN.forEach(function (g) { g.forEach(function (x) { if (x !== n && x.length >= 6 && lev(n, x, lc) <= lc && (!cum || lev(n, x, lc) < lev(n, cum, lc))) cum = x; }); });
  if (cum) return cum;
  var out = n.split(" ").filter(Boolean).map(function (t) {
    if (t.length < 4 || /^\d+$/.test(t)) return t;
    if (VOCAB_W.some(function (w) { return w.indexOf(t) === 0; })) return t;
    var lim = t.length >= 8 ? 2 : 1, best = null, bd = 9;
    VOCAB_W.forEach(function (w) { var d = lev(t, w, lim); if (d <= lim && (d < bd || (d === bd && v[w] > v[best]))) { bd = d; best = w; } });
    if (best) { changed = true; return best; } return t;
  });
  return changed ? out.join(" ") : "";
}

/* ---- kết quả bộ tính ---- */
function tinhCalc(id, ci, vals) {
  var c = CALCS.filter(function (x) { return x.id === id; })[0] || CALCS[0];
  var ch = c.ch.length ? (c.ch[ci] || c.ch[0]) : {}, n = {};
  c.f.forEach(function (f) { var v = vals[f[0]]; n[f[0]] = parseFloat(String(v !== undefined ? v : f[3]).replace(",", ".")) || 0; });
  var r = c.run(n, ch);
  r.amt = Math.min(r.raw, r.cap); r.capped = isFinite(r.cap) && r.raw > r.cap; r.calc = c; return r;
}

/* ---- thời hạn giải quyết theo khoản 3, 4 Điều 11 ---- */
function tinhThoiHan(khoa, ngan) {
  var T = TT.thoiHan, d0 = T.tuKhoa(khoa); if (!d0) return null;
  var a = ngan ? [7, 2] : [15, 3], tong = ngan ? 10 : 19, nv = "ngày làm việc";
  var t1 = T.tinh({ ngayNhan: d0, soNgay: a[0], donVi: nv }), t2 = T.tinh({ ngayNhan: t1.ngayHen, soNgay: a[1], donVi: nv }), t3 = T.tinh({ ngayNhan: t2.ngayHen, soNgay: 1, donVi: nv }), t4 = T.tinh({ ngayNhan: t3.ngayHen, soNgay: 5, donVi: nv }), tt = T.tinh({ ngayNhan: d0, soNgay: tong, donVi: nv });
  var cb = []; [t1, t2, t3, t4, tt].forEach(function (r) { r.canhBao.forEach(function (c) { if (cb.indexOf(c) < 0) cb.push(c); }); });
  return { d0: d0, a: a, tong: tong, t1: t1, t2: t2, t3: t3, t4: t4, tt: tt, cb: cb, khop: tt.ngayHen.getTime() === t3.ngayHen.getTime() };
}

/* ---- Mẫu số 01, 02: dựng khối nội dung dùng chung cho xem trước (HTML) và xuất Word (.docx) ----
 * Khối đoạn:  { k: "p", al: "left|center|right", d: [ dòng ], to: cỡ chữ tùy chọn }, dòng = [ [văn bản, "b|i|bi|"] ... ]
 * Khối bảng:  { k: "bang", dau: [..], hang: [[..]], chan: [..] }   |   { k: "ngat" } ngắt trang */
var M1_RONG = { kg: "", cc: "", ten: "", dc: "", dd: "", cd: "", mst: "", dkkd: "", dt: "", em: "", dia: "", nd: "", qm: "", tong: "", hotro: "", tu: "", den: "", hs: "", csdl: "" };
function ngayVn(s) { var m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? m[3] + "/" + m[2] + "/" + m[1] : ""; }
function tongM2(M2) { var t = 0, ok = false; M2.rows.forEach(function (r) { var v = parseFloat(String(r.kp).replace(",", ".")); if (!isNaN(v)) { t += v; ok = true; } }); return ok ? (Math.round(t * 1000) / 1000).toLocaleString("vi-VN", { maximumFractionDigits: 3 }) : ""; }
function mauKhoi(M1, M2) {
  var dots = function (v, n) { v = String(v || "").trim(); return v || "…".repeat(n || 20); };
  var T = function (x, f) { return [x, f || ""]; };
  var QH = [[T("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", "b")], [T("Độc lập - Tự do - Hạnh phúc", "b")]];
  var ky = { k: "p", al: "right", d: [[T("……, ngày ….. tháng ….. năm ……", "i")], [T("ĐẠI DIỆN TỔ CHỨC/CÁ NHÂN", "b")], [T("(Ký, ghi rõ họ tên, đóng dấu nếu có)", "i")]] };
  var hs = String(M1.hs || "").split("\n").map(function (x) { return x.trim(); }).filter(Boolean);
  if (!hs.length) hs = ["…………………………………", "…………………………………"];
  var tien = function (v) { return v ? fmt(parseFloat(v) || 0) : "………"; };
  var m1 = [
    { k: "p", d: [[T("Mẫu số 01. Đơn đề nghị hỗ trợ", "bi")]] },
    { k: "p", al: "center", d: QH },
    { k: "p", al: "center", to: 15, d: [[T("ĐƠN ĐỀ NGHỊ HỖ TRỢ", "b")], [T("Kính gửi: " + dots(M1.kg, 30))]] },
    { k: "p", d: [[T("Căn cứ Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La quy định một số chính sách hỗ trợ phát triển nông nghiệp trên địa bàn tỉnh Sơn La giai đoạn 2026 - 2030.")], [T("Căn cứ " + dots(M1.cc, 40))]] },
    { k: "p", d: [
      [T("1. Tên tổ chức/cá nhân: " + dots(M1.ten, 30))], [T("Địa chỉ: " + dots(M1.dc, 30))],
      [T("Người đại diện (đối với tổ chức): " + dots(M1.dd, 14) + " Chức danh: " + dots(M1.cd, 14))],
      [T("Mã số thuế/CCCD/Căn cước: " + dots(M1.mst, 20))], [T("Số đăng ký kinh doanh/đăng ký hoạt động (nếu có): " + dots(M1.dkkd, 20))],
      [T("Điện thoại: " + dots(M1.dt, 14) + " Email: " + dots(M1.em, 14))],
      [T("2. Địa điểm thực hiện dự án/phương án/hoạt động: " + dots(M1.dia, 24))], [T("3. Nội dung đề nghị hỗ trợ: " + dots(M1.nd, 30))],
      [T("4. Quy mô, khối lượng đề nghị hỗ trợ: " + dots(M1.qm, 24))],
      [T("5. Tổng kinh phí thực hiện: " + tien(M1.tong) + " đồng; số tiền đề nghị hỗ trợ: " + tien(M1.hotro) + " đồng.")],
      [T("Bằng chữ: " + (M1.hotro ? docTien(parseFloat(M1.hotro) || 0) : "…………………………"))],
      [T("6. Thời gian thực hiện: từ ngày " + (ngayVn(M1.tu) || "…../…../……") + " đến ngày " + (ngayVn(M1.den) || "…../…../……"))],
      [T("7. Hồ sơ kèm theo gồm:")]
    ].concat(hs.map(function (x, i) { return [T("(" + (i + 1) + ") " + x)]; }), [[T("Văn bản do cơ quan nhà nước cấp hoặc đã có trong cơ sở dữ liệu (không phải nộp, chỉ kê khai số, ngày, cơ quan ban hành): " + dots(M1.csdl, 24))]]) },
    { k: "p", d: [
      [T("- Thông tin, tài liệu trong hồ sơ là đúng sự thật; chịu trách nhiệm trước pháp luật về nội dung kê khai.")],
      [T("- Chưa nhận và không đề nghị hưởng trùng hỗ trợ từ ngân sách nhà nước cho cùng nội dung, hạng mục; trường hợp có nguồn hỗ trợ khác đã kê khai đầy đủ.")],
      [T("- Sử dụng kinh phí hỗ trợ đúng mục đích; chấp hành kiểm tra, giám sát, thanh tra và thực hiện hoàn trả kinh phí khi có quyết định thu hồi của cơ quan có thẩm quyền.")],
      [T("- Duy trì các điều kiện, kết quả sau hỗ trợ theo quy định của Nghị quyết và pháp luật có liên quan.")]] },
    { k: "p", d: [[T("Tôi cam đoan các thông tin kê khai trên và các hồ sơ kèm theo đảm bảo đúng sự thật, nếu sai tôi hoàn toàn chịu trách nhiệm trước pháp luật./.")]] },
    ky
  ];
  var m2 = [
    { k: "p", d: [[T("Mẫu số 02. Bảng kê khối lượng, chi phí và kinh phí đề nghị hỗ trợ", "bi")]] },
    { k: "p", al: "center", d: QH },
    { k: "p", al: "center", to: 14, d: [[T("BẢNG KÊ KHỐI LƯỢNG, CHI PHÍ VÀ KINH PHÍ ĐỀ NGHỊ HỖ TRỢ", "b")]] },
    { k: "p", d: [[T("Tên tổ chức/cá nhân: " + dots(M2.ten || M1.ten, 30))], [T("Chính sách đề nghị hỗ trợ: " + dots(M2.cs, 30))]] },
    { k: "bang", dau: ["STT", "Nội dung/hạng mục", "ĐVT", "Khối lượng", "Chi phí thực tế (triệu đồng)", "Mức hỗ trợ theo NQ", "Kinh phí đề nghị (triệu đồng)"],
      hang: M2.rows.map(function (r, i) { return [String(i + 1), r.nd, r.dvt, r.kl, r.cp, r.mh, r.kp]; }), chan: ["Tổng cộng", tongM2(M2)] },
    { k: "p", d: [[T("Tôi cam kết các số liệu kê khai và chứng từ kèm theo là đúng, hợp pháp, hợp lệ và chịu trách nhiệm trước pháp luật.")]] },
    ky
  ];
  return { m1: m1, m2: m2, tatca: m1.concat([{ k: "ngat" }], m2) };
}

/* ---- Câu hỏi, kiến nghị, phản ánh: soạn thư gửi hộp thư của Sở (mở ứng dụng thư của người dùng; trang không tự gửi) ---- */
var HOP_THU = "snnmt@sonla.gov.vn";
var LOAI_GOP_Y = ["Câu hỏi", "Kiến nghị", "Phản ánh"];
function soanThu(f) {
  var cs = f.cs ? byId(f.cs) : null, loai = LOAI_GOP_Y.indexOf(f.loai) >= 0 ? f.loai : LOAI_GOP_Y[0];
  var t = function (v) { return String(v || "").trim(); }, dong = function (nhan, v) { return t(v) ? nhan + ": " + t(v) : ""; };
  var subject = "[Chính sách nông nghiệp - NQ 42/2026/NQ-HĐND] " + loai + (cs ? " về " + cs.ma : "");
  var body = ["Kính gửi Sở Nông nghiệp và Môi trường tỉnh Sơn La,", "",
    "Tôi xin gửi " + loai.toLowerCase() + " về chính sách hỗ trợ phát triển nông nghiệp theo Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 của HĐND tỉnh Sơn La.", "",
    dong("Chính sách liên quan", cs ? cs.ma + ". " + cs.ten : ""), "", "Nội dung:", t(f.nd) || "………………………………", "",
    "Thông tin người gửi:", dong("- Họ và tên", f.ten) || "- Họ và tên: ………", dong("- Đơn vị, địa chỉ", f.dv), dong("- Điện thoại", f.dt), dong("- Email", f.em), "", "Trân trọng cảm ơn."]
    .filter(function (x, i, a) { return x !== "" || (a[i - 1] !== "" && a[i - 1] !== undefined); }).join("\n");
  var href = "mailto:" + HOP_THU + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  return { to: HOP_THU, subject: subject, body: body, href: href, dai: href.length > 1800, ok: t(f.nd).length >= 10 };
}

/* Danh sách hồ sơ của một chính sách (tách từ Phụ lục II; viết hoa chữ đầu mỗi mục vì nguồn tách bằng dấu chấm phẩy) */
function dsHoSo(p) { return p.hs.split("; ").map(function (x) { return x.charAt(0).toUpperCase() + x.slice(1); }); }

/* ---- Trích dẫn pháp lý ---- */
var TEN_NQ = "Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La";
function trichDan(p) { return p.ma + " " + TEN_NQ; }
function trichDanDieu(d) { return "Điều " + d + " " + TEN_NQ; }

/* ---- Phiếu tóm tắt (văn bản thuần, dùng để sao chép) ---- */
function tomTatText(p) {
  var L = ["PHIẾU TÓM TẮT CHÍNH SÁCH", p.ma + ". " + p.ten, TEN_NQ, "", "MỨC HỖ TRỢ"];
  p.muc.forEach(function (x) { L.push("- " + x); });
  L.push("", "ĐỐI TƯỢNG", p.dt, "", "ĐIỀU KIỆN");
  p.dk.forEach(function (x) { L.push("- " + x); });
  L.push("", "HỒ SƠ (Mẫu số 01, Mẫu số 02" + (p.chung ? "; hoặc Mẫu số 04 nếu lập hồ sơ chung" : "") + ")");
  dsHoSo(p).forEach(function (x) { L.push("- " + x); });
  L.push("", "THẨM QUYỀN", p.tq, "", "NƠI NỘP VÀ CÁCH THỨC (" + TEN_QD + ")"); thuTucDong(p).forEach(function (x) { L.push("- " + x); });
  L.push("", "THỜI HẠN GIẢI QUYẾT", p.ngan ? "Không quá 10 ngày làm việc (thẩm định 07, phê duyệt 02)." : "Không quá 19 ngày làm việc (thẩm định 15, phê duyệt 03).");
  if (p.duy) L.push("", "DUY TRÌ TÀI SẢN", p.duy);
  L.push("", "LƯU Ý CHUNG"); QUY_TAC_CHUNG.forEach(function (x) { L.push("- " + x); });
  L.push("", "Câu hỏi, kiến nghị, phản ánh: " + HOP_THU, "Tóm tắt mang tính tham khảo; đối chiếu bản Nghị quyết đã ký. Dữ liệu cập nhật " + PHIEN_BAN.ngay + ", phiên bản " + PHIEN_BAN.so + ".");
  return L.join("\n");
}

/* ---- Trợ lý kiểm tra điều kiện: lọc chính sách theo đối tượng và nhu cầu ---- */
function sangLoc(actor, needIds) {
  var ids = []; (needIds || []).forEach(function (n) { var x = NHU_CAU.filter(function (c) { return c.id === n; })[0]; if (x) x.ids.forEach(function (i) { if (ids.indexOf(i) < 0) ids.push(i); }); });
  var out = { phu: [], khong: [] };
  ids.forEach(function (i) { var p = byId(i); if (!p) return; (p.who.indexOf(actor) >= 0 ? out.phu : out.khong).push(p); });
  return out;
}
function ketLuanDK(p, tick) {
  var dat = 0; p.dk.forEach(function (_, i) { if (tick[p.id + ":" + i]) dat++; });
  return { dat: dat, tong: p.dk.length, du: dat === p.dk.length, thieu: p.dk.filter(function (_, i) { return !tick[p.id + ":" + i]; }) };
}

/* ---- Thủ tục hành chính (Quyết định số 3044/QĐ-UBND): truy vấn dữ liệu trong js/tthc.js ---- */
var TEN_QD = "Quyết định số 3044/QĐ-UBND ngày 06/12/2026 của Chủ tịch Ủy ban nhân dân tỉnh Sơn La";
function tthcById(id) { return (typeof TTHC === "undefined" ? [] : TTHC).filter(function (t) { return t.id === id; })[0]; }
function tthcCuaCS(p) { return (TTHC_CS[p.id] || []).map(tthcById).filter(Boolean); }
function tenCap(t) { return t.cap === "tinh" ? "Cấp tỉnh" : "Cấp xã"; }
function tenTT(t) { return tenCap(t) + " số " + t.stt + ": " + t.ten; }
/* Cấp phê duyệt của một chính sách theo các thủ tục đã công bố: "tinh", "xa" hoặc "ca-hai" (Điều 4 có cả hai) */
function capDuyet(p) { var c = tthcCuaCS(p).map(function (t) { return t.cap; }); var a = c.indexOf("tinh") >= 0, b = c.indexOf("xa") >= 0; return a && b ? "ca-hai" : (a ? "tinh" : "xa"); }
/* Nơi nộp hồ sơ: lấy từ câu "gửi đến …" ở Bước 1 */
function noiNop(t) { var b = t.buoc[0], tx = b ? b.nd.concat([b.t]).join(" ") : ""; var m = tx.match(/gửi đến\s+(.+?)\.\s/) || tx.match(/gửi đến\s+(.+?)\.$/); return m ? m[1].replace(/\s+/g, " ") : ""; }
function soNgayTT(t) { var m = t.thoiHan.match(/(\d+)\s*ngày làm việc/); return m ? +m[1] : 0; }
function cachThucText(t) { return t.cachThuc.join("; "); }
/* Các dòng mô tả thủ tục dùng trong phiếu tóm tắt, bản sao chép */
function thuTucDong(p) {
  return tthcCuaCS(p).map(function (t) { return tenTT(t) + ". Nơi nộp: " + noiNop(t) + ". Cách thức: " + cachThucText(t) + ". Số lượng: " + t.soLuong.replace(/\.$/, "") + ". Phí, lệ phí: " + t.phi.replace(/\.$/, "") + ". Kết quả: " + t.ketQua.replace(/\.$/, "") + "."; });
}
function tthcVanBan(t) { if (t._vb) return t._vb; var x = [t.ten, t.thanhPhan.join(" "), t.doiTuong.join(" "), t.dieuKien.join(" "), t.coQuan.join(" "), t.ketQua, t.mau.join(" "), t.cachThuc.join(" ")]; t.buoc.forEach(function (b) { x.push(b.t, b.nd.join(" ")); }); var q = typeof QUY_TRINH === "undefined" ? null : quyTrinhCuaTT(t.id); if (q) q.buoc.forEach(function (b) { x.push(b.cv, b.ai, b.sp); }); return (t._vb = x.join(" ")); }
/* Danh mục hồ sơ của một thủ tục, dạng văn bản để sao chép */
function hoSoTthcText(t, tick) {
  var L = ["DANH MỤC HỒ SƠ", tenTT(t), TEN_QD, "", "Nơi nộp: " + noiNop(t), "Cách thức: " + cachThucText(t), "Số lượng: " + t.soLuong, "Thời hạn giải quyết: " + t.thoiHan, "Phí, lệ phí: " + t.phi, ""];
  t.thanhPhan.forEach(function (x, i) { L.push("[" + (tick && tick["tt:" + t.id + ":" + i] ? "x" : " ") + "] " + x); });
  var cs = Object.keys(TTHC_CS).filter(function (k) { return TTHC_CS[k].indexOf(t.id) >= 0; }).map(byId);
  cs.forEach(function (p) { L.push("", p.ma + ". " + p.ten); dsHoSo(p).forEach(function (x, i) { L.push("[" + (tick && tick[p.id + ":" + i] ? "x" : " ") + "] " + x); }); });
  L.push("", "Dữ liệu cập nhật " + PHIEN_BAN.ngay + ", phiên bản " + PHIEN_BAN.so + ". Đối chiếu bản Quyết định đã ký.");
  return L.join("\n");
}
/* Chọn thủ tục theo nhu cầu và phạm vi địa bàn (áp dụng điểm d khoản 3 Điều 11 Nghị quyết):
 * nhieuXa = hoạt động trên địa bàn từ 02 xã, phường trở lên; laDN = người vay là doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã (chỉ dùng cho nhu cầu "vay").
 * Với nội dung chưa có thủ tục cấp tỉnh riêng mà hoạt động từ 02 xã trở lên: Nghị quyết giao UBND tỉnh; trả về thủ tục cấp xã tương ứng làm mẫu hồ sơ và kèm cảnh báo. */
function chonThuTuc(needId, nhieuXa, laDN) {
  var n = NHU_CAU.filter(function (c) { return c.id === needId; })[0]; if (!n) return { tt: [], canh: [], tinh: false };
  var ids = [], canh = [];
  n.ids.forEach(function (pid) { (TTHC_CS[pid] || []).forEach(function (tid) { if (ids.indexOf(tid) < 0) ids.push(tid); }); });
  var ds = ids.map(tthcById).filter(Boolean), tinh = false;
  if (needId === "vay") { tinh = !!(nhieuXa || laDN); ds = ds.filter(function (t) { return tinh ? t.cap === "tinh" : t.cap === "xa"; }); }
  else if (nhieuXa && ds.every(function (t) { return t.cap === "xa"; })) { tinh = true; canh.push("Theo điểm d khoản 3 Điều 11 Nghị quyết, hoạt động trên địa bàn từ 02 xã, phường trở lên do UBND tỉnh phê duyệt; Sở Nông nghiệp và Môi trường chủ trì thẩm định và hồ sơ nộp tại Bộ phận Một cửa cấp tỉnh. Quyết định 3044/QĐ-UBND chưa công bố thủ tục cấp tỉnh riêng cho nội dung này: dùng hồ sơ, điều kiện, biểu mẫu của thủ tục cấp xã dưới đây, thay UBND cấp xã bằng UBND tỉnh, và hỏi Sở về cách nộp."); }
  else tinh = ds.some(function (t) { return t.cap === "tinh"; });
  return { tt: ds, canh: canh, tinh: tinh };
}

/* ---- Mẫu số 03 (Quyết định phê duyệt hỗ trợ) và Mẫu số 04 (Danh sách hộ, hồ sơ chung), theo Phụ lục I Quyết định số 3044/QĐ-UBND ---- */
function bangChu(v) { var n = parseInt(String(v || "").replace(/\D/g, ""), 10); return n ? docTien(n) : ""; }
function soDong(v) { var d = String(v || "").replace(/\D/g, ""); return d ? parseInt(d, 10) : 0; }
function ngayChu(s) { var m = String(s || "").match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? "ngày " + m[3] + " tháng " + m[2] + " năm " + m[1] : "ngày ….. tháng ….. năm ……"; }
var M3_RONG = { cap: "tinh", donVi: "", so: "", tenCS: "", dtSo: "", dtNgay: "", dtCq: "", dtNam: "", bbNgay: "", tdDv: "", tdSo: "", tdNgay: "", doiTuong: "", nd: "", kl: "", tien: "", nguon: "", chiTra: "", hinhThuc: "", soLan: "", sau2030: "", hoDS: "", namDT: "" };
function mauKhoi03(M) {
  var dots = function (v, n) { v = String(v || "").trim(); return v || "…".repeat(n || 14); }, T = function (x, f) { return [x, f || ""]; };
  var tinh = M.cap !== "xa", donVi = tinh ? "TỈNH SƠN LA" : "XÃ/PHƯỜNG " + dots(M.donVi, 10), ten = tinh ? "ỦY BAN NHÂN DÂN TỈNH SƠN LA" : "ỦY BAN NHÂN DÂN XÃ/PHƯỜNG " + dots(M.donVi, 10);
  var d1 = function (x) { return { k: "p", d: [[T(x)]] }; };
  return [
    { k: "p", d: [[T("Mẫu số 03. Quyết định phê duyệt hỗ trợ kinh phí thực hiện chính sách", "bi")]] },
    { k: "p", al: "center", d: [[T("ỦY BAN NHÂN DÂN", "b")], [T(donVi, "b")]] },
    { k: "p", al: "center", d: [[T("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", "b")], [T("Độc lập - Tự do - Hạnh phúc", "b")]] },
    { k: "p", d: [[T("Số: " + dots(M.so, 6) + "/QĐ-……")]] },
    { k: "p", al: "right", d: [[T("……, ngày ….. tháng ….. năm ……", "i")]] },
    { k: "p", al: "center", to: 15, d: [[T("QUYẾT ĐỊNH", "b")], [T("Phê duyệt hỗ trợ kinh phí thực hiện chính sách " + dots(M.tenCS, 20), "b")]] },
    { k: "p", al: "center", d: [[T(ten, "b")]] },
    d1("Căn cứ Luật Tổ chức chính quyền địa phương số 72/2025/QH15;"),
    d1("Căn cứ Nghị quyết số 42/2026/NQ-HĐND ngày 19 tháng 11 năm 2026 của Hội đồng nhân dân tỉnh Sơn La;"),
    d1("Căn cứ Quyết định số " + dots(M.dtSo, 5) + " " + (M.dtNgay ? ngayChu(M.dtNgay) : "ngày …") + " của " + dots(M.dtCq, 8) + " về việc giao dự toán ngân sách năm " + dots(M.dtNam, 5) + ";"),
    d1("Căn cứ Biên bản kiểm tra, nghiệm thu " + ngayChu(M.bbNgay) + ";"),
    d1("Theo đề nghị của " + dots(M.tdDv, 12) + " tại Báo cáo thẩm định số " + dots(M.tdSo, 5) + " " + (M.tdNgay ? ngayChu(M.tdNgay) : "ngày ……") + "."),
    { k: "p", al: "center", d: [[T("QUYẾT ĐỊNH:", "b")]] },
    { k: "p", d: [
      [T("Điều 1. Hỗ trợ kinh phí cho tổ chức/cá nhân: " + dots(M.doiTuong, 16), "b")],
      [T("1. Nội dung hỗ trợ: " + dots(M.nd, 16))], [T("2. Khối lượng/diện tích/quy mô được hỗ trợ: " + dots(M.kl, 14))],
      [T("3. Số tiền hỗ trợ: " + (soDong(M.tien) ? fmt(soDong(M.tien)) : "………") + " đồng (Bằng chữ: " + (bangChu(M.tien) || "…………") + ")")],
      [T("4. Nguồn kinh phí: " + dots(M.nguon, 14))], [T("5. Cơ quan, đơn vị chi trả: " + dots(M.chiTra, 10) + "; hình thức chi trả: " + dots(M.hinhThuc, 10))],
      [T("6. Số lần hỗ trợ, số tiền và năm dự kiến nghiệm thu, thanh toán của từng lần (nếu hỗ trợ nhiều lần): " + dots(M.soLan, 14))],
      [T("7. Phần hỗ trợ có thời điểm nghiệm thu, thanh toán sau ngày 31 tháng 12 năm 2030 (nếu có): " + (soDong(M.sau2030) ? fmt(soDong(M.sau2030)) : "………") + " đồng; phần này chỉ được thực hiện khi Hội đồng nhân dân tỉnh gia hạn thời hạn có hiệu lực của Nghị quyết hoặc ban hành nghị quyết mới quy định việc tiếp tục hỗ trợ.")],
      [T("8. Danh sách hộ và số tiền của từng hộ (trường hợp hồ sơ chung theo Mẫu số 04): " + dots(M.hoDS, 14))]] },
    d1("Điều 2. Tổ chức/cá nhân được hỗ trợ có trách nhiệm sử dụng kinh phí đúng mục đích, thực hiện đầy đủ cam kết, duy trì mục đích sử dụng trong thời hạn " + dots(M.namDT, 4) + " năm và hoàn trả kinh phí trong các trường hợp quy định tại khoản 6 Điều 3 Nghị quyết số 42/2026/NQ-HĐND; chịu sự kiểm tra, giám sát theo quy định."),
    d1("Điều 3. Quyết định này có hiệu lực kể từ ngày ký. Các cơ quan, đơn vị (ghi cụ thể) và tổ chức/cá nhân có liên quan chịu trách nhiệm thi hành Quyết định này."),
    { k: "p", d: [[T("Nơi nhận:", "b")], [T("- ………….")], [T("- ………….")]] },
    { k: "p", al: "right", d: [[T("TM. ỦY BAN NHÂN DÂN", "b")], [T("CHỦ TỊCH", "b")]] }
  ];
}
var M4_RONG = { kg: "", dm: "", dc: "", dt: "", nd: "", raw: "" };
/* Dán từ Excel (cột cách nhau bằng Tab) hoặc gõ mỗi hộ một dòng, cột cách nhau bằng dấu chấm phẩy */
function parseHo(raw) {
  return String(raw || "").split(/\r?\n/).map(function (l) { return l.replace(/\s+$/, ""); }).filter(function (l) { return l.trim(); }).map(function (l) {
    var c = l.indexOf("\t") >= 0 ? l.split("\t") : l.split(";"); c = c.map(function (x) { return x.trim(); });
    return { ten: c[0] || "", cccd: c[1] || "", dc: c[2] || "", nd: c[3] || "", kp: c[4] || "" };
  });
}
function tongHo(rows) { var t = 0; rows.forEach(function (r) { t += soDong(r.kp); }); return t; }
function mauKhoi04(M) {
  var dots = function (v, n) { v = String(v || "").trim(); return v || "…".repeat(n || 14); }, T = function (x, f) { return [x, f || ""]; };
  var rows = parseHo(M.raw), tong = tongHo(rows);
  return [
    { k: "p", d: [[T("Mẫu số 04. Danh sách hộ gia đình, cá nhân đề nghị hỗ trợ (hồ sơ chung)", "bi")]] },
    { k: "p", al: "center", d: [[T("CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM", "b")], [T("Độc lập - Tự do - Hạnh phúc", "b")]] },
    { k: "p", al: "center", to: 15, d: [[T("DANH SÁCH HỘ GIA ĐÌNH, CÁ NHÂN ĐỀ NGHỊ HỖ TRỢ", "b")], [T("Kính gửi: " + dots(M.kg, 30))]] },
    { k: "p", d: [[T("Căn cứ Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La quy định một số chính sách hỗ trợ phát triển nông nghiệp trên địa bàn tỉnh Sơn La giai đoạn 2026 - 2030.")],
      [T("Đầu mối lập hồ sơ (hợp tác xã/tổ hợp tác/trưởng thôn, bản, tiểu khu, tổ dân phố): " + dots(M.dm, 12) + "; địa chỉ: " + dots(M.dc, 12) + "; điện thoại: " + dots(M.dt, 12))],
      [T("Nội dung đề nghị hỗ trợ (Điều 5 hoặc khoản 4 Điều 7 Nghị quyết): " + dots(M.nd, 20))]] },
    { k: "bang", w: [500, 1700, 1400, 1400, 1500, 1300, 1271], al: ["center", "left", "left", "left", "left", "right", "left"], span: 5, sau: 1,
      dau: ["STT", "Họ, tên chủ hộ/cá nhân", "Số định danh cá nhân", "Địa chỉ (thôn, bản)", "Nội dung, quy mô/khối lượng", "Kinh phí đề nghị (đồng)", "Ký hoặc điểm chỉ của hộ"],
      hang: rows.map(function (r, i) { return [String(i + 1), r.ten, r.cccd, r.dc, r.nd, soDong(r.kp) ? fmt(soDong(r.kp)) : r.kp, ""]; }),
      chan: ["Tổng cộng: " + (rows.length || "……") + " hộ", rows.length ? fmt(tong) : ""] },
    { k: "p", d: [[T("Kèm theo: văn bản ủy quyền của các hộ; tài liệu chứng minh đáp ứng điều kiện hỗ trợ theo Phụ lục II.")], [T("Đầu mối cam kết thông tin kê khai là đúng sự thật và chịu trách nhiệm trước pháp luật.")]] },
    { k: "p", al: "right", d: [[T("……, ngày ….. tháng ….. năm ……", "i")], [T("ĐẠI DIỆN ĐẦU MỐI", "b")], [T("(Ký, ghi rõ họ tên, đóng dấu nếu có)", "i")]] }
  ];
}

/* ---- Hiệu chỉnh nội dung Quyết định 3044/QĐ-UBND theo Nghị quyết khi hai văn bản diễn đạt khác nhau (xem TTHC_GHI_CHU, LUUY) ---- */
var HIEU_CHINH_NQ = [];
(function () {
  if (typeof TTHC === "undefined") return;
  var ghi = function (id, nd) { HIEU_CHINH_NQ.push({ id: id, nd: nd }); };
  var t1 = tthcById("t1"), x1 = tthcById("x1"), t2 = tthcById("t2"), x4 = tthcById("x4");
  if (t1) { t1.doiTuong = t1.doiTuong.map(function (x) { return x.replace(/ trên địa bàn từ 02 xã, phường trở lên\.$/, ". Theo điểm d khoản 3 Điều 11 Nghị quyết, thủ tục này áp dụng đối với doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã và đối với hoạt động trên địa bàn từ 02 xã, phường trở lên."); }); ghi("t1", "đối tượng theo điểm d khoản 3 Điều 11"); }
  if (x1) { x1.doiTuong = x1.doiTuong.map(function (x) { return x.replace(/^Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã, cá nhân vay vốn/, "Cá nhân vay vốn").replace(/ trên địa bàn một xã, phường\.$/, " trên địa bàn một xã, phường. Theo điểm d khoản 3 Điều 11 Nghị quyết, doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã nộp theo thủ tục cấp tỉnh số 1."); }); ghi("x1", "đối tượng chỉ còn cá nhân trong một xã"); }
  if (t2) { t2.doiTuong = ["Hỗ trợ thuê chuyên gia (khoản 1 Điều 6): " + byId("d6-1").dt, "Hỗ trợ xây dựng vườn sưu tập giống, vườn giống gốc (khoản 2 Điều 6): " + byId("d6-2").dt, "Hỗ trợ trồng sâm dưới tán rừng, mã số vùng trồng (khoản 3 Điều 6): " + byId("d6-3").dt]; ghi("t2", "đối tượng tách theo khoản 1, 2, 3 Điều 6"); }
  if (x4) {
    x4.doiTuong = x4.doiTuong.filter(function (x) { return !/chế phẩm sinh học/.test(x); });
    var k = 0, chu = "abcdefghij"; x4.dieuKien = x4.dieuKien.map(function (x) { return /^[a-zđ]\)\s/.test(x) ? chu[k++] + x.slice(1) : x; });
    ghi("x4", "bỏ đoạn đối tượng trùng, đánh lại ký hiệu mục (10)");
  }
  if (typeof QUY_TRINH !== "undefined") QUY_TRINH.forEach(function (q) { if (q.cap !== "xa") return; q.buoc.forEach(function (b) { if (/^Hội đồng thẩm định tổ chức thẩm định hồ sơ$/.test(b.cv)) { b.cv = "Cơ quan chủ trì thẩm định (cơ quan chuyên môn thuộc UBND cấp xã) thẩm định hồ sơ"; b.hc = "Phụ lục II ghi “Hội đồng thẩm định”; áp dụng theo Nghị quyết (điểm b khoản 3 Điều 11): cơ quan chủ trì thẩm định."; } }); });
})();

/* ---- Quy trình nội bộ (Phụ lục II Quyết định 3044/QĐ-UBND) ---- */
function quyTrinhCuaTT(id) { return (typeof QUY_TRINH === "undefined" ? [] : QUY_TRINH).filter(function (q) { return q.id === id; })[0]; }
function tongNgayQT(q) { return q.buoc.reduce(function (a, b) { return a + b.ngay; }, 0); }
function ngayQTText(x) { return x === 0.25 ? "1/4 ngày" : (x === 0.5 ? "1/2 ngày" : (x === 0.75 ? "3/4 ngày" : String(x).replace(".", ",") + " ngày")); }
/* Hạn dự kiến của từng bước theo ngày nhận đủ hồ sơ hợp lệ: cộng dồn thời gian các bước, tính ngày làm việc (bỏ cuối tuần, lễ, Tết) như bộ tính thời hạn */
function lichQuyTrinh(q, khoa) {
  var T = TT.thoiHan, d0 = T.tuKhoa(khoa); if (!q || !d0) return null;
  var cum = 0, kq = q.buoc.map(function (b) { cum += b.ngay; var r = T.tinh({ ngayNhan: d0, soNgay: Math.ceil(cum - 1e-9), donVi: "ngày làm việc" }); return { b: b, cum: cum, han: r.ngayHen }; });
  return { d0: d0, buoc: kq, cuoi: kq.length ? kq[kq.length - 1].han : null };
}
