#!/usr/bin/env node
/* Dựng lại ảnh nền trang chủ (tai-nguyen/hero.webp) và ảnh chia sẻ khi gửi link (tai-nguyen/og.jpg) từ MỘT ảnh bất kỳ.
 * Dùng:  node cong-cu/tao-anh-nen.js <anh-goc> [--cat x,y,rong,cao] [--ra <thu-muc>]
 *   --cat   vùng cắt theo điểm ảnh của ảnh gốc (mặc định: cắt giữa theo tỉ lệ khung 4:5)
 *   --ra    thư mục xuất (mặc định: tai-nguyen)
 * Cần: npm install && npx playwright install chromium (Chromium dùng để mã hóa WebP và dựng ảnh chia sẻ).
 * Màu được hạ sáng, giảm bão hòa nhẹ để hợp nền xanh đậm của ứng dụng (giống bản hiện tại).
 * LƯU Ý BẢN QUYỀN: chỉ dùng ảnh bạn có quyền sử dụng; ghi nguồn tại tai-nguyen/ANH.md. */
"use strict";
const fs = require("fs"), os = require("os"), path = require("path");
const { chromium } = require("playwright");
const GOC = path.join(__dirname, "..");
function doiso(a) { const i = a.indexOf("--cat"), j = a.indexOf("--ra"); return { vao: a.find(x => !x.startsWith("--") && a[a.indexOf(x) - 1] !== "--cat" && a[a.indexOf(x) - 1] !== "--ra"), cat: i >= 0 ? a[i + 1].split(",").map(Number) : null, ra: j >= 0 ? a[j + 1] : path.join(GOC, "tai-nguyen") }; }
(async () => {
  const o = doiso(process.argv.slice(2));
  if (!o.vao || !fs.existsSync(o.vao)) { console.error("Dùng: node cong-cu/tao-anh-nen.js <anh-goc> [--cat x,y,rong,cao] [--ra thu-muc]"); process.exit(1); }
  if (o.cat && (o.cat.length !== 4 || o.cat.some(n => !isFinite(n) || n < 0))) { console.error("--cat cần 4 số: x,y,rong,cao"); process.exit(1); }
  fs.mkdirSync(o.ra, { recursive: true });
  const mime = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp" }[path.extname(o.vao).toLowerCase()] || "image/png";
  const uri = "data:" + mime + ";base64," + fs.readFileSync(o.vao).toString("base64");
  const b = await chromium.launch(), p = await b.newPage();
  const kq = await p.evaluate(async ([uri, cat]) => {
    const im = new Image(); im.src = uri; await im.decode();
    const R = 4 / 5; let [x, y, w, h] = cat || [0, 0, 0, 0];
    if (!cat) { h = im.naturalHeight; w = Math.min(im.naturalWidth, Math.round(h * R)); x = Math.round((im.naturalWidth - w) / 2); y = 0; }
    const W = Math.min(900, w), H = Math.round(W / (w / h)), c = document.createElement("canvas"); c.width = W; c.height = H;
    const g = c.getContext("2d"); g.filter = "saturate(.76) brightness(.86) contrast(1.05)"; g.imageSmoothingQuality = "high"; g.drawImage(im, x, y, w, h, 0, 0, W, H);
    return { webp: c.toDataURL("image/webp", 0.88).split(",")[1], W, H, nw: im.naturalWidth, nh: im.naturalHeight };
  }, [uri, o.cat]);
  const hero = path.join(o.ra, "hero.webp"); fs.writeFileSync(hero, Buffer.from(kq.webp, "base64"));
  const ff = fs.existsSync(path.join(GOC, "tai-nguyen/fonts")) ? ["700", "800"].map(w => `@font-face{font-family:BVP;font-weight:${w};src:url("file://${path.join(GOC, "tai-nguyen/fonts/be-vietnam-pro-vi-700.woff2")}")}`).join("") : "";
  const html = path.join(os.tmpdir(), "og-" + process.pid + ".html");
  fs.writeFileSync(html, `<meta charset="utf-8"><style>${ff}body{margin:0;width:1200px;height:630px;display:grid;grid-template-columns:690px 1fr;background:#0d3327;font-family:BVP,'Be Vietnam Pro','Segoe UI',Arial,sans-serif;color:#fff;overflow:hidden}.l{padding:64px 56px;display:flex;flex-direction:column;gap:26px;justify-content:center;background:linear-gradient(135deg,#0d3327,#164a35)}.t{align-self:flex-start;background:#15803d;font-weight:700;font-size:24px;padding:10px 26px;border-radius:30px}h1{margin:0;font-size:58px;font-weight:800;line-height:1.1;text-transform:uppercase}h1 em{font-style:normal;color:#86efac}p{margin:0;font-size:27px;line-height:1.45;color:#d6efe0}img{width:510px;height:630px;object-fit:cover;-webkit-mask-image:linear-gradient(90deg,transparent,#000 45%)}</style><div class="l"><span class="t">Cẩm nang tra cứu</span><h1>Chính sách nông nghiệp <em>Sơn La</em> 2026–2030</h1><p>Nghị quyết 42/2026/NQ-HĐND: mức hỗ trợ, điều kiện, hồ sơ, thời hạn.</p></div><img src="data:image/webp;base64,${kq.webp}">`);
  const p2 = await b.newPage({ viewport: { width: 1200, height: 630 } }); await p2.goto("file://" + html); await p2.waitForTimeout(400);
  const og = path.join(o.ra, "og.jpg"); await p2.screenshot({ path: og, type: "jpeg", quality: 84 }); await b.close(); fs.unlinkSync(html);
  console.log("Ảnh gốc " + kq.nw + "×" + kq.nh + " → " + hero + " (" + kq.W + "×" + kq.H + ", " + fs.statSync(hero).size + " byte); " + og + " (" + fs.statSync(og).size + " byte).");
  if (Math.min(kq.nw, kq.nh) < 700) console.log("Cảnh báo: ảnh gốc nhỏ (< 700 điểm ảnh một cạnh), trên màn hình lớn có thể bị mờ.");
  console.log("Nhớ ghi nguồn và giấy phép ảnh vào tai-nguyen/ANH.md, tăng PHIEN_BAN trong sw.js, rồi đẩy lên GitHub.");
})().catch(e => { console.error(e); process.exit(2); });
