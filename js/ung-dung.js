
/* ====== GIAO DIỆN ỨNG DỤNG (logic thuần ở loi.js, xuất Word ở docx.js) ====== */
(function () {
"use strict";
var $ = function (s, r) { return (r || document).querySelector(s); };
var main = $("#main");
var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };

function hl(text, toks) {
  text = String(text); if (!toks || !toks.length) return esc(text);
  var n = norm(text), mark = new Array(text.length + 1).fill(0);
  toks.forEach(function (t) { if (!t) return; var i = 0; while ((i = n.indexOf(t, i)) >= 0) { for (var k = i; k < i + t.length; k++) mark[k] = 1; i += t.length; } });
  var out = "", on = false;
  for (var j = 0; j < text.length; j++) { if (mark[j] && !on) { out += "<mark>"; on = true; } if (!mark[j] && on) { out += "</mark>"; on = false; } out += esc(text[j]); }
  return out + (on ? "</mark>" : "");
}

/* ---- trạng thái ---- */
var S = { mauTab: "m12", q: "", who: "all", nhom: "all", tq: "all", ids: null, tinhHuong: "", hsSel: [], checks: {}, calc: "loan", choice: 0, vals: {}, thNgay: "", thNgan: false, luuy: "all" };
try { var raw = localStorage.getItem("nq42-state"); if (raw) { var o = JSON.parse(raw); S.hsSel = o.hsSel || []; S.checks = o.checks || {}; } } catch (e) {}
function luu() { try { localStorage.setItem("nq42-state", JSON.stringify({ hsSel: S.hsSel, checks: S.checks })); } catch (e) {} }
(function () { var t = new Date(); S.thNgay = TT.thoiHan.khoa(t); })();

/* ---- nguyên văn ---- */
function vbHtml(ps, toks) {
  return ps.map(function (x) { return '<p style="margin:0 0 8px;padding-left:' + (x[0] === 2 ? 22 : 0) + 'px;line-height:1.7">' + hl(x[1], toks) + "</p>"; }).join("");
}
function snippet(x, toks) {
  var n = norm(x), at = -1; toks.forEach(function (t) { var i = n.indexOf(t); if (i >= 0 && (at < 0 || i < at)) at = i; });
  var a = Math.max(0, at - 90), b = Math.min(x.length, a + 300);
  return (a > 0 ? "…" : "") + hl(x.slice(a, b), toks) + (b < x.length ? "…" : "");
}
/* ---- thành phần ---- */
var ICON = { "tong-quan": "M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z", "chinh-sach": "M4 5h16M4 12h16M4 19h10", "ho-so": "M7 3h8l4 4v14H7zM14 3v5h5M10 13h6M10 17h6", "quy-trinh": "M5 4h6v5H5zM13 15h6v5h-6zM8 9v3a2 2 0 0 0 2 2h3", "cong-cu": "M5 3h14v18H5zM8 7h8M8 11h2M12 11h2M16 11h0M8 15h2M12 15h2M16 15h0", "van-ban": "M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2zM8 7h6M8 11h6", "luu-y": "M12 3l10 18H2zM12 10v5M12 18h0", "dien-mau": "M4 20h4L19 9l-4-4L4 16zM13 7l4 4", "thu-tuc": "M6 3h9l4 4v14H6zM14 3v5h5M9 13l2 2 4-4M9 18h6", "du-dieu-kien": "M9 12l2 2 4-4M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20z", "gop-y": "M3 6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM3 7l9 6 9-6", "gioi-thieu": "M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 11v6M12 7.5h0" };
var NAV = [["tong-quan", "Tổng quan"], ["chinh-sach", "Chính sách hỗ trợ"], ["thu-tuc", "Thủ tục hành chính"], ["du-dieu-kien", "Kiểm tra điều kiện"], ["ho-so", "Hồ sơ và biểu mẫu"], ["quy-trinh", "Quy trình, thời hạn"], ["cong-cu", "Tính mức hỗ trợ"], ["van-ban", "Nguyên văn theo Điều"], ["dien-mau", "Điền mẫu đơn, xuất Word"], ["luu-y", "Lưu ý áp dụng"], ["gop-y", "Câu hỏi, kiến nghị"], ["gioi-thieu", "Giới thiệu, phạm vi"]];
function ico(k) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON[k] + '"/></svg>'; }
function chips(p) { return p.who.map(function (w) { return '<span class="chip x">' + esc(WHO[w]) + "</span>"; }).join(""); }
function go(h) { if (location.hash === "#" + h) render(); else location.hash = h; }
function head(t, s) { return '<div class="tieu-de"><h1>' + t + "</h1>" + (s ? "<p>" + s + "</p>" : "") + "</div>"; }
function nhanCap(p) { return { tinh: "UBND tỉnh duyệt", xa: "UBND xã duyệt", "ca-hai": "Tỉnh hoặc xã duyệt" }[capDuyet(p)]; }
function rowCs(p, toks) {
  return '<button class="dong-cs" type="button" data-go="cs-' + p.id + '"><div class="ma">' + hl(p.ma, toks) + "</div><div><h3>" + hl(p.ten, toks) + "</h3><p>" + hl(p.tt, toks) + '</p><div class="hang" style="margin-top:8px">' + chips(p) + '</div></div><span class="chip ' + (p.ngan ? "v" : "") + '">' + (p.ngan ? "Hạn rút ngắn" : nhanCap(p)) + "</span></button>";
}

/* ---- Tổng quan ---- */
function vTongQuan() {
  var nh = Object.keys(NHOM).map(function (k) { var n = CS.filter(function (p) { return p.nhom === k; }).length; return '<button class="tinhhuong" type="button" data-nhom="' + k + '"><b>' + esc(NHOM[k]) + "</b><span>" + n + " nội dung hỗ trợ</span></button>"; }).join("");
  var th = TINHHUONG.map(function (t, i) { return '<button class="tinhhuong" type="button" data-th="' + i + '"><b>' + esc(t.t) + "</b><span>" + esc(t.s) + "</span></button>"; }).join("");
  return '<div class="trang">' +
    '<section class="hero"><div class="hero-nd"><span class="hero-nhan">Cẩm nang tra cứu</span><h1>Chính sách hỗ trợ phát triển nông nghiệp <em>Sơn La</em> 2026–2030</h1><p>Hướng dẫn thực thi chi tiết <b>Nghị quyết 42/2026/NQ-HĐND</b> về chính sách hỗ trợ phát triển nông, lâm, thủy sản: mức hỗ trợ, điều kiện, hồ sơ, thẩm quyền và thời hạn.</p><div class="hang"><a class="nut hero-nut" href="#chinh-sach">Xem chính sách hỗ trợ</a><a class="nut hero-nut hero-nut2" href="#cong-cu">Tính nhanh mức hỗ trợ</a></div><div class="hero-chan">Ban hành ngày 19/11/2026 &nbsp;|&nbsp; Áp dụng từ 01/12/2026 đến 31/12/2030</div></div><div class="hero-hinh"><img class="hero-anh" src="tai-nguyen/hero.webp" width="569" height="712" alt="Đồi chè bậc thang vùng cao Sơn La, nhà kính lắp pin mặt trời và tàu bay không người lái phun thuốc ở xa" fetchpriority="high"></div></section>' +
    '<section><h2 style="margin-bottom:10px">Tôi thuộc tình huống nào</h2><div class="luoi l3">' + th + "</div></section>" +
    '<section><h2 style="margin-bottom:10px">Nộp hồ sơ ở đâu?</h2><div class="luoi l2"><button class="tinhhuong" type="button" data-go="thu-tuc"><b>Cấp tỉnh: 4 thủ tục</b><span>' + esc(noiNop(tthcById("t1"))) + '. Lãi suất tín dụng, vùng trồng sâm, các-bon rừng và thuê chuyên gia, vùng nguyên liệu.</span></button><button class="tinhhuong" type="button" data-go="thu-tuc"><b>Cấp xã: 5 thủ tục</b><span>' + esc(noiNop(tthcById("x1"))) + '. Lãi suất tín dụng, cà phê chè, chế phẩm sinh học, hữu cơ và công nghệ, thủy sản.</span></button></div></section><section><h2 style="margin-bottom:10px">Theo nhóm chính sách</h2><div class="luoi l3">' + nh + "</div></section>" +
    '<section class="the"><h2 style="margin-bottom:8px">Ba điều cần nhớ trước khi lập hồ sơ</h2><ul style="margin:0;padding-left:18px;display:grid;gap:6px"><li>Hỗ trợ <b>sau khi</b> hoạt động hoàn thành và được kiểm tra, nghiệm thu; riêng lãi suất tín dụng và tổ chức cộng đồng thủy sản chi trả theo kỳ 06 tháng (khoản 4 Điều 3).</li><li>Không hỗ trợ trùng nội dung, hạng mục, khoản chi; đã hưởng Chương trình mục tiêu quốc gia thì không hỗ trợ theo Nghị quyết này (khoản 2, 3 Điều 3).</li><li>Tài sản được hỗ trợ phải duy trì mục đích sử dụng 05 năm hoặc 03 năm tùy loại, nếu không phải hoàn trả (khoản 5, 6 Điều 3).</li></ul><p style="margin:12px 0 0"><a class="nut" href="#luu-y">Xem đủ các lưu ý áp dụng</a></p></section><section class="the"><h2 style="margin-bottom:6px">Có câu hỏi, kiến nghị, phản ánh?</h2><p style="margin:0 0 12px;color:var(--chu-phu)">Gửi tới hộp thư của Sở Nông nghiệp và Môi trường tỉnh Sơn La: <b>' + HOP_THU + '</b></p><a class="nut chinh" href="#gop-y">Soạn thư gửi Sở</a></section></div>';
}

/* ---- Danh sách chính sách ---- */
function filtered() {
  return CS.filter(function (p) {
    if (S.ids && S.ids.indexOf(p.id) < 0) return false;
    if (S.who !== "all" && p.who.indexOf(S.who) < 0) return false;
    if (S.nhom !== "all" && p.nhom !== S.nhom) return false;
    if (S.tq !== "all") { var cd = capDuyet(p); if (cd !== "ca-hai" && cd !== S.tq) return false; }
    return true;
  });
}
function pill(attr, val, label, on) { return '<button class="vien" type="button" data-' + attr + '="' + val + '" aria-pressed="' + on + '">' + esc(label) + "</button>"; }
function vChinhSach() {
  var l = filtered();
  var f = '<div class="the" style="display:grid;gap:14px"><div><div class="muc" style="padding:0;border:0;grid-template-columns:110px minmax(0,1fr)"><b>Đối tượng</b><div class="loc">' + pill("who", "all", "Tất cả", S.who === "all") + Object.keys(WHO).map(function (k) { return pill("who", k, WHO[k], S.who === k); }).join("") + '</div></div></div><div class="muc" style="padding:0;border:0;grid-template-columns:110px minmax(0,1fr)"><b>Nhóm</b><div class="loc">' + pill("nhom", "all", "Tất cả", S.nhom === "all") + Object.keys(NHOM).map(function (k) { return pill("nhom", k, k === "huu-co" ? "Hữu cơ, công nghệ, năng lượng (Điều 7)" : NHOM[k], S.nhom === k); }).join("") + '</div></div><div class="muc" style="padding:0;border:0;grid-template-columns:110px minmax(0,1fr)"><b>Thẩm quyền</b><div class="loc">' + pill("tq", "all", "Tất cả", S.tq === "all") + pill("tq", "tinh", "UBND tỉnh phê duyệt", S.tq === "tinh") + pill("tq", "xa", "UBND cấp xã phê duyệt", S.tq === "xa") + "</div></div></div>";
  var sh = S.ids ? '<div class="canh" style="background:var(--chinh-nhat);color:var(--chinh-dam);border-color:transparent">Đang lọc theo tình huống: <b>' + esc(S.tinhHuong) + '</b>. <button class="vien" type="button" data-act="bo-th">Bỏ lọc tình huống</button></div>' : "";
  return '<div class="trang">' + head("Chính sách hỗ trợ", "Chọn một nội dung để xem mức hỗ trợ, điều kiện, phương thức, hồ sơ và thẩm quyền.") + sh + f + '<div class="hang khong-in"><button class="nut" type="button" data-go="ts-tat-ca">Bảng tóm tắt tất cả chính sách (in, lưu PDF)</button></div><div class="the" style="padding:6px 18px"><h2 class="sr">Danh sách chính sách</h2><div style="padding:12px 0;color:var(--chu-phu);font-size:calc(13px*var(--fs))">' + l.length + " nội dung phù hợp</div>" + (l.length ? l.map(function (p) { return rowCs(p); }).join("") : '<div class="trong">Không có nội dung nào khớp bộ lọc. Hãy bỏ bớt điều kiện lọc.</div>') + "</div></div>";
}

/* ---- Chi tiết ---- */
function ul(a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; }
function vChiTiet(id) {
  var p = byId(id); if (!p) return vKhong();
  var i = CS.indexOf(p), pr = CS[i - 1], nx = CS[i + 1];
  var hs = dsHoSo(p);
  var tg = p.ngan ? "Thẩm định 07 ngày làm việc; phê duyệt 02 ngày làm việc; tổng không quá 10 ngày làm việc kể từ ngày nhận đủ hồ sơ." : "Thẩm định 15 ngày làm việc; phê duyệt 03 ngày làm việc; tổng không quá 19 ngày làm việc kể từ ngày nhận đủ hồ sơ.";
  if (p.id === "d4" || p.id === "d9") tg += " Quyết định phê duyệt ban hành một lần cho toàn bộ thời gian hỗ trợ.";
  return '<div class="trang"><div class="vet"><a href="#chinh-sach">Chính sách hỗ trợ</a> / <span>' + esc(p.ma) + '</span></div><div class="tieu-de"><div class="hang" style="margin-bottom:8px"><span class="chip v">' + esc(p.ma) + '</span><span class="chip">' + esc(NHOM[p.nhom]) + "</span>" + (p.ngan ? '<span class="chip v">Thời hạn rút ngắn</span>' : "") + "</div><h1>" + esc(p.ten) + "</h1><p>" + esc(p.tt) + '</p></div><div class="hang khong-in">' + (p.calc ? '<button class="nut chinh" type="button" data-calc="' + p.calc + '">Tính nhanh mức hỗ trợ</button>' : "") + '<button class="nut" type="button" data-hs="' + p.id + '">Lập phiếu hồ sơ</button><button class="nut" type="button" data-go="quy-trinh">Tính thời hạn giải quyết</button><button class="nut" type="button" data-go="ts-' + p.id + '">Phiếu tóm tắt (in, PDF)</button><button class="nut" type="button" data-act="chep-td" data-id="' + p.id + '">Sao chép trích dẫn</button><button class="nut" type="button" data-gopy="' + p.id + '">Hỏi đáp về chính sách này</button></div>' +
    '<div class="the"><div class="muc"><b>Mức hỗ trợ</b>' + ul(p.muc) + '</div><div class="muc"><b>Đối tượng</b><div>' + esc(p.dt) + '<div class="hang" style="margin-top:8px">' + chips(p) + '</div></div></div><div class="muc"><b>Điều kiện</b>' + ul(p.dk) + '</div><div class="muc"><b>Phương thức, thời điểm</b>' + ul(p.pt) + "</div>" + (p.duy ? '<div class="muc"><b>Duy trì tài sản</b><div>' + esc(p.duy) + " Không duy trì thì phải hoàn trả tương ứng thời gian còn lại (điểm b khoản 6 Điều 3).</div></div>" : "") +
    '<div class="muc"><b>Hồ sơ</b><div><p style="margin:0 0 6px">Mẫu số 01 (Đơn đề nghị), Mẫu số 02 (Bảng kê)' + (p.chung ? ", hoặc Mẫu số 04 nếu lập hồ sơ chung qua đầu mối" : "") + ". Tài liệu chứng minh theo Phụ lục II (" + esc(p.pl) + "):</p>" + ul(hs) + '</div></div><div class="muc"><b>Thẩm quyền</b><div>' + esc(p.tq) + '</div></div><div class="muc"><b>Thủ tục hành chính</b><div>' + tthcCuaCS(p).map(function (t) { return '<div style="margin-bottom:10px"><b>' + esc(tenTT(t)) + '</b><br>Nơi nộp: ' + esc(noiNop(t)) + '.<br>Cách thức: ' + esc(cachThucText(t)) + '. Số lượng: ' + esc(t.soLuong.replace(/\.$/, '')) + '. Phí, lệ phí: ' + esc(t.phi.replace(/\.$/, '')) + '.<br>Kết quả: ' + esc(t.ketQua.replace(/\.$/, '')) + '.<br><button class="vien khong-in" type="button" data-go="tt-' + t.id + '" style="margin-top:6px">Xem thủ tục và danh mục hồ sơ</button></div>'; }).join('') + '</div></div><div class="muc"><b>Thời hạn giải quyết</b><div>' + esc(tg) + " (khoản 3 Điều 11).</div></div></div>" +
    (function () { var v = vbPartOf(p); return v ? '<details class="the" open><summary><span class="chip v">Nguyên văn</span> ' + esc(p.ma) + " Nghị quyết số 42/2026/NQ-HĐND</summary>" + vbHtml(v.p) + "</details>" : ""; })() + '<div class="canh">Phần tóm lược phía trên được hệ thống hóa từ Nghị quyết số 42/2026/NQ-HĐND (căn cứ ' + esc(p.ma) + "); phần nguyên văn lấy từ văn bản Nghị quyết. Khi áp dụng chính thức, đối chiếu với bản đã ký.</div>" +
    '<div class="hang khong-in" style="justify-content:space-between">' + (pr ? '<button class="nut" type="button" data-go="cs-' + pr.id + '">← ' + esc(pr.ma) + "</button>" : "<span></span>") + (nx ? '<button class="nut" type="button" data-go="cs-' + nx.id + '">' + esc(nx.ma) + " →</button>" : "") + "</div></div>";
}

/* ---- Hồ sơ và biểu mẫu ---- */
function phieu(toText) {
  var sel = S.hsSel.map(byId).filter(Boolean), t = "", h = "";
  if (!sel.length) return toText ? "" : '<div class="trong the">Chưa chọn nội dung hỗ trợ nào. Chọn ở phía trên để lập phiếu hồ sơ.</div>';
  var chung = sel.some(function (p) { return p.chung; });
  t += "PHIẾU HƯỚNG DẪN HỒ SƠ ĐỀ NGHỊ HỖ TRỢ (Nghị quyết số 42/2026/NQ-HĐND)\n";
  sel.forEach(function (p) {
    t += "\n" + p.ma + ". " + p.ten + "\n  - Mẫu số 01, Mẫu số 02" + (p.chung ? " (hoặc Mẫu số 04 nếu lập hồ sơ chung)" : "") + "\n";
    var hs = dsHoSo(p);
    hs.forEach(function (x, k) { var key = p.id + ":" + k; t += "  [" + (S.checks[key] ? "x" : " ") + "] " + x + "\n"; });
    t += "  Thẩm quyền: " + p.tq + "\n"; tthcCuaCS(p).forEach(function (tt) { t += "  " + tenCap(tt) + " số " + tt.stt + ": nộp tại " + noiNop(tt) + "; " + tt.soLuong.replace(/\.$/, "") + "; phí: " + tt.phi.replace(/\.$/, "").toLowerCase() + "\n"; });
    h += '<div class="the"><h3>' + esc(p.ma) + ". " + esc(p.ten) + '</h3><div class="ck" style="border-top:0"><input type="checkbox" checked disabled aria-label="Mẫu"><div>Mẫu số 01 (Đơn đề nghị hỗ trợ) và Mẫu số 02 (Bảng kê khối lượng, chi phí và kinh phí đề nghị)' + (p.chung ? ". Nếu lập hồ sơ chung: Mẫu số 04 kèm văn bản ủy quyền của các hộ." : "") + "</div></div>" + hs.map(function (x, k) { var key = p.id + ":" + k; return '<label class="ck"><input type="checkbox" data-ck="' + key + '"' + (S.checks[key] ? " checked" : "") + "><div>" + esc(x) + "</div></label>"; }).join("") + '<div class="vet" style="margin-top:10px">' + esc(p.tq) + "</div>" + tthcCuaCS(p).map(function (t) { return '<div class="vet" style="margin-top:6px"><b>' + esc(tenCap(t) + ' số ' + t.stt) + '</b>: nộp tại ' + esc(noiNop(t)) + ', ' + esc(t.soLuong.replace(/\.$/, '')) + ', phí: ' + esc(t.phi.replace(/\.$/, '').toLowerCase()) + '. <a href="#tt-' + t.id + '">Xem thủ tục</a></div>'; }).join('') + "</div>";
  });
  t += "\nNơi nộp: Cổng Dịch vụ công quốc gia; bưu chính công ích; hoặc trực tiếp tại Bộ phận Một cửa cấp tỉnh, cấp xã (điểm a khoản 2 Điều 11).\nTài liệu do cơ quan nhà nước cấp hoặc đã có trong cơ sở dữ liệu quốc gia, chuyên ngành: không phải nộp, chỉ kê khai số, ngày, cơ quan ban hành (điểm e khoản 1 Điều 11).\n";
  if (toText) return t;
  return h + '<div class="the"><b>Nơi nộp hồ sơ.</b> Nộp trực tuyến qua Cổng Dịch vụ công quốc gia, gửi qua dịch vụ bưu chính công ích hoặc nộp trực tiếp tại Bộ phận Một cửa cấp tỉnh, cấp xã. Bộ phận Một cửa chuyển hồ sơ đến cơ quan chủ trì thẩm định (Sở Nông nghiệp và Môi trường hoặc cơ quan chuyên môn cấp xã).' + (chung ? "<br>Hồ sơ chung (Mẫu số 04): đầu mối là hợp tác xã, tổ hợp tác hoặc trưởng thôn, bản, tiểu khu, tổ dân phố được hộ ủy quyền bằng văn bản." : "") + "</div>";
}
function vHoSo() {
  var sel = CS.map(function (p) { return '<button class="vien" type="button" data-hsx="' + p.id + '" aria-pressed="' + (S.hsSel.indexOf(p.id) >= 0) + '">' + esc(p.ma + (p.ma.indexOf("Điều 7") > 0 || p.ma.indexOf("Điều 6") > 0 ? "" : "")) + ": " + esc(p.ten.length > 46 ? p.ten.slice(0, 44) + "…" : p.ten) + "</button>"; }).join("");
  var mau = MAU.map(function (m) { return "<tr><td><b>Mẫu số " + m.so + "</b></td><td>" + esc(m.ten) + "</td><td>" + esc(m.ghi) + "</td></tr>"; }).join("");
  return '<div class="trang">' + head("Hồ sơ và biểu mẫu", "Chọn một hoặc nhiều nội dung hỗ trợ để lập phiếu hồ sơ theo Phụ lục II, kèm Mẫu số 01, 02, 04. Dấu kiểm được lưu trên trình duyệt này.") +
    '<div class="the khong-in"><div class="loc">' + sel + '</div><div class="hang" style="margin-top:12px"><button class="vien" type="button" data-act="hs-xoa">Bỏ chọn tất cả</button></div></div><div id="phieu" class="lh">' + phieu() + '</div><div class="hang khong-in"><button class="nut chinh" type="button" data-act="chep">Sao chép phiếu</button><button class="nut" type="button" data-act="in">In phiếu</button><span id="tb" class="vet"></span></div>' +
    '<section><h2 style="margin-bottom:10px">Biểu mẫu kèm theo Nghị quyết (Phụ lục I)</h2><div class="cuon"><table><thead><tr><th>Mẫu</th><th>Tên biểu mẫu</th><th>Sử dụng</th></tr></thead><tbody>' + mau + "</tbody></table></div></section></div>";
}

/* ---- Quy trình, thời hạn ---- */
function vQuyTrinh() {
  var st = [["Lập hồ sơ", "Mẫu số 01, Mẫu số 02, tài liệu chứng minh theo Phụ lục II. Điều 5 và khoản 4 Điều 7: đầu mối lập hồ sơ chung theo Mẫu số 04."], ["Nộp, tiếp nhận", "Cổng Dịch vụ công quốc gia, bưu chính công ích hoặc trực tiếp tại Bộ phận Một cửa. Trong 02 ngày làm việc, nếu hồ sơ chưa hợp lệ thì có văn bản hướng dẫn bổ sung."], ["Thẩm định", "15 ngày làm việc (07 ngày với Điều 5 và khoản 4 Điều 7) kể từ ngày nhận đủ hồ sơ: khai thác dữ liệu, lấy ý kiến, kiểm tra thực tế, lập biên bản, báo cáo thẩm định."], ["Phê duyệt", "03 ngày làm việc (02 ngày) kể từ ngày nhận báo cáo thẩm định: ký Quyết định theo Mẫu số 03 hoặc có văn bản từ chối nêu rõ lý do. Gửi quyết định trong 01 ngày làm việc."], ["Chi trả", "Trong 05 ngày làm việc kể từ ngày nhận quyết định: chuyển khoản hoặc tiền mặt (hộ không có tài khoản). Lãi suất tín dụng, tổ chức cộng đồng: 06 tháng/lần."]];
  var sv = st.map(function (s, i) { return '<div class="buoc"><i>' + (i + 1) + "</i><div><h3>" + s[0] + '</h3><div style="color:var(--chu-phu)">' + s[1] + "</div></div></div>"; }).join("");
  var lane = function (t, a) { return '<div class="lan"><b>' + t + "</b><div>" + a.map(function (x) { return '<div class="hop">' + x + "</div>"; }).join("") + "</div></div>"; };
  var sd = lane("Tổ chức, cá nhân, đầu mối", ["Lập hồ sơ: Mẫu 01, 02, Phụ lục II (hoặc Mẫu 04)", "Nộp hồ sơ", "Bổ sung theo hướng dẫn nếu chưa hợp lệ", "Nhận quyết định phê duyệt, nhận kinh phí"]) + lane("Bộ phận Một cửa cấp tỉnh, cấp xã", ["Tiếp nhận hồ sơ", "Chuyển cơ quan chủ trì thẩm định"]) + lane("Cơ quan chủ trì thẩm định<br><small style='font-weight:400'>Sở Nông nghiệp và Môi trường; cơ quan chuyên môn cấp xã</small>", ["Trong 02 ngày làm việc: trả lời nếu hồ sơ chưa hợp lệ", "Thẩm định 15 (07) ngày làm việc; kiểm tra thực tế; lập biên bản", "Lập báo cáo thẩm định, trình cơ quan giải quyết"]) + lane("Cơ quan giải quyết<br><small style='font-weight:400'>UBND tỉnh; UBND cấp xã</small>", ["Trong 03 (02) ngày làm việc: xem xét, ký Quyết định (Mẫu 03) hoặc văn bản từ chối", "Gửi quyết định trong 01 ngày làm việc"]) + lane("Cơ quan, đơn vị chi trả", ["Trong 05 ngày làm việc: chi trả kinh phí", "Lãi suất, hoạt động cộng đồng: chi trả 06 tháng/lần theo quyết định một lần"]);
  return '<div class="trang">' + head("Quy trình và thời hạn giải quyết", "Điều 11 Nghị quyết. Tổng thời hạn giải quyết không quá 19 ngày làm việc kể từ ngày nhận đủ hồ sơ; riêng Điều 5 và khoản 4 Điều 7 không quá 10 ngày làm việc.") + '<h2 class="sr">Các bước giải quyết</h2><div class="the" style="display:grid;gap:18px">' + sv + '</div><section><h2 style="margin-bottom:10px">Sơ đồ luồng công việc theo cơ quan</h2><div>' + sd + '</div></section><section class="the khong-in"><h2 style="margin-bottom:8px">Quy trình nội bộ của từng thủ tục</h2><p class="vet" style="margin:0 0 8px">Từng bước xử lý, đơn vị chịu trách nhiệm và hạn dự kiến theo Phụ lục II Quyết định 3044/QĐ-UBND.</p><div class="loc">' + TTHC.map(function (t) { return '<button class="vien" type="button" data-go="tt-' + t.id + '">' + esc(tenCap(t) + " số " + t.stt) + "</button>"; }).join("") + '</div></section><section class="the"><h2 style="margin-bottom:12px">Tính ngày hẹn giải quyết (ngày làm việc, có tính lễ, Tết)</h2><div class="luoi l2" style="align-items:end"><label class="tt">Ngày nhận đủ hồ sơ hợp lệ<input type="date" id="th-ngay" value="' + S.thNgay + '"></label><label class="tt">Loại nội dung<select id="th-loai"><option value="0"' + (S.thNgan ? "" : " selected") + '>Nội dung thông thường: thẩm định 15, phê duyệt 03 ngày</option><option value="1"' + (S.thNgan ? " selected" : "") + ">Điều 5, khoản 4 Điều 7: thẩm định 07, phê duyệt 02 ngày</option></select></label></div><div id=\"th-kq\" style=\"margin-top:16px\">" + timeline() + "</div></section></div>";
}
function timeline() {
  var T = TT.thoiHan, x = tinhThoiHan(S.thNgay, S.thNgan); if (!x) return '<div class="trong">Nhập ngày nhận đủ hồ sơ hợp lệ.</div>';
  var d0 = x.d0, a = x.a, tong = x.tong, t1 = x.t1, t2 = x.t2, t3 = x.t3, t4 = x.t4, tt = x.tt, cb = x.cb;
  var r = function (n, t, d, c) { return "<tr><td>" + n + "</td><td>" + t + '</td><td><b>' + esc(T.hienThi(d)) + "</b></td><td>" + c + "</td></tr>"; };
  return '<div class="cuon"><table><thead><tr><th>Bước</th><th>Mốc</th><th>Ngày</th><th>Căn cứ</th></tr></thead><tbody>' + r("0", "Nhận đủ hồ sơ hợp lệ", d0, "Mốc tính (ngày đầu không tính)") + r("1", "Hạn kết thúc thẩm định (" + a[0] + " ngày làm việc)", t1.ngayHen, "Điểm b khoản 3 Điều 11") + r("2", "Hạn ký quyết định phê duyệt (" + a[1] + " ngày làm việc từ khi có báo cáo thẩm định)", t2.ngayHen, "Điểm c khoản 3 Điều 11") + r("3", "Hạn gửi quyết định (01 ngày làm việc)", t3.ngayHen, "Điểm đ khoản 3 Điều 11") + r("4", "Hạn chi trả (05 ngày làm việc từ khi nhận quyết định)", t4.ngayHen, "Điểm a khoản 4 Điều 11") + "</tbody></table></div>" +
    '<div class="kq" style="margin-top:14px"><div class="vet">Tổng thời hạn giải quyết không quá ' + tong + " ngày làm việc kể từ ngày nhận đủ hồ sơ</div><div class=\"lon\">" + esc(T.hienThi(tt.ngayHen)) + '</div><div class="vet">Ngày cuối cùng phải có quyết định đến tổ chức, cá nhân (khoản 3 Điều 11)' + (tt.ngayHen.getTime() === t3.ngayHen.getTime() ? "." : ". Lưu ý: ngày cộng dồn từng bước (" + esc(T.hienThi(t3.ngayHen)) + ") lệch ngày tổng, đối chiếu thủ công.") + "</div></div>" + cb.map(function (c) { return '<div class="canh" style="margin-top:8px">' + esc(c) + "</div>"; }).join("") + '<div class="canh" style="margin-top:8px">Kết quả tham khảo. Ngày lễ, Tết và ngày làm bù tính theo thông lệ nếu chưa có thông báo chính thức của năm; đối chiếu lịch nghỉ do cơ quan có thẩm quyền công bố.</div>';
}

/* ---- Tính mức hỗ trợ ---- */
function curCalc() { return CALCS.filter(function (c) { return c.id === S.calc; })[0] || CALCS[0]; }
function calcKq() {
  var r = tinhCalc(S.calc, S.choice, S.vals), amt = r.amt, capped = r.capped;
  return '<div class="kq"><div class="vet">Mức hỗ trợ tối đa ước tính</div><div class="lon">' + fmt(amt) + ' <span style="font-size:calc(18px*var(--fs))">triệu đồng</span></div>' + (capped ? '<div style="color:var(--vang);font-weight:600;margin-top:4px">Đã áp dụng hạn mức tối đa ' + fmt(r.cap) + " triệu đồng (số tính được " + fmt(r.raw) + " triệu đồng).</div>" : "") + '<ul style="margin:10px 0 0;padding-left:18px">' + r.lines.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" + (r.w.length ? '<div class="canh" style="margin-top:12px"><b>Lưu ý điều kiện</b><br>' + r.w.map(esc).join("<br>") + "</div>" : "") + '<p class="vet" style="margin-top:12px">Trần chung: tổng hỗ trợ một tổ chức không quá 10.000 triệu đồng trong thời hạn hiệu lực (khoản 2 Điều 3), không áp dụng với hộ gia đình, cá nhân, cộng đồng dân cư. Kết quả tham khảo, mức chính thức theo quyết định phê duyệt.</p>';
}
function vCongCu() {
  var c = curCalc();
  var pl = CALCS.map(function (x) { return '<button class="vien" type="button" data-calcx="' + x.id + '" aria-pressed="' + (x.id === c.id) + '">' + esc(x.label) + "</button>"; }).join("");
  var ch = c.ch.length ? '<div><div class="vet" style="margin-bottom:6px"><b>' + esc(c.ct) + '</b></div><div class="loc">' + c.ch.map(function (h, i) { return '<button class="vien" type="button" data-chx="' + i + '" aria-pressed="' + (i === S.choice) + '">' + esc(h.l) + "</button>"; }).join("") + "</div></div>" : "";
  var fl = c.f.map(function (f) { var v = S.vals[f[0]] !== undefined ? S.vals[f[0]] : f[3]; return '<label class="tt"><span>' + esc(f[1]) + " <small>(" + esc(f[2]) + ')</small></span><input type="number" inputmode="decimal" min="0" step="any" data-k="' + f[0] + '" value="' + esc(v) + '"></label>'; }).join("");
  return '<div class="trang">' + head("Tính nhanh mức hỗ trợ tối đa", "Chọn nội dung hỗ trợ, nhập số liệu để ước tính mức tối đa theo Nghị quyết.") + '<div class="luoi l2" style="align-items:start"><div class="the" style="display:grid;gap:16px"><div class="loc">' + pl + '</div><div class="vet">Căn cứ: <b>' + esc(c.ref) + "</b></div>" + ch + fl + '</div><div id="calc-kq" aria-live="polite">' + calcKq() + "</div></div></div>";
}

/* ---- Nguyên văn theo Điều ---- */
function vVanBan() {
  var d = VB.map(function (x) {
    var meta = DIEU.filter(function (y) { return y.d === x.d; })[0] || {};
    return (x.c ? '<h2 class="chuong">' + esc(x.c) + "</h2>" : "") + '<details class="the" id="d' + x.d + '"><summary><span class="chip v">Điều ' + x.d + "</span> " + esc(x.t) + '</summary><p class="vet" style="margin:0 0 10px">' + esc(meta.s || "") + "</p>" + vbHtml(x.p) + (meta.cs ? '<button class="nut khong-in" type="button" data-go="cs-' + meta.cs + '">Xem chi tiết chính sách</button> ' : "") + (meta.tq ? '<button class="nut khong-in" type="button" data-go="' + meta.tq + '">Xem quy trình, thời hạn</button> ' : "") + '<button class="nut khong-in" type="button" data-act="chep-td-d" data-d="' + x.d + '">Sao chép trích dẫn</button></details>';
  }).join("");
  return '<div class="trang">' + head("Nguyên văn Nghị quyết số 42/2026/NQ-HĐND", "Quy định một số chính sách hỗ trợ phát triển nông nghiệp trên địa bàn tỉnh giai đoạn 2026–2030, ngày 19/11/2026. Gồm 3 chương, 13 điều, 2 phụ lục. Nhấp vào từng Điều để xem toàn văn.") + '<div class="hang khong-in"><button class="vien" type="button" data-act="mo-het">Mở tất cả các Điều</button><button class="vien" type="button" data-act="dong-het">Thu gọn tất cả</button></div><details class="the"><summary><span class="chip">Căn cứ ban hành</span> ' + CANCU.length + " căn cứ</summary>" + CANCU.map(function (c) { return '<p style="margin:0 0 6px;line-height:1.6">' + esc(c) + "</p>"; }).join("") + "</details>" + d + '<div class="the"><h3>Phụ lục I, II</h3><p style="margin:6px 0 10px">Phụ lục I: danh mục 04 biểu mẫu. Phụ lục II: thành phần hồ sơ, tài liệu chứng minh theo 17 nội dung hỗ trợ.</p><button class="nut" type="button" data-go="ho-so">Xem biểu mẫu và thành phần hồ sơ</button> <button class="nut" type="button" data-go="dien-mau">Điền mẫu đơn và tải file Word</button></div><div class="canh">Nguyên văn Điều 1 đến Điều 13 lấy từ bản trình ký của Nghị quyết; đã đối chiếu với bản ký ban hành, các điểm khác biệt được ghi tại mục Lưu ý áp dụng (nhóm Rà soát văn bản).</div></div>';
}

/* ---- Điền mẫu đơn, xuất Word ---- */
var M1 = Object.assign({}, M1_RONG);
var M2 = { ten: "", cs: "", rows: [{ nd: "", dvt: "", kl: "", cp: "", mh: "", kp: "" }] };
var F1 = [["kg", "Kính gửi", 1], ["cc", "Căn cứ (nếu có)", 1], ["ten", "Tên tổ chức, cá nhân", 1], ["dc", "Địa chỉ", 1], ["dd", "Người đại diện (đối với tổ chức)", 0], ["cd", "Chức danh", 0], ["mst", "Mã số thuế, CCCD, căn cước", 0], ["dkkd", "Số đăng ký kinh doanh, đăng ký hoạt động (nếu có)", 0], ["dt", "Điện thoại", 0], ["em", "Email", 0], ["dia", "Địa điểm thực hiện dự án, phương án, hoạt động", 1], ["nd", "Nội dung đề nghị hỗ trợ", 1], ["qm", "Quy mô, khối lượng đề nghị hỗ trợ", 1], ["tong", "Tổng kinh phí thực hiện (đồng)", 0], ["hotro", "Số tiền đề nghị hỗ trợ (đồng)", 0], ["tu", "Thời gian thực hiện: từ ngày", 0], ["den", "đến ngày", 0]];
function khoiHtml(khoi) {
  return khoi.map(function (k) {
    if (k.k === "ngat") return '<hr style="margin:24px 0;border:0;border-top:1px dashed var(--vien-dam)">';
    if (k.k === "bang") {
      var al = k.al || ["center", "left", "left", "right", "right", "right", "right"], span = k.span || 6, sau = k.sau || 0;
      var td = function (t, a, b, cs) { return "<td" + (cs ? ' colspan="' + cs + '"' : "") + ' style="border:1px solid #000;padding:4px 6px;text-align:' + a + '">' + (b ? "<b>" + esc(t) + "</b>" : esc(t)) + "</td>"; };
      return '<div class="a4-cuon"><table style="border-collapse:collapse;width:100%;margin:0 0 10px;font-size:calc(13px*var(--fs))"><tr>' + k.dau.map(function (t) { return td(t, "center", true); }).join("") + "</tr>" + k.hang.map(function (r) { return "<tr>" + r.map(function (t, i) { return td(t, al[i]); }).join("") + "</tr>"; }).join("") + "<tr>" + td(k.chan[0], "center", true, span) + td(k.chan[1], "right", true) + (sau ? td("", "left") : "") + "</tr></table></div>";
    }
    return '<p style="margin:0 0 8px;text-align:' + (k.al || "left") + ";font-size:" + (k.to ? k.to + 1 : 14) + 'px;line-height:1.6">' + k.d.map(function (dong) { return dong.map(function (r) { var t = esc(r[0]); if (/b/.test(r[1])) t = "<b>" + t + "</b>"; if (/i/.test(r[1])) t = "<i>" + t + "</i>"; return t; }).join(""); }).join("<br>") + "</p>";
  }).join("");
}
function khoiHienTai() { return S.mauTab === "m4" ? mauKhoi04(M4) : (S.mauTab === "m3" ? mauKhoi03(M3) : mauKhoi(M1, M2).tatca); }
function mauXem() { return khoiHtml(khoiHienTai()); }
function m2Rows() {
  return M2.rows.map(function (r, i) {
    var f = function (k, lab, w) { return '<label class="tt" style="' + (w || "") + '">' + lab + '<input data-m2="' + i + ":" + k + '" value="' + esc(r[k]) + '"></label>'; };
    return '<div class="the" style="padding:14px;display:grid;gap:10px"><div class="hang" style="justify-content:space-between"><b>Dòng ' + (i + 1) + '</b>' + (M2.rows.length > 1 ? '<button class="vien" type="button" data-m2del="' + i + '">Xóa dòng</button>' : "") + "</div>" + f("nd", "Nội dung, hạng mục") + '<div class="luoi l3">' + f("dvt", "Đơn vị tính") + f("kl", "Khối lượng") + f("cp", "Chi phí thực tế (triệu đồng)") + f("mh", "Mức hỗ trợ theo Nghị quyết") + f("kp", "Kinh phí đề nghị (triệu đồng)") + "</div></div>";
  }).join("");
}
function vMau12(bar) {
  var sel = CS.map(function (p) { return '<button class="vien" type="button" data-mcs="' + p.id + '" aria-pressed="false">' + esc(p.ma) + "</button>"; }).join("");
  var fl = F1.map(function (f) { return '<label class="tt" style="' + (f[2] ? "grid-column:1/-1" : "") + '">' + esc(f[1]) + '<input data-m1="' + f[0] + '" value="' + esc(M1[f[0]]) + '"' + (f[0] === "tu" || f[0] === "den" ? ' type="date"' : (f[0] === "tong" || f[0] === "hotro" ? ' type="number" inputmode="decimal" min="0"' : "")) + "></label>"; }).join("");
  return '<div class="trang">' + head("Điền mẫu đơn đề nghị hỗ trợ", "Điền thông tin để lập Mẫu số 01 (Đơn đề nghị hỗ trợ) và Mẫu số 02 (Bảng kê). Bản xem trước cập nhật ngay; tải về dạng Word (.docx) để in, ký. Thông tin chỉ nằm trong trình duyệt của bạn, không gửi đi đâu.") + bar +
    '<div class="the khong-in"><div class="vet" style="margin-bottom:8px"><b>Chọn chính sách để điền sẵn nội dung đề nghị, căn cứ và danh mục hồ sơ</b></div><div class="loc">' + sel + '</div></div><div class="luoi l2" style="align-items:start"><div style="display:grid;gap:14px" class="khong-in"><div class="the"><h2 style="margin-bottom:10px">Mẫu số 01</h2><div class="luoi l2">' + fl + '<label class="tt" style="grid-column:1/-1">Hồ sơ kèm theo (mỗi dòng một tài liệu)<textarea class="o" data-m1="hs" rows="6" style="padding:10px">' + esc(M1.hs) + '</textarea></label><label class="tt" style="grid-column:1/-1">Văn bản đã có trong cơ sở dữ liệu (kê khai số, ngày, cơ quan ban hành)<input data-m1="csdl" value="' + esc(M1.csdl) + '"></label></div></div><div class="the"><h2 style="margin-bottom:10px">Mẫu số 02</h2><div class="luoi l2"><label class="tt">Tên tổ chức, cá nhân (để trống nếu giống Mẫu 01)<input data-m2h="ten" value="' + esc(M2.ten) + '"></label><label class="tt">Chính sách đề nghị hỗ trợ<input data-m2h="cs" value="' + esc(M2.cs) + '"></label></div><div id="m2rows" style="display:grid;gap:10px;margin-top:12px">' + m2Rows() + '</div><div class="hang" style="margin-top:12px"><button class="vien" type="button" data-act="m2-them">Thêm dòng</button></div></div></div><div style="position:sticky;top:76px"><div class="hang khong-in" style="margin-bottom:10px"><button class="nut chinh" type="button" data-act="tai-doc">Tải file Word (.docx)</button><button class="nut" type="button" data-act="in">In</button><button class="nut" type="button" data-act="m-xoa">Xóa dữ liệu đã nhập</button><span id="tb" class="vet"></span></div><div class="the" style="background:#fff;max-height:78vh;overflow:auto;color:#000;font-family:\'Times New Roman\',Times,serif" id="mau-pv">' + mauXem() + "</div></div></div></div>";
}
var M4 = Object.assign({}, M4_RONG), M3 = Object.assign({}, M3_RONG);
var TABS_MAU = [["m12", "Mẫu 01, 02: đơn đề nghị, bảng kê"], ["m4", "Mẫu 04: danh sách hộ (hồ sơ chung)"], ["m3", "Mẫu 03: quyết định phê duyệt"]];
function vDienMau() {
  var bar = '<div class="loc khong-in" role="group" aria-label="Chọn biểu mẫu">' + TABS_MAU.map(function (t) { return pill("mtab", t[0], t[1], S.mauTab === t[0]); }).join("") + "</div>";
  return S.mauTab === "m4" ? vMau4(bar) : (S.mauTab === "m3" ? vMau3(bar) : vMau12(bar));
}
function khungMau(bar, tieu, mota, form) {
  return '<div class="trang">' + head(tieu, mota) + bar + '<div class="luoi l2" style="align-items:start"><div style="display:grid;gap:14px" class="khong-in">' + form + '</div><div style="position:sticky;top:76px"><div class="hang khong-in" style="margin-bottom:10px"><button class="nut chinh" type="button" data-act="tai-doc">Tải file Word (.docx)</button><button class="nut" type="button" data-act="in">In</button><button class="nut" type="button" data-act="m-xoa">Xóa dữ liệu đã nhập</button><span id="tb" class="vet"></span></div><div class="the" style="background:#fff;max-height:78vh;overflow:auto;color:#000;font-family:\'Times New Roman\',Times,serif" id="mau-pv">' + mauXem() + "</div></div></div></div>";
}
function vMau4(bar) {
  var f = function (k, lab, full) { return '<label class="tt" style="' + (full ? "grid-column:1/-1" : "") + '">' + lab + '<input data-m4="' + k + '" value="' + esc(M4[k]) + '" autocomplete="off"></label>'; };
  var ho = parseHo(M4.raw), form = '<div class="the"><div class="vet" style="margin-bottom:8px"><b>Điền sẵn nội dung đề nghị</b></div><div class="loc"><button class="vien" type="button" data-m4nd="Điều 5: Hỗ trợ tái canh cà phê chè (Arabica) và cây che bóng trồng xen">Điều 5</button><button class="vien" type="button" data-m4nd="Khoản 4 Điều 7: Hỗ trợ chế phẩm sinh học, men vi sinh">Khoản 4 Điều 7</button></div></div>' +
    '<div class="the"><h2 style="margin-bottom:10px">Thông tin đầu mối</h2><div class="luoi l2">' + f("kg", "Kính gửi", 1) + f("dm", "Đầu mối (hợp tác xã, tổ hợp tác, trưởng thôn, bản…)", 1) + f("dc", "Địa chỉ") + f("dt", "Điện thoại") + f("nd", "Nội dung đề nghị hỗ trợ", 1) + '</div></div><div class="the"><h2 style="margin-bottom:6px">Danh sách hộ</h2><p class="vet" style="margin:0 0 8px">Dán từ Excel hoặc gõ mỗi hộ một dòng, năm cột: <b>Họ tên, Số định danh, Địa chỉ (thôn, bản), Nội dung quy mô khối lượng, Kinh phí (đồng)</b>. Cột cách nhau bằng phím Tab (khi dán từ Excel) hoặc dấu chấm phẩy.</p><label class="sr" for="m4-raw">Danh sách hộ</label><textarea class="o" id="m4-raw" data-m4="raw" rows="10" style="padding:10px;font-size:calc(14px*var(--fs))" placeholder="Lò Văn A;012345678901;Bản Mai;Tái canh 1,5 ha;12000000">' + esc(M4.raw) + '</textarea><div class="vet" id="m4-tong" style="margin-top:8px">' + tomTatHo(ho) + "</div></div>";
  return khungMau(bar, "Điền Mẫu số 04: danh sách hộ gia đình, cá nhân", "Dùng khi hợp tác xã, tổ hợp tác hoặc trưởng thôn, bản, tiểu khu, tổ dân phố được hộ ủy quyền lập một bộ hồ sơ chung cho Điều 5 và khoản 4 Điều 7 (thay Mẫu số 01, 02 của từng hộ).", form);
}
function tomTatHo(ho) { var t = tongHo(ho), thieu = ho.filter(function (r) { return !r.ten || !soDong(r.kp); }).length; return "Đã nhận <b>" + ho.length + "</b> hộ; tổng kinh phí đề nghị <b>" + fmt(t) + " đồng</b>" + (t ? " (" + esc(bangChu(t)) + ")" : "") + "." + (thieu ? ' <span style="color:var(--vang)">' + thieu + " dòng thiếu họ tên hoặc kinh phí.</span>" : ""); }
function vMau3(bar) {
  var f = function (k, lab, full, ty) { return '<label class="tt" style="' + (full ? "grid-column:1/-1" : "") + '">' + lab + '<input data-m3="' + k + '"' + (ty ? ' type="' + ty + '"' : "") + ' value="' + esc(M3[k]) + '" autocomplete="off"></label>'; };
  var sel = CS.map(function (p) { return '<button class="vien" type="button" data-m3cs="' + p.id + '">' + esc(p.ma) + "</button>"; }).join("");
  var cap = '<div class="loc">' + pill("m3cap", "tinh", "UBND tỉnh", M3.cap === "tinh") + pill("m3cap", "xa", "UBND cấp xã", M3.cap === "xa") + "</div>";
  var form = '<div class="the"><div class="vet" style="margin-bottom:8px"><b>Chọn chính sách để điền sẵn nội dung và cấp ban hành</b></div><div class="loc">' + sel + '</div></div><div class="the"><h2 style="margin-bottom:10px">Cơ quan ban hành</h2>' + cap + '<div class="luoi l2" style="margin-top:12px">' + (M3.cap === "xa" ? f("donVi", "Tên xã, phường") : "") + f("so", "Số quyết định") + f("tenCS", "Tên chính sách", 1) + '</div></div><div class="the"><h2 style="margin-bottom:10px">Căn cứ</h2><div class="luoi l2">' + f("dtSo", "Quyết định giao dự toán số") + f("dtNgay", "Ngày", 0, "date") + f("dtCq", "Của (cơ quan)") + f("dtNam", "Dự toán năm") + f("bbNgay", "Biên bản kiểm tra, nghiệm thu ngày", 0, "date") + f("tdDv", "Cơ quan thẩm định") + f("tdSo", "Báo cáo thẩm định số") + f("tdNgay", "Ngày", 0, "date") + '</div></div><div class="the"><h2 style="margin-bottom:10px">Điều 1. Nội dung hỗ trợ</h2><div class="luoi l2">' + f("doiTuong", "Tổ chức/cá nhân được hỗ trợ", 1) + f("nd", "Nội dung hỗ trợ", 1) + f("kl", "Khối lượng, diện tích, quy mô", 1) + f("tien", "Số tiền hỗ trợ (đồng)") + f("nguon", "Nguồn kinh phí") + f("chiTra", "Cơ quan, đơn vị chi trả") + f("hinhThuc", "Hình thức chi trả") + f("soLan", "Số lần, số tiền và năm nghiệm thu từng lần", 1) + f("sau2030", "Phần nghiệm thu sau 31/12/2030 (đồng, nếu có)") + f("hoDS", "Danh sách hộ và số tiền (Mẫu 04)", 1) + f("namDT", "Thời hạn duy trì (năm)") + "</div></div>";
  return khungMau(bar, "Điền Mẫu số 03: quyết định phê duyệt hỗ trợ", "Dành cho cơ quan thẩm định, soạn quyết định phê duyệt hỗ trợ kinh phí (UBND tỉnh hoặc UBND cấp xã ký). Số tiền được đọc bằng chữ tự động.", form);
}
function mauPrefill(id) {
  var p = byId(id); if (!p) return;
  M1.nd = p.ten; M1.cc = p.ma + " Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La"; M2.cs = p.ten;
  var cd2 = capDuyet(p); M1.kg = cd2 === "tinh" ? "Ủy ban nhân dân tỉnh Sơn La (qua Sở Nông nghiệp và Môi trường)" : (cd2 === "xa" ? "Ủy ban nhân dân xã/phường ……… (qua cơ quan chuyên môn)" : "Ủy ban nhân dân tỉnh Sơn La (từ 02 xã, phường trở lên) hoặc UBND xã/phường ……… (một xã, phường)");
  M1.hs = dsHoSo(p).join("\n");
}
function taiDoc() {
  var u8 = taoDocx(khoiHienTai()), blob = new Blob([u8], { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" }), a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = { m4: "Mau-04-danh-sach-ho-NQ42-2026.docx", m3: "Mau-03-quyet-dinh-phe-duyet-NQ42-2026.docx" }[S.mauTab] || "Mau-don-de-nghi-ho-tro-NQ42-2026.docx"; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
}

/* ---- Lưu ý ---- */
var LN = { all: "Tất cả", "quan-trong": "Nguyên tắc, ràng buộc", "thoi-han": "Mốc thời gian, chuyển tiếp", "thu-tuc": "Thủ tục, thẩm quyền", "ra-soat": "Rà soát văn bản" };
function vLuuY() {
  var l = LUUY.filter(function (x) { return S.luuy === "all" || x.n === S.luuy; });
  return '<div class="trang">' + head("Lưu ý khi áp dụng Nghị quyết", "Những điểm dễ sai sót khi lập, thẩm định hồ sơ, mỗi điểm kèm căn cứ Điều, khoản.") + '<div class="loc">' + Object.keys(LN).map(function (k) { return pill("ln", k, LN[k], S.luuy === k); }).join("") + "</div><h2 class=\"sr\">Danh sách lưu ý</h2>" + l.map(function (x) { return '<div class="the"><div class="hang" style="margin-bottom:6px"><span class="chip ' + (x.n === "quan-trong" ? "v" : x.n === "thoi-han" ? "b" : x.n === "ra-soat" ? "x" : "t") + '">' + esc(LN[x.n]) + '</span><span class="chip x">' + esc(x.c) + "</span></div><h3>" + esc(x.t) + '</h3><p style="margin:6px 0 0">' + esc(x.d) + "</p></div>"; }).join("") + "</div>";
}
function vGioiThieu() {
  return '<div class="trang">' + head("Giới thiệu và phạm vi", "") + '<div class="the"><h2>Văn bản nguồn</h2><p>Nghị quyết số <b>42/2026/NQ-HĐND</b> ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La quy định một số chính sách hỗ trợ phát triển nông nghiệp trên địa bàn tỉnh giai đoạn 2026–2030. Có hiệu lực từ 01/12/2026 đến hết 31/12/2030 và thay thế Nghị quyết số 128/2020/NQ-HĐND ngày 28/02/2020 (khoản 1 Điều 13).</p></div><div class="the"><h2>Phạm vi của công cụ</h2><ul><li>Là công cụ <b>tra cứu quy định</b>: chính sách, mức hỗ trợ, điều kiện, hồ sơ, thẩm quyền, thời hạn, ước tính mức hỗ trợ tối đa.</li><li><b>Không</b> tiếp nhận hồ sơ, không theo dõi hồ sơ đang giải quyết, không kết nối Cổng Dịch vụ công quốc gia hay hệ thống của cơ quan nhà nước.</li><li>Nguyên văn Điều 1 đến Điều 13 lấy từ bản trình ký của Nghị quyết, đã đối chiếu với bản ký ban hành (PDF); các phần tóm lược kèm căn cứ Điều, khoản. Khi áp dụng chính thức, đối chiếu bản đã ký.</li><li>Mục Thủ tục hành chính lấy nguyên văn Phụ lục I (09 thủ tục) và quy trình nội bộ ở Phụ lục II Quyết định số 3044/QĐ-UBND ngày 06/12/2026; khi Quyết định hoặc Phụ lục II khác Nghị quyết thì áp dụng theo Nghị quyết (xem mục Lưu ý áp dụng, nhóm Rà soát văn bản). Phụ lục II nhận được chưa ghi số, ngày Quyết định.</li><li>Màn hình “Điền mẫu đơn” lập sẵn Mẫu số 01, 02 và xuất file Word; dữ liệu nhập chỉ nằm trong trình duyệt.</li><li>Số liệu tính toán chỉ mang tính tham khảo; mức hỗ trợ chính thức theo quyết định phê duyệt của cơ quan có thẩm quyền.</li></ul></div><div class="the"><h2>Cách tìm nhanh</h2><ul><li>Gõ có dấu hoặc không dấu: <i>ca phe</i>, <i>tau bay</i>, <i>dien mat troi</i>, <i>lai suat</i>.</li><li>Gõ cách gọi thông dụng: <i>flycam</i>, <i>drone</i>, <i>htx</i>, <i>carbon</i>.</li><li>Gõ số hiệu: <i>dieu 7</i>, <i>khoan 6 dieu 7</i>, <i>mau 04</i>.</li></ul></div><div class="the"><h2>Nguồn dữ liệu và phiên bản</h2><p>Căn cứ: ' + esc(PHIEN_BAN.vanBan) + '. Phiên bản ứng dụng <b>' + esc(PHIEN_BAN.so) + '</b>, dữ liệu cập nhật ngày <b>' + esc(PHIEN_BAN.ngay) + '</b>.</p><h2 style="margin-top:14px">Lịch sử cập nhật</h2>' + LICH_SU.map(function (x) { return '<p style="margin:8px 0 0"><b>' + esc(x.so) + "</b> · " + esc(x.ngay) + "<br>" + x.nd.map(esc).join("<br>") + "</p>"; }).join("") + '</div></div>';
}
/* ---- Thủ tục hành chính (Quyết định số 3044/QĐ-UBND) ---- */
var T = { need: "", nhieuXa: false, laDN: false };
function nhanMoc(x) { return esc(x).replace(/(\d+ ngày làm việc)/g, "<b>$1</b>"); }
function csCuaTT(t) { return Object.keys(TTHC_CS).filter(function (k) { return TTHC_CS[k].indexOf(t.id) >= 0; }).map(byId); }
function ttThe(t) {
  return '<button class="dong-cs" type="button" data-go="tt-' + t.id + '"><div class="ma">' + esc(tenCap(t) + " số " + t.stt) + "</div><div><h3>" + esc(t.ten) + "</h3><p>Nơi nộp: " + esc(noiNop(t)) + '.</p><div class="hang" style="margin-top:8px">' + csCuaTT(t).map(function (p) { return '<span class="chip x">' + esc(p.ma) + "</span>"; }).join("") + '</div></div><span class="chip ' + (soNgayTT(t) <= 10 ? "v" : "") + '">' + soNgayTT(t) + " ngày làm việc</span></button>";
}
function vThuTuc() {
  var needs = NHU_CAU.map(function (n) { return pill("ttn", n.id, n.t, T.need === n.id); }).join("");
  var kq = '<div class="trong">Chọn nội dung bạn muốn được hỗ trợ để biết nộp hồ sơ theo thủ tục nào, ở đâu.</div>';
  if (T.need) { var r = chonThuTuc(T.need, T.nhieuXa, T.laDN); kq = r.tt.map(ttThe).join("") + r.canh.map(function (c) { return '<div class="canh" style="margin:8px 0">' + esc(c) + "</div>"; }).join(""); }
  var tinh = TTHC.filter(function (t) { return t.cap === "tinh"; }), xa = TTHC.filter(function (t) { return t.cap === "xa"; });
  return '<div class="trang">' + head("Thủ tục hành chính", "Quyết định số <b>3044/QĐ-UBND</b> ngày 06/12/2026 của Chủ tịch UBND tỉnh Sơn La công bố <b>09 thủ tục hành chính</b> (04 cấp tỉnh, 05 cấp xã) về chính sách hỗ trợ phát triển nông nghiệp. Mỗi thủ tục nêu đủ 11 mục: trình tự, cách thức, hồ sơ, thời hạn, đối tượng, cơ quan, kết quả, phí, mẫu đơn, điều kiện, căn cứ pháp lý.") +
    '<section class="the" style="display:grid;gap:14px"><h2>Tôi nộp hồ sơ ở đâu?</h2><div><div class="vet" style="margin-bottom:6px"><b>Nội dung bạn muốn được hỗ trợ</b></div><div class="loc">' + needs + '</div></div><div><div class="vet" style="margin-bottom:6px"><b>Hoạt động thực hiện trên địa bàn</b></div><div class="loc">' + pill("ttx", "0", "Một xã, phường", !T.nhieuXa) + pill("ttx", "1", "Từ hai xã, phường trở lên", T.nhieuXa) + '</div></div>' + (T.need === "vay" ? '<div><div class="vet" style="margin-bottom:6px"><b>Người vay vốn</b></div><div class="loc">' + pill("ttd", "1", "Doanh nghiệp, hợp tác xã, liên hiệp hợp tác xã", T.laDN) + pill("ttd", "0", "Cá nhân", !T.laDN) + "</div></div>" : "") + '<div id="tt-kq" style="padding:0 4px">' + kq + "</div></section>" +
    '<section class="the" style="padding:6px 18px"><h2 style="padding:12px 0 4px">Thủ tục cấp tỉnh (' + tinh.length + ")</h2>" + tinh.map(ttThe).join("") + '</section><section class="the" style="padding:6px 18px"><h2 style="padding:12px 0 4px">Thủ tục cấp xã (' + xa.length + ")</h2>" + xa.map(ttThe).join("") + "</section>" +
    '<div class="canh">Nội dung các thủ tục lấy nguyên văn từ Phụ lục I Quyết định số 3044/QĐ-UBND. Quy trình nội bộ lấy từ Phụ lục II. Khi Quyết định hoặc Phụ lục II khác Nghị quyết thì phần mềm áp dụng theo Nghị quyết (xem Lưu ý áp dụng, nhóm Rà soát văn bản). Khi nộp hồ sơ, đối chiếu bản đã ký và hướng dẫn của cơ quan tiếp nhận.</div></div>';
}
function qtDs(t) {
  var q = quyTrinhCuaTT(t.id), l = lichQuyTrinh(q, S.thNgay); if (!q) return "";
  var dsx = q.buoc.map(function (b, k) {
    var nh = [], co = /^Nếu/.test(b.ai); if (co) nh.push({ dk: b.ai, sp: b.sp }); b.nhanh.forEach(function (x) { nh.push({ dk: x.ai, sp: x.sp }); });
    var han = l ? TT.thoiHan.hienThi(l.buoc[k].han) : "";
    return '<div class="qt"><div class="qt-tt">' + esc(b.tt) + '</div><div class="qt-nd"><b>' + esc(b.cv) + "</b>" + (!co && b.ai ? '<div class="vet">Trách nhiệm: ' + esc(b.ai) + "</div>" : "") + (!co && b.sp ? '<div class="vet">Sản phẩm: ' + esc(b.sp) + "</div>" : "") +
      (nh.length ? '<ul class="qt-nh">' + nh.map(function (x) { return "<li>" + esc(x.dk) + (x.sp ? '. <span class="vet">Sản phẩm: ' + esc(x.sp) + "</span>" : "") + "</li>"; }).join("") + "</ul>" : "") + (b.hc ? '<div class="vet" style="color:var(--vang)">' + esc(b.hc) + "</div>" : "") + '</div><div class="qt-tg"><span class="chip ' + (b.ngay >= 3 ? "v" : "") + '">' + esc(ngayQTText(b.ngay)) + "</span>" + (han ? '<span class="vet">Hạn dự kiến: ' + esc(han) + "</span>" : "") + "</div></div>";
  }).join("");
  return dsx + '<div class="kq" style="margin-top:12px"><div class="vet">Tổng thời gian giải quyết theo quy trình nội bộ: ' + esc(ngayQTText(tongNgayQT(q)).replace(" ngày", " ngày làm việc")) + "</div>" + (l && l.cuoi ? '<div class="lon" style="font-size:calc(24px*var(--fs))">' + esc(TT.thoiHan.hienThi(l.cuoi)) + '</div><div class="vet">Ngày dự kiến có kết quả nếu nhận đủ hồ sơ hợp lệ vào ' + esc(TT.thoiHan.hienThi(l.d0)) + "</div>" : "") + "</div>";
}
function qtMuc(t) {
  var q = quyTrinhCuaTT(t.id); if (!q) return "";
  return '<section class="the" id="quy-trinh-noi-bo"><h2>Quy trình nội bộ giải quyết (Phụ lục II)</h2><p class="vet" style="margin:4px 0 10px">Các bước xử lý bên trong cơ quan, đơn vị chịu trách nhiệm, sản phẩm và thời gian từng bước. Nhập ngày nhận đủ hồ sơ hợp lệ để xem hạn dự kiến (đã loại thứ Bảy, Chủ nhật, ngày lễ, Tết; ngày nhận hồ sơ không tính, cộng dồn thời gian các bước và làm tròn lên ngày làm việc như cách tính thời hạn giải quyết).</p><label class="tt khong-in" style="max-width:260px;margin-bottom:12px">Ngày nhận đủ hồ sơ hợp lệ<input type="date" id="qt-ngay" data-tt="' + t.id + '" value="' + esc(S.thNgay) + '"></label><div id="qt-ds">' + qtDs(t) + "</div></section>";
}
function doanTT(ps) { return ps.map(function (x) { var tieu = /^[a-zđ]\)\s/.test(x) && x.length < 150; return '<p style="margin:' + (tieu ? "10px 0 2px;font-weight:600" : "0 0 6px") + '">' + nhanMoc(x) + "</p>"; }).join(""); }
function vChiTietTT(id) {
  var t = tthcById(id); if (!t) return vKhong();
  var cs = csCuaTT(t), i = TTHC.indexOf(t), pr = TTHC[i - 1], nx = TTHC[i + 1];
  var chk = function (key, txt) { return '<label class="ck"><input type="checkbox" data-ck="' + key + '"' + (S.checks[key] ? " checked" : "") + "><div>" + esc(txt) + "</div></label>"; };
  var kf = function (n, g) { return '<div class="kf"><b>' + n + "</b><span>" + g + "</span></div>"; };
  var buoc = t.buoc.map(function (b, k) { var dai = b.t.length > 70, tieu = dai ? b.b : b.b + ". " + b.t.replace(/\.$/, ""), ps = (dai ? [b.t] : []).concat(b.nd); return '<div class="buoc"><i>' + (k + 1) + "</i><div><h3>" + esc(tieu) + "</h3>" + ps.map(function (x) { return '<p style="margin:6px 0 0;color:var(--chu-phu)">' + nhanMoc(x) + "</p>"; }).join("") + "</div></div>"; }).join("");
  var hsCs = cs.map(function (p) { return '<div style="margin-top:10px"><div class="vet"><b>' + esc(p.ma + ". " + p.ten) + "</b></div>" + dsHoSo(p).map(function (x, k) { return chk(p.id + ":" + k, x); }).join("") + "</div>"; }).join("");
  return '<div class="trang"><div class="vet khong-in"><a href="#thu-tuc">Thủ tục hành chính</a> / <span>' + esc(tenCap(t) + " số " + t.stt) + '</span></div><div class="tieu-de"><div class="hang" style="margin-bottom:8px"><span class="chip v">' + esc(tenCap(t) + " số " + t.stt) + '</span><span class="chip">' + soNgayTT(t) + ' ngày làm việc</span><span class="chip x">Phí: ' + esc(t.phi.replace(/\.$/, "").toLowerCase()) + "</span></div><h1>" + esc(t.ten) + "</h1><p>Công bố tại Quyết định số 3044/QĐ-UBND ngày 06/12/2026 của Chủ tịch UBND tỉnh Sơn La.</p></div>" +
    '<div class="hang khong-in"><button class="nut chinh" type="button" data-act="in">In hoặc lưu PDF</button><button class="nut" type="button" data-act="chep-hs-tt" data-id="' + t.id + '">Sao chép danh mục hồ sơ</button><button class="nut" type="button" data-ttq="' + t.id + '">Tính ngày hẹn giải quyết</button><button class="nut" type="button" data-go="gop-y">Hỏi đáp</button></div>' +
    '<section class="the"><h2 style="margin-bottom:10px">Tóm tắt nhanh</h2><div class="kfs">' + kf("Nơi nộp hồ sơ", esc(noiNop(t))) + kf("Cách thức nộp", esc(cachThucText(t))) + kf("Số lượng hồ sơ", esc(t.soLuong.replace(/\.$/, ""))) + kf("Thời hạn giải quyết", nhanMoc(t.thoiHan)) + kf("Kết quả", esc(t.ketQua.replace(/\.$/, ""))) + kf("Cơ quan giải quyết", t.coQuan.map(esc).join("<br>")) + "</div></section>" +
    (TTHC_GHI_CHU[t.id] ? '<div class="canh"><b>Lưu ý khi áp dụng.</b> ' + esc(TTHC_GHI_CHU[t.id]) + "</div>" : "") +
    '<section class="the" style="display:grid;gap:14px"><h2>Trình tự thực hiện</h2>' + buoc + "</section>" + qtMuc(t) +
    '<section class="the"><h2>Hồ sơ cần chuẩn bị</h2><div class="vet" style="margin:4px 0 6px"><b>Thành phần hồ sơ theo Quyết định</b> (tích khi đã chuẩn bị; lưu trên trình duyệt này)</div>' + t.thanhPhan.map(function (x, k) { return chk("tt:" + t.id + ":" + k, x); }).join("") + '<div class="vet" style="margin-top:12px">Số lượng: ' + esc(t.soLuong.replace(/\.$/, "")) + ".</div>" +
    '<details style="margin-top:14px"' + (t.id === "x4" ? " open" : "") + '><summary style="cursor:pointer;font-weight:600;min-height:44px;display:flex;align-items:center">Giấy tờ chứng minh theo từng nội dung hỗ trợ (Phụ lục II Nghị quyết)</summary>' + hsCs + "</details></section>" +
    '<section class="the"><h2>Mẫu đơn, mẫu tờ khai</h2><ul style="margin:6px 0 0;padding-left:18px">' + t.mau.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul><p style="margin:10px 0 0"><button class="nut khong-in" type="button" data-go="dien-mau">Điền mẫu và tải file Word</button></p><p class="vet" style="margin:8px 0 0">Kết quả giải quyết: ' + esc(t.ketQua.replace(/\.$/, "")) + ".</p></section>" +
    '<section class="the"><h2>Đối tượng thực hiện</h2>' + doanTT(t.doiTuong) + '</section><section class="the"><h2>Yêu cầu, điều kiện</h2>' + doanTT(t.dieuKien) + "</section>" +
    '<section class="the"><h2>Chính sách thuộc thủ tục này</h2><div class="loc">' + cs.map(function (p) { return '<button class="vien" type="button" data-go="cs-' + p.id + '">' + esc(p.ma) + "</button>"; }).join("") + '</div><h2 style="margin-top:16px">Căn cứ pháp lý</h2><p style="margin:6px 0 0">' + esc(t.canCu) + '</p></section><div class="canh">Nội dung lấy nguyên văn từ Quyết định số 3044/QĐ-UBND; đối chiếu bản đã ký khi nộp hồ sơ.</div><div class="hang khong-in" style="justify-content:space-between">' + (pr ? '<button class="nut" type="button" data-go="tt-' + pr.id + '">← ' + esc(tenCap(pr) + " số " + pr.stt) + "</button>" : "<span></span>") + (nx ? '<button class="nut" type="button" data-go="tt-' + nx.id + '">' + esc(tenCap(nx) + " số " + nx.stt) + " →</button>" : "") + "</div></div>";
}

/* ---- Phiếu tóm tắt (in, lưu PDF) ---- */
var GOC_TRANG = /^https?:$/.test(location.protocol) ? location.origin + location.pathname : "https://chinhsachnongnghiep.vercel.app/";
function qrSvg(url) { try { var q = qrcode(0, "M"); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 3, margin: 0, scalable: true }); } catch (e) { return ""; } }
function vPhieuTomTat(id) {
  var p = byId(id); if (!p) return vKhong();
  var ul2 = function (a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; };
  var tg = p.ngan ? "Không quá 10 ngày làm việc (thẩm định 07 ngày, phê duyệt 02 ngày)." : "Không quá 19 ngày làm việc (thẩm định 15 ngày, phê duyệt 03 ngày).";
  var url = GOC_TRANG + "#cs-" + p.id;
  return '<div class="trang"><div class="vet khong-in"><a href="#cs-' + p.id + '">' + esc(p.ma) + '</a> / <span>Phiếu tóm tắt</span></div><div class="hang khong-in"><button class="nut chinh" type="button" data-act="in">In hoặc lưu PDF</button><button class="nut" type="button" data-act="chep-tt" data-id="' + p.id + '">Sao chép nội dung</button><button class="nut" type="button" data-go="cs-' + p.id + '">Xem chi tiết</button></div>' +
    '<article class="a4"><header class="a4-dau"><div><div class="a4-nhan">Nghị quyết số 42/2026/NQ-HĐND · HĐND tỉnh Sơn La</div><h1>' + esc(p.ma) + ". " + esc(p.ten) + '</h1></div></header>' +
    '<div class="a4-noi"><section class="a4-chinh"><b>Mức hỗ trợ tóm tắt</b><p>' + esc(p.tt) + "</p></section>" +
    "<section><h2>Mức hỗ trợ</h2>" + ul2(p.muc) + "</section><section><h2>Đối tượng</h2><p>" + esc(p.dt) + "</p></section><section><h2>Điều kiện</h2>" + ul2(p.dk) + "</section>" +
    "<section><h2>Hồ sơ</h2><p>Mẫu số 01, Mẫu số 02" + (p.chung ? " (hoặc Mẫu số 04 nếu lập hồ sơ chung qua đầu mối)" : "") + ". Tài liệu chứng minh:</p>" + ul2(dsHoSo(p)) + "</section>" +
    "<section><h2>Thẩm quyền và thời hạn</h2><p>" + esc(p.tq) + "</p><p><b>Thời hạn giải quyết:</b> " + esc(tg) + "</p></section><section><h2>Thủ tục và nơi nộp</h2>" + tthcCuaCS(p).map(function (t) { return "<p><b>" + esc(tenTT(t)) + "</b><br>Nơi nộp: " + esc(noiNop(t)) + ". Cách thức: " + esc(cachThucText(t)) + ". Số lượng: " + esc(t.soLuong.replace(/\.$/, "")) + ". Phí, lệ phí: " + esc(t.phi.replace(/\.$/, "")) + ". Kết quả: " + esc(t.ketQua.replace(/\.$/, "")) + ".</p>"; }).join("") + "</section>" +
    (p.duy ? "<section><h2>Duy trì tài sản</h2><p>" + esc(p.duy) + "</p></section>" : "") +
    "<section><h2>Lưu ý chung</h2>" + ul2(QUY_TAC_CHUNG) + '</section></div><footer class="a4-chan"><div class="a4-qr">' + qrSvg(url) + '</div><div><b>Câu hỏi, kiến nghị, phản ánh:</b> ' + HOP_THU + " (Sở Nông nghiệp và Môi trường tỉnh Sơn La)<br>Quét mã để xem chi tiết: " + esc(url.replace(/^https?:\/\//, "")) + "<br><span>Tóm tắt mang tính tham khảo, đối chiếu bản Nghị quyết đã ký. Dữ liệu cập nhật " + esc(PHIEN_BAN.ngay) + ", phiên bản " + esc(PHIEN_BAN.so) + ".</span></div></footer></article></div>";
}
function vBangTomTat() {
  var rows = CS.map(function (p) { return "<tr><td><b>" + esc(p.ma) + "</b></td><td>" + esc(p.ten) + "</td><td>" + esc(p.tt) + "</td><td>" + p.who.map(function (w) { return esc(WHO[w]); }).join(", ") + "</td><td>" + ({ tinh: "UBND tỉnh", xa: "UBND cấp xã", "ca-hai": "UBND tỉnh hoặc cấp xã" }[capDuyet(p)]) + "</td><td>" + (p.ngan ? "10" : "19") + "</td></tr>"; }).join("");
  return '<div class="trang"><div class="vet khong-in"><a href="#chinh-sach">Chính sách hỗ trợ</a> / <span>Bảng tóm tắt</span></div><div class="hang khong-in"><button class="nut chinh" type="button" data-act="in">In hoặc lưu PDF</button></div><article class="a4"><header class="a4-dau"><div><div class="a4-nhan">Nghị quyết số 42/2026/NQ-HĐND · HĐND tỉnh Sơn La · Hiệu lực 01/12/2026 đến 31/12/2030</div><h1>Bảng tóm tắt các chính sách hỗ trợ phát triển nông nghiệp Sơn La 2026–2030</h1></div></header><div class="a4-noi"><div class="a4-cuon"><table class="a4-bang"><thead><tr><th>Căn cứ</th><th>Nội dung</th><th>Mức hỗ trợ</th><th>Đối tượng</th><th>Thẩm quyền</th><th>Hạn (ngày làm việc)</th></tr></thead><tbody>' + rows + "</tbody></table></div><section><h2>Lưu ý chung</h2><ul>" + QUY_TAC_CHUNG.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + '</ul></section></div><footer class="a4-chan"><div class="a4-qr">' + qrSvg(GOC_TRANG) + "</div><div><b>Tra cứu đầy đủ:</b> " + esc(GOC_TRANG.replace(/^https?:\/\//, "")) + "<br><b>Câu hỏi, kiến nghị, phản ánh:</b> " + HOP_THU + '<br><span>Tóm tắt mang tính tham khảo, đối chiếu bản Nghị quyết đã ký. Dữ liệu cập nhật ' + esc(PHIEN_BAN.ngay) + ", phiên bản " + esc(PHIEN_BAN.so) + ".</span></div></footer></article></div>";
}

/* ---- Trợ lý kiểm tra điều kiện ---- */
var W = { actor: "", needs: [], tick: {} };
function ketLuanHtml(p) {
  var k = ketLuanDK(p, W.tick);
  return k.du ? '<span class="chip">Đã đáp ứng ' + k.dat + "/" + k.tong + " điều kiện: có thể lập hồ sơ</span>" : '<span class="chip v">Đã đáp ứng ' + k.dat + "/" + k.tong + " điều kiện, còn thiếu " + (k.tong - k.dat) + "</span>";
}
function vKiemTra() {
  var actors = Object.keys(WHO).map(function (k) { return '<button class="vien" type="button" data-wa="' + k + '" aria-pressed="' + (W.actor === k) + '">' + esc(WHO[k]) + "</button>"; }).join("");
  var needs = NHU_CAU.map(function (n) { return '<button class="vien" type="button" data-wn="' + n.id + '" aria-pressed="' + (W.needs.indexOf(n.id) >= 0) + '">' + esc(n.t) + "</button>"; }).join("");
  var kq = "";
  if (W.actor && W.needs.length) {
    var r = sangLoc(W.actor, W.needs);
    kq = '<h2>Kết quả sơ bộ</h2>' + (r.khong.length ? '<div class="canh"><b>Không thuộc đối tượng được hỗ trợ</b> (với nhóm “' + esc(WHO[W.actor]) + '”):<ul style="margin:6px 0 0;padding-left:18px">' + r.khong.map(function (p) { return "<li>" + esc(p.ma + ". " + p.ten) + ". Đối tượng: " + esc(p.dt) + "</li>"; }).join("") + "</ul></div>" : "") +
      r.phu.map(function (p) {
        return '<section class="the" style="display:grid;gap:6px"><div class="hang"><span class="chip v">' + esc(p.ma) + '</span><span id="wk-' + p.id + '">' + ketLuanHtml(p) + "</span></div><h3>" + esc(p.ten) + '</h3><p style="margin:0;color:var(--chu-phu)">' + esc(p.tt) + '</p><div class="vet"><b>Nộp hồ sơ:</b> ' + tthcCuaCS(p).map(function (t) { return '<a href="#tt-' + t.id + '">' + esc(tenCap(t) + ' số ' + t.stt) + '</a> tại ' + esc(noiNop(t)); }).join('<br>') + '</div><div class="vet" style="margin-top:4px"><b>Tích vào điều kiện bạn đã đáp ứng:</b></div>' + p.dk.map(function (x, i) { var key = p.id + ":" + i; return '<label class="ck"><input type="checkbox" data-wk="' + key + '"' + (W.tick[key] ? " checked" : "") + "><div>" + esc(x) + "</div></label>"; }).join("") + '<div class="hang khong-in" style="margin-top:8px"><button class="nut" type="button" data-hs="' + p.id + '">Lập phiếu hồ sơ</button><button class="nut" type="button" data-go="ts-' + p.id + '">Phiếu tóm tắt</button><button class="nut" type="button" data-go="cs-' + p.id + '">Xem chi tiết</button></div></section>';
      }).join("") +
      (r.phu.length ? '<section class="the"><h3>Quy tắc chung cần lưu ý</h3><ul style="margin:6px 0 0;padding-left:18px;display:grid;gap:4px">' + QUY_TAC_CHUNG.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></section>" : "") +
      '<div class="canh">Kết quả chỉ mang tính <b>sơ bộ</b>, dựa trên các điều kiện bạn tự đánh giá. Việc xét duyệt thuộc cơ quan có thẩm quyền; hãy đối chiếu nguyên văn và liên hệ Sở qua mục Câu hỏi, kiến nghị khi chưa chắc chắn.</div>';
  } else kq = '<div class="trong the">Chọn đối tượng của bạn và nội dung muốn được hỗ trợ để xem kết quả.</div>';
  return '<div class="trang">' + head("Tôi có đủ điều kiện không?", "Trả lời hai bước, sau đó tích các điều kiện bạn đã đáp ứng để biết còn thiếu gì trước khi lập hồ sơ.") +
    '<section class="the" style="display:grid;gap:14px"><div><h2 style="margin-bottom:8px">Bước 1. Bạn là ai?</h2><div class="loc">' + actors + '</div></div><div><h2 style="margin-bottom:8px">Bước 2. Bạn muốn được hỗ trợ việc gì? <span class="vet">(chọn một hoặc nhiều)</span></h2><div class="loc">' + needs + '</div></div><div class="hang khong-in"><button class="vien" type="button" data-act="w-xoa">Làm lại từ đầu</button></div></section><div id="w-kq" style="display:grid;gap:14px">' + kq + "</div></div>";
}

var G = { loai: "Câu hỏi", ten: "", dv: "", dt: "", em: "", cs: "", nd: "" };
function vGopY() {
  var t = soanThu(G);
  var loai = LOAI_GOP_Y.map(function (x) { return '<button class="vien" type="button" data-gloai="' + x + '" aria-pressed="' + (G.loai === x) + '">' + x + "</button>"; }).join("");
  var cs = '<option value="">Chung, không thuộc chính sách cụ thể</option>' + CS.map(function (p) { return '<option value="' + p.id + '"' + (G.cs === p.id ? " selected" : "") + ">" + esc(p.ma + ". " + p.ten) + "</option>"; }).join("");
  var f = function (k, lab, ty) { return '<label class="tt">' + lab + '<input data-g="' + k + '" type="' + (ty || "text") + '" value="' + esc(G[k]) + '" autocomplete="off"></label>'; };
  return '<div class="trang">' + head("Câu hỏi, kiến nghị, phản ánh", "Gửi câu hỏi, kiến nghị hoặc phản ánh về chính sách tới hộp thư của <b>Sở Nông nghiệp và Môi trường tỉnh Sơn La</b>: <b>" + HOP_THU + "</b>.") +
    '<div class="canh">Trang này <b>không tự gửi thư</b>. Nút “Soạn thư gửi Sở” mở ứng dụng thư trên thiết bị của bạn với nội dung đã soạn sẵn, bạn kiểm tra rồi bấm Gửi. Nếu thiết bị không có ứng dụng thư, dùng nút “Sao chép nội dung thư” rồi dán vào thư điện tử (webmail) gửi tới địa chỉ trên. Không nên ghi số căn cước, số tài khoản ngân hàng vào nội dung.</div>' +
    '<div class="luoi l2" style="align-items:start"><div class="the khong-in" style="display:grid;gap:14px"><div><div class="vet" style="margin-bottom:6px"><b>Loại nội dung</b></div><div class="loc">' + loai + '</div></div><label class="tt">Chính sách liên quan<select data-g="cs">' + cs + '</select></label><label class="tt">Nội dung <small>(tối thiểu 10 ký tự)</small><textarea class="o" data-g="nd" rows="7" style="padding:10px" placeholder="Nêu rõ câu hỏi, kiến nghị hoặc phản ánh của bạn">' + esc(G.nd) + "</textarea></label>" + f("ten", "Họ và tên") + f("dv", "Đơn vị, địa chỉ (thôn, bản, xã)") + '<div class="luoi l2">' + f("dt", "Điện thoại", "tel") + f("em", "Email", "email") + '</div></div><div class="the" style="display:grid;gap:12px"><h2>Thư sẽ gửi tới ' + HOP_THU + '</h2><div class="vet"><b>Tiêu đề:</b> <span id="thu-td">' + esc(t.subject) + '</span></div><textarea id="thu-pv" class="o" rows="14" readonly aria-label="Nội dung thư sẽ gửi" style="padding:10px;line-height:1.5">' + esc(t.body) + '</textarea><div id="thu-canh">' + thuCanh(t) + '</div><div class="hang khong-in"><a id="thu-lk" class="nut chinh" href="' + esc(t.href) + '">Soạn thư gửi Sở</a><button class="nut" type="button" data-act="g-chep">Sao chép nội dung thư</button><button class="nut" type="button" data-act="g-chep-hop">Sao chép địa chỉ hộp thư</button></div><span id="tb" class="vet" role="status"></span></div></div></div>';
}
function thuCanh(t) { return (t.ok ? "" : '<div class="canh">Hãy nhập nội dung (tối thiểu 10 ký tự) trước khi soạn thư.</div>') + (t.dai ? '<div class="canh" style="margin-top:6px">Nội dung khá dài, một số ứng dụng thư có thể cắt bớt khi mở. Nên dùng “Sao chép nội dung thư” rồi dán vào thư.</div>' : ""); }
function capNhatThu() { var t = soanThu(G); $("#thu-td").textContent = t.subject; $("#thu-pv").value = t.body; $("#thu-lk").setAttribute("href", t.href); $("#thu-canh").innerHTML = thuCanh(t); }
function chepVao(txt, ok) { try { navigator.clipboard.writeText(txt).then(function () { toast(ok); }, function () { toast("Không sao chép được, hãy chọn và sao chép thủ công."); }); } catch (er) { toast("Trình duyệt không cho phép sao chép."); } }
function vKhong() { return '<div class="trang"><div class="the trong">Không tìm thấy nội dung. <a href="#tong-quan">Về trang tổng quan</a></div></div>'; }

/* ---- Tìm kiếm ---- */
var LAST_N = 0;
function vTimKiem() {
  var r = search(S.q), tot = r.tong;
  var gs = ["ca phe", "tau bay", "lai suat", "dien mat troi", "huu co", "sam", "khoan 6 dieu 7", "mau 04"].map(function (k) { return '<button class="vien" type="button" data-q="' + k + '">' + k + "</button>"; }).join("");
  var h = '<div class="trang">' + head("Kết quả tìm kiếm", "Từ khóa: <b>" + esc(S.q) + "</b> · " + tot + " kết quả");
  if (r.sua) h += '<div class="canh" style="background:var(--chinh-nhat);color:var(--chinh-dam);border-color:transparent">Không có kết quả cho “' + esc(r.goc) + '”. Đang hiển thị kết quả cho “<b>' + esc(r.sua) + "</b>”.</div>";
  LAST_N = tot;
  if (!tot) return h + '<div class="the trong">Không tìm thấy kết quả. Thử từ khóa khác, bỏ bớt từ, hoặc chọn gợi ý:<div class="loc" style="justify-content:center;margin-top:12px">' + gs + "</div></div></div>";
  if (r.cs.length) h += '<section class="the" style="padding:6px 18px"><h2 style="padding:12px 0 4px">Chính sách hỗ trợ (' + r.cs.length + ")</h2>" + r.cs.map(function (x) { return rowCs(x.p, r.toks); }).join("") + "</section>";
  if (r.dieu.length) h += '<section class="the"><h2 style="margin-bottom:8px">Điều của Nghị quyết (' + r.dieu.length + ")</h2>" + r.dieu.map(function (d) { return '<p style="margin:0 0 8px"><a href="#van-ban" data-open="d' + d.d + '"><b>Điều ' + d.d + ".</b> " + hl(d.t, r.toks) + "</a><br><span class=\"vet\">" + hl(d.s, r.toks) + "</span></p>"; }).join("") + "</section>";
  if (r.mau.length) h += '<section class="the"><h2 style="margin-bottom:8px">Biểu mẫu (' + r.mau.length + ")</h2>" + r.mau.map(function (m) { return '<p style="margin:0 0 8px"><b>Mẫu số ' + m.so + ".</b> " + hl(m.ten, r.toks) + '<br><span class="vet">' + hl(m.ghi, r.toks) + "</span></p>"; }).join("") + '<button class="nut" type="button" data-go="ho-so">Mở hồ sơ và biểu mẫu</button></section>';
  if (r.luuy.length) h += '<section class="the"><h2 style="margin-bottom:8px">Lưu ý áp dụng (' + r.luuy.length + ")</h2>" + r.luuy.map(function (l) { return '<p style="margin:0 0 10px"><b>' + hl(l.t, r.toks) + '</b> <span class="chip x">' + esc(l.c) + "</span><br>" + hl(l.d, r.toks) + "</p>"; }).join("") + "</section>";
  if (r.tt.length) h += '<section class="the" style="padding:6px 18px"><h2 style="padding:12px 0 4px">Thủ tục hành chính (' + r.tt.length + ")</h2>" + r.tt.map(ttThe).join("") + "</section>";
  if (r.vb.length) h += '<section class="the"><h2 style="margin-bottom:8px">Trong nguyên văn Nghị quyết (' + r.vb.length + ")</h2>" + r.vb.slice(0, 25).map(function (e) { return '<p style="margin:0 0 10px"><a href="#van-ban" data-open="d' + e.d + '"><b>Điều ' + e.d + (e.k ? ", khoản " + e.k : "") + "</b></a><br>" + snippet(e.x, r.toks) + "</p>"; }).join("") + (r.vb.length > 25 ? '<p class="vet">Còn ' + (r.vb.length - 25) + " đoạn khác, thu hẹp từ khóa để xem.</p>" : "") + "</section>";
  return h + "</div>";
}

/* ---- Điều hướng ---- */
var ROUTES = { "tong-quan": vTongQuan, "chinh-sach": vChinhSach, "ho-so": vHoSo, "quy-trinh": vQuyTrinh, "cong-cu": vCongCu, "van-ban": vVanBan, "dien-mau": vDienMau, "gop-y": vGopY, "du-dieu-kien": vKiemTra, "thu-tuc": vThuTuc, "luu-y": vLuuY, "gioi-thieu": vGioiThieu, "tim-kiem": vTimKiem };
var viTri = 0, maxViTri = 0;   // vị trí trang hiện tại trong lịch sử của ứng dụng (0 = trang vào đầu tiên)
(function () { var st = history.state; if (st && typeof st.i === "number") { viTri = st.i; maxViTri = viTri; } else { try { history.replaceState({ i: 0 }, "", location.href); } catch (e) {} } })();
function ghiViTri() { var st = history.state; if (st && typeof st.i === "number") viTri = st.i; else { viTri = ++maxViTri; try { history.replaceState({ i: viTri }, "", location.href); } catch (e) {} } if (viTri > maxViTri) maxViTri = viTri; }
var TEN_APP = "Chính sách nông nghiệp Sơn La 2026–2030";
function render(nav) {
  var h = location.hash.slice(1) || "tong-quan", key = h, v, tieu = "";
  if (h === "ts-tat-ca") { v = vBangTomTat(); key = "chinh-sach"; tieu = "Bảng tóm tắt các chính sách"; }
  else if (h.indexOf("ts-") === 0) { var pt = byId(h.slice(3)); v = vPhieuTomTat(h.slice(3)); key = "chinh-sach"; tieu = pt ? "Phiếu tóm tắt " + pt.ma + ": " + pt.ten : ""; }
  else if (h.indexOf("tt-") === 0) { var tx = tthcById(h.slice(3)); v = vChiTietTT(h.slice(3)); key = "thu-tuc"; tieu = tx ? "Thủ tục " + tenTT(tx) : ""; }
  else if (h.indexOf("cs-") === 0) { var pp = byId(h.slice(3)); v = vChiTiet(h.slice(3)); key = "chinh-sach"; tieu = pp ? pp.ma + ": " + pp.ten : ""; }
  else if (ROUTES[h]) { v = ROUTES[h](); var nv = NAV.filter(function (n) { return n[0] === h; })[0]; tieu = h === "tim-kiem" ? "Tìm kiếm: " + S.q : (nv ? nv[1] : ""); }
  else { v = vKhong(); key = ""; tieu = "Không tìm thấy"; }
  main.innerHTML = v;
  $("#nav").innerHTML = NAV.map(function (n) { return '<a class="nav" href="#' + n[0] + '"' + (n[0] === key ? ' aria-current="page"' : "") + ">" + ico(n[0]) + "<span>" + n[1] + "</span></a>"; }).join("");
  document.title = (tieu ? tieu + " – " : "") + TEN_APP;
  var ql = $("#quay-lai"); if (ql) ql.hidden = (h === "tong-quan");
  if (h !== "tim-kiem") { window.scrollTo(0, 0); if (location.search) { try { history.replaceState(history.state, "", location.pathname + location.hash); } catch (e) {} } }
  if (nav === true && !(document.activeElement && document.activeElement.id === "o-tim")) { main.focus({ preventScroll: true }); }   // không cướp tiêu điểm khi người dùng đang gõ ở ô tìm kiếm
  var tb = $("#thong-bao"); if (tb) tb.textContent = h === "tim-kiem" ? LAST_N + " kết quả cho " + S.q : (nav === true ? tieu : "");
  $("#ben").classList.remove("mo"); $("#mo-menu").setAttribute("aria-expanded", "false");
  khoaCuoi = location.href;
}
var khoaCuoi = location.href;   // địa chỉ của lần vẽ gần nhất, để hashchange và popstate không vẽ trùng
function dongBo() { if (location.href === khoaCuoi) return; ghiViTri(); render(true); }
window.addEventListener("hashchange", dongBo);
window.addEventListener("popstate", dongBo);   // quay lại giữa hai mục có ?q= khác nhau chỉ bắn popstate

/* ---- Sự kiện ---- */
function toast(t) {
  var e = $("#tb"); if (e) e.textContent = t;
  var tb = $("#thong-bao"); if (tb) tb.textContent = t;
  var d = document.querySelector(".toast"); if (d) d.remove();
  d = document.createElement("div"); d.className = "toast"; d.setAttribute("aria-hidden", "true"); d.textContent = t; document.body.appendChild(d);
  setTimeout(function () { if (d.parentNode) d.remove(); }, 2600);
}
main.addEventListener("click", function (e) {
  var t = e.target.closest("button,a,[data-go]"); if (!t) return; var d = t.dataset;
  if (d.go) { go(d.go); return; }
  if (d.nhom) { S.nhom = d.nhom; S.who = "all"; S.tq = "all"; S.ids = null; S.tinhHuong = ""; go("chinh-sach"); return; }
  if (d.th !== undefined) { var x = TINHHUONG[+d.th]; S.ids = x.ids; S.tinhHuong = x.t; S.who = "all"; S.nhom = "all"; S.tq = "all"; if (x.ids.length === 1) go("cs-" + x.ids[0]); else go("chinh-sach"); return; }
  if (d.who !== undefined) { S.who = d.who; render(); return; }
  if (d.tq !== undefined) { S.tq = d.tq; render(); return; }
  if (d.ln !== undefined) { S.luuy = d.ln; render(); return; }
  if (d.q) { $("#o-tim").value = d.q; S.q = d.q; render(); datQuery(); return; }
  if (d.act === "bo-th") { S.ids = null; S.tinhHuong = ""; render(); return; }
  if (d.calc) { S.calc = d.calc; S.choice = 0; S.vals = {}; go("cong-cu"); return; }
  if (d.calcx) { S.calc = d.calcx; S.choice = 0; S.vals = {}; render(); return; }
  if (d.chx !== undefined) { S.choice = +d.chx; render(); return; }
  if (d.hs) { S.hsSel = [d.hs]; luu(); go("ho-so"); return; }
  if (d.hsx) { var i = S.hsSel.indexOf(d.hsx); if (i >= 0) S.hsSel.splice(i, 1); else S.hsSel.push(d.hsx); S.hsSel.sort(function (a, b) { return CS.indexOf(byId(a)) - CS.indexOf(byId(b)); }); luu(); render(); return; }
  if (d.act === "hs-xoa") { S.hsSel = []; luu(); render(); return; }
  if (d.act === "chep") { var txt = phieu(true); try { navigator.clipboard.writeText(txt).then(function () { toast("Đã sao chép phiếu."); }, function () { toast("Không sao chép được, hãy chọn và sao chép thủ công."); }); } catch (er) { toast("Trình duyệt không cho phép sao chép."); } return; }
  if (d.act === "in") { try { window.print(); } catch (er) { toast("Không in được ở chế độ xem này."); } return; }
  if (d.act === "mo-het") { main.querySelectorAll("details").forEach(function (x) { x.open = true; }); return; }
  if (d.act === "dong-het") { main.querySelectorAll("details").forEach(function (x) { x.open = false; }); return; }
  if (d.gopy) { G.cs = d.gopy; go("gop-y"); return; }
  if (d.gloai) { G.loai = d.gloai; render(); return; }
  if (d.act === "g-chep") { chepVao(soanThu(G).subject + "\n\n" + soanThu(G).body, "Đã sao chép nội dung thư."); return; }
  if (d.act === "g-chep-hop") { chepVao(HOP_THU, "Đã sao chép địa chỉ hộp thư."); return; }
  if (d.act === "chep-td") { var pc = byId(d.id); if (pc) chepVao(trichDan(pc), "Đã sao chép trích dẫn."); return; }
  if (d.act === "chep-td-d") { chepVao(trichDanDieu(d.d), "Đã sao chép trích dẫn."); return; }
  if (d.act === "chep-tt") { var pq = byId(d.id); if (pq) chepVao(tomTatText(pq), "Đã sao chép nội dung phiếu tóm tắt."); return; }
  if (d.wa) { W.actor = d.wa; W.tick = {}; render(); return; }
  if (d.wn) { var wi = W.needs.indexOf(d.wn); if (wi >= 0) W.needs.splice(wi, 1); else W.needs.push(d.wn); render(); return; }
  if (d.act === "w-xoa") { W = { actor: "", needs: [], tick: {} }; render(); return; }
  if (d.ttn) { T.need = T.need === d.ttn ? "" : d.ttn; render(); return; }
  if (d.ttd !== undefined) { T.laDN = d.ttd === "1"; render(); return; }
  if (d.ttx !== undefined) { T.nhieuXa = d.ttx === "1"; render(); return; }
  if (d.act === "chep-hs-tt") { var tt1 = tthcById(d.id); if (tt1) chepVao(hoSoTthcText(tt1, S.checks), "Đã sao chép danh mục hồ sơ."); return; }
  if (d.ttq) { var tt2 = tthcById(d.ttq); if (tt2) S.thNgan = soNgayTT(tt2) <= 10; go("quy-trinh"); return; }
  if (d.mtab) { S.mauTab = d.mtab; render(); return; }
  if (d.m4nd) { M4.nd = d.m4nd; render(); return; }
  if (d.m3cap) { M3.cap = d.m3cap; render(); return; }
  if (d.m3cs) { var pm = byId(d.m3cs); if (pm) { M3.tenCS = pm.ten; M3.nd = pm.ten; M3.cap = capDuyet(pm) === "xa" ? "xa" : "tinh"; var ny = (pm.duy || "").match(/(\d+)\s*năm/); M3.namDT = ny ? ny[1] : M3.namDT; } render(); return; }
  if (d.mcs) { mauPrefill(d.mcs); render(); return; }
  if (d.act === "m2-them") { M2.rows.push({ nd: "", dvt: "", kl: "", cp: "", mh: "", kp: "" }); render(); return; }
  if (d.m2del !== undefined) { M2.rows.splice(+d.m2del, 1); render(); return; }
  if (d.act === "m-xoa") { if (S.mauTab === "m4") M4 = Object.assign({}, M4_RONG); else if (S.mauTab === "m3") M3 = Object.assign({}, M3_RONG); else { Object.keys(M1).forEach(function (k) { M1[k] = ""; }); M2 = { ten: "", cs: "", rows: [{ nd: "", dvt: "", kl: "", cp: "", mh: "", kp: "" }] }; } render(); return; }
  if (d.act === "tai-doc") { try { taiDoc(); toast("Đã tạo file Word."); } catch (er) { toast("Trình duyệt không cho tải file ở chế độ xem này; hãy mở trang trực tiếp để tải."); } return; }
  if (d.open) { setTimeout(function () { var el = document.getElementById(d.open); if (el) { el.open = true; el.scrollIntoView(); } }, 150); }
});
main.addEventListener("change", function (e) {
  var t = e.target;
  if (t.dataset.wk) { W.tick[t.dataset.wk] = t.checked; var pid = t.dataset.wk.split(":")[0], el = document.getElementById("wk-" + pid); if (el) el.innerHTML = ketLuanHtml(byId(pid)); return; }
  if (t.dataset.ck) { S.checks[t.dataset.ck] = t.checked; luu(); return; }
  if (t.id === "th-loai") { S.thNgan = t.value === "1"; $("#th-kq").innerHTML = timeline(); }
});
main.addEventListener("input", function (e) {
  var t = e.target;
  if (t.dataset.k) { S.vals[t.dataset.k] = t.value; $("#calc-kq").innerHTML = calcKq(); return; }
  if (t.dataset.g) { G[t.dataset.g] = t.value; capNhatThu(); return; }
  if (t.dataset.m4) { M4[t.dataset.m4] = t.value; $("#mau-pv").innerHTML = mauXem(); var tg = $("#m4-tong"); if (tg) tg.innerHTML = tomTatHo(parseHo(M4.raw)); return; }
  if (t.dataset.m3) { M3[t.dataset.m3] = t.value; $("#mau-pv").innerHTML = mauXem(); return; }
  if (t.dataset.m1) { M1[t.dataset.m1] = t.value; $("#mau-pv").innerHTML = mauXem(); return; }
  if (t.dataset.m2h) { M2[t.dataset.m2h] = t.value; $("#mau-pv").innerHTML = mauXem(); return; }
  if (t.dataset.m2) { var q = t.dataset.m2.split(":"); M2.rows[+q[0]][q[1]] = t.value; $("#mau-pv").innerHTML = mauXem(); return; }
  if (t.id === "qt-ngay") { S.thNgay = t.value; var tq = tthcById(t.dataset.tt), dsq = $("#qt-ds"); if (tq && dsq) dsq.innerHTML = qtDs(tq); return; }
  if (t.id === "th-ngay") { S.thNgay = t.value; $("#th-kq").innerHTML = timeline(); }
});
var tmr;
function datQuery() { try { history.replaceState(history.state, "", S.q ? "?q=" + encodeURIComponent(S.q) + "#tim-kiem" : location.pathname + location.hash); } catch (e) {} khoaCuoi = location.href; }
$("#o-tim").addEventListener("input", function (e) {
  clearTimeout(tmr); var v = e.target.value;
  tmr = setTimeout(function () { S.q = v.trim(); if (S.q) { if (location.hash !== "#tim-kiem") location.hash = "tim-kiem"; else render(); datQuery(); } else if (location.hash === "#tim-kiem") go("tong-quan"); }, 160);
});
$("#o-tim").addEventListener("keydown", function (e) { if (e.key === "Escape") { e.target.value = ""; S.q = ""; if (location.hash === "#tim-kiem") go("tong-quan"); } });
document.addEventListener("keydown", function (e) { if (e.key === "/" && !/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); $("#o-tim").focus(); } });
$("#quay-lai").addEventListener("click", function () { if (viTri > 0) history.back(); else go("tong-quan"); });
$("#mo-menu").addEventListener("click", function () { var b = $("#ben"), o = b.classList.toggle("mo"); this.setAttribute("aria-expanded", o); });
$("#doi-nen").addEventListener("click", function () { var r = document.documentElement, n = r.getAttribute("data-theme") === "dark" ? "light" : "dark"; r.setAttribute("data-theme", n); try { localStorage.setItem("nq42-theme", n); } catch (e) {} });
try { var q0 = new URLSearchParams(location.search).get("q"); if (q0 && q0.trim()) { S.q = q0.trim(); $("#o-tim").value = S.q; if (!location.hash || location.hash === "#tim-kiem") history.replaceState(null, "", "?q=" + encodeURIComponent(S.q) + "#tim-kiem"); } } catch (e) {}
(function () {
  var pb = $("#phien-ban"); if (pb) pb.textContent = "Phiên bản " + PHIEN_BAN.so + " · Dữ liệu cập nhật " + PHIEN_BAN.ngay;
  var bq = $("#bo-qua"); if (bq) bq.addEventListener("click", function () { main.focus(); main.scrollIntoView(); });
  var cs = document.querySelectorAll("[data-co]");
  function datCo(v) { v = String(v); document.documentElement.setAttribute("data-co", v); try { localStorage.setItem("nq42-co", v); } catch (e) {} cs.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-co") === v)); }); }
  datCo(document.documentElement.getAttribute("data-co") || "0");
  cs.forEach(function (b) { b.addEventListener("click", function () { datCo(b.getAttribute("data-co")); }); });
})();
render();
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  var coSW = !!navigator.serviceWorker.controller;   // đã có bản cũ đang chạy: lần đổi sau là bản cập nhật
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    if (!coSW || document.querySelector(".cap-nhat")) return;
    var d = document.createElement("div"); d.className = "cap-nhat"; d.setAttribute("role", "status");
    d.innerHTML = '<span>Có bản cập nhật mới.</span><button type="button">Tải lại</button>';
    d.querySelector("button").addEventListener("click", function () { location.reload(); });
    document.body.appendChild(d);
  });
  window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () {}); });
}
})();
