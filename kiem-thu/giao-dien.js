/* Kiểm thử giao diện bằng Playwright (Chromium): chạy trên máy chủ tĩnh áp CSP thật của vercel.json.
 * Dùng: npm run test:ui   (cần: npm i && npx playwright install chromium) */
"use strict";
const { chromium } = require("playwright"), { tao } = require("./may-chu"), cz = require("../cong-cu/nhap-nguyen-van.js"), fs = require("fs");
let loi = 0, dat = 0;
const ok = (c, m) => { if (c) dat++; else { loi++; console.log("  ✗ " + m); } };
(async () => {
  const sv = tao(); await new Promise(r => sv.listen(0, r)); const U = "http://localhost:" + sv.address().port + "/";
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, acceptDownloads: true }), p = await ctx.newPage();
  const loiJs = [], csp = []; p.on("pageerror", e => loiJs.push(e.message)); p.on("console", m => { const t = m.text(); if (/Content Security Policy|Refused to/.test(t)) csp.push(t); else if (m.type() === "error") loiJs.push(t); });
  await p.goto(U); await p.waitForSelector("main h1");
  console.log("1. Khởi động");
  ok(/chính sách hỗ trợ phát triển nông nghiệp/i.test(await p.locator("main h1").innerText()), "trang chủ không có tiêu đề");
  ok(await p.evaluate(() => { const i = document.querySelector(".hero-anh"); return i && i.complete && i.naturalWidth > 0; }), "ảnh hero chưa nạp");
  ok((await p.locator(".so").count()) === 0, "khối số liệu đã bị yêu cầu bỏ");
  ok((await p.locator(".hero-the, .hero-tho").count()) === 0, "khung ảnh tàu bay, điện mặt trời đã bị yêu cầu bỏ");
  ok((await p.locator(".tinhhuong").count()) >= 16, "thiếu thẻ tình huống/nhóm");
  ok(await p.evaluate(() => !document.querySelector('link[href*="googleapis"]')), "còn tải phông từ Google");
  ok(await p.evaluate(() => document.fonts.check('16px "Be Vietnam Pro"')), "phông Be Vietnam Pro chưa nạp từ máy chủ riêng");

  console.log("2. Mọi màn hình: không tràn ngang, không lỗi (điện thoại 390px)");
  const m = await ctx.newPage(); await m.setViewportSize({ width: 390, height: 800 });
  const ds = await p.evaluate(() => CS.map(c => "cs-" + c.id)), tuyen = ["tong-quan", "chinh-sach", "ho-so", "quy-trinh", "cong-cu", "van-ban", "dien-mau", "luu-y", "gop-y", "du-dieu-kien", "gioi-thieu", "tim-kiem", "ts-tat-ca", "thu-tuc"].concat(ds, ds.map(x => "ts-" + x.slice(3)), ["t1", "t2", "t3", "t4", "x1", "x2", "x3", "x4", "x5"].map(x => "tt-" + x));
  await m.goto(U); await m.evaluate(() => { document.getElementById("o-tim").value = "ho tro"; });
  for (const r of tuyen) {
    await m.goto(U + "#" + r); await m.waitForSelector("main h1"); await m.waitForTimeout(40);
    const o = await m.evaluate(() => { const W = innerWidth; return { sw: document.documentElement.scrollWidth, x: [...document.querySelectorAll("main *")].filter(e => e.getBoundingClientRect().right > W + 1).slice(0, 2).map(e => e.tagName + "." + e.className) }; });
    ok(o.sw <= 390, r + " tràn ngang " + o.sw + "px " + JSON.stringify(o.x));
  }
  await m.close();

  console.log("3. Trợ năng: tiêu điểm, tiêu đề tab, vùng bấm");
  await p.goto(U + "#tong-quan"); await p.click('[data-th="2"]'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.activeElement.id === "main"), "tiêu điểm không chuyển về nội dung sau khi điều hướng");
  ok(/Chính sách hỗ trợ|Khoản|Điều/.test(await p.title()) && /Sơn La/.test(await p.title()), "tiêu đề tab không đổi: " + await p.title());
  await p.goto(U + "#cs-d7-6"); await p.waitForTimeout(100); ok(/Khoản 6 Điều 7/.test(await p.title()), "tiêu đề tab trang chi tiết");
  ok((await p.getAttribute("main", "aria-live")) === null, "main không được có aria-live");
  ok(await p.evaluate(() => document.getElementById("thong-bao").getAttribute("aria-live") === "polite"), "thiếu vùng thông báo");
  const nho = await p.evaluate(() => [...document.querySelectorAll("main .vet a, main summary, main button.nut")].filter(e => e.getBoundingClientRect().height > 0 && e.getBoundingClientRect().height < 40).length);
  ok(nho === 0, nho + " vùng bấm nhỏ hơn 40px ở trang chi tiết");
  await p.goto(U + "#van-ban"); ok(await p.evaluate(() => [...document.querySelectorAll("main summary")].every(s => s.getBoundingClientRect().height >= 43)), "tiêu đề Điều chưa đủ 44px");

  console.log("4. Tìm kiếm, sửa lỗi gõ, địa chỉ ?q=");
  await p.goto(U); await p.fill("#o-tim", "flycam"); await p.waitForTimeout(350);
  ok(/Khoản 6 Điều 7/.test(await p.locator("main .dong-cs").first().innerText()), "flycam không ra khoản 6 Điều 7");
  ok(new URL(p.url()).searchParams.get("q") === "flycam", "chưa ghi từ khóa vào địa chỉ: " + p.url());
  await p.fill("#o-tim", "tau bai khong nguoi lai"); await p.waitForTimeout(350);
  ok(/Đang hiển thị kết quả cho/.test(await p.locator("main").innerText()), "chưa có thông báo sửa lỗi gõ");
  await p.fill("#o-tim", "xyzabc"); await p.waitForTimeout(350); ok(/Không tìm thấy kết quả/.test(await p.locator("main").innerText()), "không báo rỗng");
  const p2 = await ctx.newPage(); await p2.goto(U + "?q=dien%20mat%20troi"); await p2.waitForSelector("main .dong-cs");
  ok(/điện mặt trời/i.test(await p2.locator("main .dong-cs").first().innerText()) && (await p2.inputValue("#o-tim")) === "dien mat troi", "mở bằng ?q= không khôi phục kết quả");
  await p2.close();

  // Gõ từng ký tự như người dùng thật: ký tự đầu làm chuyển màn hình, các ký tự sau không được mất
  await p.goto(U); await p.waitForSelector("main h1"); await p.click("#o-tim"); await p.keyboard.type("c", { delay: 20 }); await p.waitForTimeout(400);
  ok(await p.evaluate(() => document.activeElement.id === "o-tim"), "ô tìm kiếm mất tiêu điểm sau ký tự đầu tiên");
  await p.keyboard.type("a phe", { delay: 130 }); await p.waitForTimeout(500);
  ok((await p.inputValue("#o-tim")) === "ca phe", "mất ký tự khi gõ: \u201c" + await p.inputValue("#o-tim") + "\u201d");
  ok(/tái canh cà phê/i.test(await p.locator("main .dong-cs").first().innerText()), "gõ xong chưa ra đúng kết quả cà phê");
  await p.keyboard.press("Control+A"); await p.keyboard.type("dien mat troi", { delay: 70 }); await p.waitForTimeout(500);
  ok((await p.inputValue("#o-tim")) === "dien mat troi", "mất ký tự khi gõ cụm dài");

  console.log("4b. Nút Quay lại");
  const hash = async () => await p.evaluate(() => location.hash || "#tong-quan");
  await p.goto(U); await p.waitForSelector("main h1");
  ok(await p.locator("#quay-lai").isHidden(), "trang chủ không được hiện nút Quay lại");
  await p.click('[data-th="2"]'); await p.waitForTimeout(150);   // từ trang chủ vào trang chính sách
  ok(await p.locator("#quay-lai").isVisible(), "thiếu nút Quay lại ở màn hình con");
  await p.click("#quay-lai"); await p.waitForTimeout(250);
  ok((await hash()) === "#tong-quan" && await p.locator("#quay-lai").isHidden(), "Quay lại không về trang chủ: " + await hash());
  await p.click('[data-nhom="sam"]'); await p.waitForTimeout(150); await p.click("main .dong-cs"); await p.waitForTimeout(200);   // trang chủ → danh sách → chi tiết
  const chiTiet = await hash(); await p.click("#quay-lai"); await p.waitForTimeout(250);
  ok(/^#chinh-sach$/.test(await hash()) && /^#cs-/.test(chiTiet), "Quay lại từ trang chi tiết phải về danh sách: " + chiTiet + " → " + await hash());
  await p.click("#quay-lai"); await p.waitForTimeout(250); ok((await hash()) === "#tong-quan", "Quay lại lần hai phải về trang chủ");
  await p.goto(U + "#cs-d4"); await p.waitForSelector("main h1"); await p.reload(); await p.waitForSelector("main h1");   // mở thẳng trang chi tiết
  await p.click("#quay-lai"); await p.waitForTimeout(250); ok((await hash()) === "#tong-quan", "mở thẳng trang chi tiết rồi Quay lại phải về trang chủ: " + await hash());
  await p.goto(U); await p.waitForSelector("main h1"); await p.click("#o-tim"); await p.keyboard.type("ca phe", { delay: 60 }); await p.waitForTimeout(450);
  await p.click("main .dong-cs"); await p.waitForTimeout(200); await p.click("#quay-lai"); await p.waitForTimeout(250);
  ok((await hash()) === "#tim-kiem" && /Kết quả tìm kiếm/.test(await p.locator("main h1").innerText()), "Quay lại từ chi tiết phải về kết quả tìm kiếm: " + await hash());

  console.log("5. Bộ tính và tính thời hạn");
  await p.goto(U + "#cong-cu"); await p.fill("[data-k=debt]", "3000"); ok(/504/.test(await p.locator("#calc-kq .lon").innerText()), "lãi suất 3000 triệu phải ra 504");
  await p.click("[data-calcx=uav]"); ok(/125/.test(await p.locator("#calc-kq .lon").innerText()), "tàu bay 250 triệu phải ra 125");
  await p.goto(U + "#quy-trinh"); await p.fill("#th-ngay", "2026-12-14"); await p.waitForTimeout(80);
  ok(/11\/01\/2027/.test(await p.locator("#th-kq .kq").innerText()), "hạn tổng 19 ngày phải là 11/01/2027");

  console.log("6. Điền mẫu → tải .docx thật");
  await p.goto(U + "#dien-mau"); await p.click("[data-mcs=d7-6]"); await p.fill("[data-m1=ten]", "HTX Chiềng Mai"); await p.fill("[data-m1=hotro]", "125340000");
  await p.fill('[data-m2="0:nd"]', "Mua tàu bay"); await p.fill('[data-m2="0:kp"]', "125.34");
  ok(/Một trăm hai mươi lăm triệu ba trăm bốn mươi nghìn đồng/.test(await p.locator("#mau-pv").innerText()), "bằng chữ sai trong bản xem trước");
  const [dl] = await Promise.all([p.waitForEvent("download"), p.click("[data-act=tai-doc]")]);
  const buf = fs.readFileSync(await dl.path()), xml = cz.docZip(buf, "word/document.xml").toString("utf8");
  ok(/\.docx$/.test(dl.suggestedFilename()) && /HTX Chiềng Mai/.test(xml) && /Mua tàu bay/.test(xml), "tệp .docx tải về thiếu nội dung");
  await p.goto(U + "#cs-d5"); await p.click("[data-hs=d5]"); await p.waitForTimeout(100);
  await p.locator("#phieu input[data-ck]").first().check(); await p.reload(); await p.waitForSelector("#phieu");
  ok(await p.locator("#phieu input[data-ck]").first().isChecked(), "dấu kiểm hồ sơ không được lưu");

  console.log("7. Chạy khi mất mạng (service worker)");
  await p.goto(U); await p.evaluate(() => navigator.serviceWorker.ready); await p.reload(); await p.waitForTimeout(500);
  ok(await p.evaluate(() => !!navigator.serviceWorker.controller), "service worker chưa kiểm soát trang");
  await ctx.setOffline(true); await p.goto(U + "#cs-d4"); await p.waitForSelector("main h1", { timeout: 5000 }).catch(() => {});
  ok(/lãi suất/i.test(await p.locator("main h1").innerText().catch(() => "")), "mất mạng không mở được trang");
  await ctx.setOffline(false);

  console.log("7b. Câu hỏi, kiến nghị, phản ánh (mailto)");
  await p.goto(U); ok((await p.locator('#nav a[href="#gop-y"]').count()) === 1, "thiếu mục điều hướng Câu hỏi, kiến nghị");
  await p.goto(U + "#cs-d7-6"); await p.click("[data-gopy=d7-6]"); await p.waitForSelector("#thu-lk");
  ok(/Khoản 6 Điều 7/.test(await p.locator("#thu-td").innerText()), "tiêu đề thư chưa gắn chính sách");
  await p.click("[data-gloai=Phản\\ ánh]").catch(async () => { await p.locator("button.vien", { hasText: "Phản ánh" }).click(); });
  await p.fill("[data-g=nd]", "Hồ sơ đã nộp quá hạn nhưng chưa có kết quả giải quyết."); await p.fill("[data-g=ten]", "Lò Văn A");
  const lk = await p.getAttribute("#thu-lk", "href");
  ok(/^mailto:snnmt@sonla\.gov\.vn\?subject=/.test(lk) && /Ph%E1%BA%A3n%20%C3%A1nh/.test(lk) && /L%C3%B2%20V%C4%83n%20A/.test(lk), "liên kết mailto sai: " + lk.slice(0, 120));
  ok(/snnmt@sonla\.gov\.vn/.test(await p.locator("main").innerText()), "chưa hiển thị địa chỉ hộp thư");
  await p.goto(U); ok(/snnmt@sonla\.gov\.vn/.test(await p.locator("main").innerText()), "trang chủ thiếu khối hộp thư");

  console.log("9. Tính năng mới: phiên bản, bỏ qua nội dung, cỡ chữ, phiếu tóm tắt, trợ lý, trích dẫn");
  const pb = JSON.parse(fs.readFileSync(__dirname + "/../package.json", "utf8")).version;
  await p.goto(U); await p.waitForSelector("main h1");
  ok((await p.locator("#phien-ban").innerText()).includes("Phiên bản " + pb), "chân trang chưa ghi phiên bản " + pb);
  await p.goto(U); await p.waitForSelector("main h1"); await p.evaluate(() => document.activeElement.blur()); await p.keyboard.press("Tab");
  ok(await p.evaluate(() => document.activeElement.id === "bo-qua"), "Tab đầu tiên phải tới liên kết Bỏ qua tới nội dung");
  ok(await p.evaluate(() => document.getElementById("bo-qua").getBoundingClientRect().top >= 0), "liên kết bỏ qua không hiện khi có tiêu điểm");
  await p.keyboard.press("Enter"); ok(await p.evaluate(() => document.activeElement.id === "main"), "Enter ở liên kết bỏ qua phải đưa tiêu điểm tới nội dung");
  const fs0 = await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector("main p")).fontSize));
  await p.click("[data-co='2']"); const fs2 = await p.evaluate(() => parseFloat(getComputedStyle(document.querySelector("main p")).fontSize));
  ok(fs2 > fs0 * 1.25, "cỡ chữ A++ chưa tăng ~30%: " + fs0 + " → " + fs2);
  await p.reload(); await p.waitForSelector("main h1"); ok(await p.evaluate(() => document.documentElement.getAttribute("data-co") === "2"), "cỡ chữ không được lưu sau khi tải lại");
  await p.click("[data-co='0']");
  // Cỡ chữ lớn nhất trên điện thoại không tràn ngang ở mọi màn hình
  const mc = await b.newContext({ viewport: { width: 390, height: 800 } }); await mc.addInitScript(() => { try { localStorage.setItem("nq42-co", "2"); } catch (e) {} }); const mp = await mc.newPage();
  for (const r of tuyen) { await mp.goto(U + "#" + r); await mp.waitForSelector("main h1"); const sw = await mp.evaluate(() => document.documentElement.scrollWidth); ok(sw <= 390, "A++ tràn ngang ở " + r + ": " + sw + "px"); }
  await mc.close();
  // Phiếu tóm tắt
  await p.goto(U + "#cs-d7-6"); await p.click("[data-go='ts-d7-6']"); await p.waitForSelector(".a4");
  ok(/Khoản 6 Điều 7/.test(await p.locator(".a4 h1").innerText()) && (await p.locator(".a4-qr svg").count()) === 1, "phiếu tóm tắt thiếu tiêu đề hoặc mã QR");
  ok(/snnmt@sonla\.gov\.vn/.test(await p.locator(".a4-chan").innerText()) && /Phiên bản|phiên bản/.test(await p.locator(".a4-chan").innerText()), "chân phiếu thiếu hộp thư hoặc phiên bản");
  ok(/Khoản 6 Điều 7.*Phiếu tóm tắt|Phiếu tóm tắt Khoản 6/.test(await p.title()), "tiêu đề tab của phiếu (tên file khi lưu PDF): " + await p.title());
  await p.emulateMedia({ media: "print" });
  ok(await p.evaluate(() => ["#ben", ".dau", "#quay-lai"].every(s => getComputedStyle(document.querySelector(s)).display === "none") && getComputedStyle(document.querySelector(".a4")).display !== "none"), "khi in phải ẩn thanh bên và thanh trên, giữ phiếu");
  ok(await p.evaluate(() => document.querySelector(".a4").scrollWidth <= document.querySelector(".a4").clientWidth + 1), "phiếu khi in bị tràn ngang");
  await p.emulateMedia({ media: "screen" });
  await p.goto(U + "#ts-tat-ca"); await p.waitForSelector(".a4-bang"); ok((await p.locator(".a4-bang tbody tr").count()) === 17, "bảng tóm tắt phải đủ 17 dòng");
  // Trợ lý điều kiện
  await p.goto(U + "#du-dieu-kien"); await p.waitForSelector("main h1");
  ok(/Chọn đối tượng/.test(await p.locator("#w-kq").innerText()), "trợ lý chưa hướng dẫn chọn");
  await p.click("[data-wa='hgd']"); await p.click("[data-wn='sam']");
  ok((await p.locator("#w-kq section.the").count()) >= 1 && /Không thuộc đối tượng/.test(await p.locator("#w-kq").innerText()), "hộ gia đình chọn sâm phải có kết quả và cảnh báo khoản 1, 2 Điều 6 không thuộc đối tượng");
  const box = p.locator("#w-kq section.the input[type=checkbox]"); const n = await box.count(); await box.first().check();
  ok(await p.evaluate(() => document.activeElement.type === "checkbox"), "tích điều kiện làm mất tiêu điểm");
  ok(/Đã đáp ứng 1\//.test(await p.locator("#w-kq [id^=wk-] .chip").first().innerText()), "kết luận chưa cập nhật khi tích");
  for (let i = 1; i < n - 0; i++) { if (await box.nth(i).isVisible().catch(() => false)) await box.nth(i).check().catch(() => {}); }
  ok(/có thể lập hồ sơ/.test(await p.locator("#w-kq [id^=wk-] .chip").first().innerText()), "tích đủ điều kiện phải báo có thể lập hồ sơ");
  await p.click("[data-act=w-xoa]"); ok(/Chọn đối tượng/.test(await p.locator("#w-kq").innerText()), "Làm lại từ đầu chưa xóa kết quả");
  // Sao chép trích dẫn
  const cc = await b.newContext({ viewport: { width: 1280, height: 900 }, permissions: ["clipboard-read", "clipboard-write"] }); const cp = await cc.newPage();
  await cp.goto(U + "#cs-d7-6"); await cp.waitForSelector("main h1"); await cp.click("[data-act=chep-td]");
  ok((await cp.evaluate(() => navigator.clipboard.readText())) === "Khoản 6 Điều 7 Nghị quyết số 42/2026/NQ-HĐND ngày 19/11/2026 của Hội đồng nhân dân tỉnh Sơn La", "nội dung trích dẫn được sao chép sai");
  ok(await cp.locator(".toast").isVisible(), "thiếu thông báo đã sao chép");
  await cp.goto(U + "#van-ban"); await cp.waitForSelector("main h1"); await cp.click("[data-act=mo-het]"); await cp.locator("[data-act=chep-td-d][data-d='4']").click();
  ok((await cp.evaluate(() => navigator.clipboard.readText())).startsWith("Điều 4 Nghị quyết số 42/2026/NQ-HĐND"), "trích dẫn Điều 4 sai");
  await cc.close();
  // Thứ bậc tiêu đề (không nhảy cấp) và độ tương phản WCAG AA ở cả hai giao diện
  const duong = ["tong-quan", "chinh-sach", "du-dieu-kien", "ho-so", "quy-trinh", "cong-cu", "van-ban", "dien-mau", "luu-y", "gop-y", "gioi-thieu", "cs-d4", "cs-d7-6", "ts-d5", "ts-tat-ca", "thu-tuc", "tt-t1", "tt-t2", "tt-x1", "tt-x4"];
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  for (const theme of ["light", "dark"]) {
    const tc = await b.newContext({ viewport: { width: 1280, height: 900 }, colorScheme: theme }); const tp = await tc.newPage(); const xau = new Map(), nhay = [];
    for (const r of duong) {
      await tp.goto(U + "#" + r); await tp.waitForSelector("main h1"); await tp.waitForTimeout(40);
      if (r === "van-ban") await tp.click("[data-act=mo-het]");
      if (r === "du-dieu-kien") { await tp.click("[data-wa='dn']"); await tp.click("[data-wn='vung-nl']"); }
      const kq = await tp.evaluate(() => {
        const lv = [...document.querySelectorAll("main h1,main h2,main h3,main h4")].map(h => +h.tagName[1]); const bad = []; lv.forEach((x, i) => { if (i && x - lv[i - 1] > 1) bad.push(lv[i - 1] + "→" + x); });
        const parse = s => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const a = m[1].split(",").map(parseFloat); return { r: a[0], g: a[1], b: a[2], a: a.length > 3 ? a[3] : 1 }; };
        const bgOf = e => { const chain = []; for (let x = e; x; x = x.parentElement) { const q = parse(getComputedStyle(x).backgroundColor); if (q && q.a > 0) { chain.push(q); if (q.a >= 1) break; } } chain.reverse(); const b0 = parse(getComputedStyle(document.body).backgroundColor); let cur = [b0.r, b0.g, b0.b]; chain.forEach(q => { cur = [q.r * q.a + cur[0] * (1 - q.a), q.g * q.a + cur[1] * (1 - q.a), q.b * q.a + cur[2] * (1 - q.a)]; }); return cur; };
        const out = [], seen = new Set(), w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
        while ((n = w.nextNode())) { const t = n.textContent.trim(); const e = n.parentElement; if (!t || !e || seen.has(e) || e.closest(".hero,script,style,[hidden],.sr,.a4-bang th,.toast,.bo-qua")) continue; const cs = getComputedStyle(e); const rc = e.getBoundingClientRect(); if (cs.visibility === "hidden" || cs.display === "none" || !rc.width || !rc.height) continue; seen.add(e); const fg = parse(cs.color), bg = bgOf(e); if (!fg) continue; out.push({ t: t.slice(0, 36), fg: [fg.r * fg.a + bg[0] * (1 - fg.a), fg.g * fg.a + bg[1] * (1 - fg.a), fg.b * fg.a + bg[2] * (1 - fg.a)], bg, size: parseFloat(cs.fontSize), bold: parseInt(cs.fontWeight) >= 600, cls: String(e.className || e.tagName) }); }
        return { bad, out };
      });
      kq.bad.forEach(x => nhay.push(r + " " + x));
      for (const x of kq.out) { const a = lum(x.fg), c = lum(x.bg), cr = (Math.max(a, c) + .05) / (Math.min(a, c) + .05), lon = x.size >= 24 || (x.size >= 18.66 && x.bold); if (cr < (lon ? 3 : 4.5)) xau.set(r + "|" + x.cls + "|" + cr.toFixed(2), r + " " + cr.toFixed(2) + " “" + x.t + "”"); }
    }
    if (theme === "light") ok(nhay.length === 0, "tiêu đề nhảy cấp: " + nhay.slice(0, 4).join("; "));
    ok(xau.size === 0, "tương phản dưới WCAG AA (" + theme + "): " + [...xau.values()].slice(0, 4).join(" | "));
    await tc.close();
  }

  console.log("10. Thủ tục hành chính (QĐ 3044/QĐ-UBND), Mẫu 03 và Mẫu 04");
  await p.goto(U + "#thu-tuc"); await p.waitForSelector("main h1");
  ok((await p.locator("main .dong-cs").count()) === 9, "danh sách phải có 9 thủ tục");
  ok(/Cấp tỉnh \(4\)|cấp tỉnh \(4\)/i.test(await p.locator("main").innerText()) && /cấp xã \(5\)/i.test(await p.locator("main").innerText()), "thiếu nhóm 4 thủ tục cấp tỉnh và 5 cấp xã");
  await p.click("[data-ttn='vay']"); ok(/Cấp xã số 1/.test(await p.locator("#tt-kq").innerText()) && !/Cấp tỉnh số 1/.test(await p.locator("#tt-kq").innerText()), "vay vốn, một xã phải ra cấp xã số 1");
  await p.click("[data-ttx='1']"); ok(/Cấp tỉnh số 1/.test(await p.locator("#tt-kq").innerText()), "vay vốn, hai xã trở lên phải ra cấp tỉnh số 1");
  await p.click("[data-ttn='ca-phe']"); ok(/Cấp xã số 2/.test(await p.locator("#tt-kq").innerText()) && (await p.locator("#tt-kq .canh").count()) === 1, "cà phê, hai xã trở lên phải có cảnh báo thiếu thủ tục cấp tỉnh");
  await p.goto(U + "#cs-d7-6"); ok(/thủ tục hành chính/i.test(await p.locator("main").innerText()) && /Trung tâm Phục vụ hành chính công cấp xã/.test(await p.locator("main").innerText()), "trang chính sách thiếu thủ tục và nơi nộp");
  await p.click("main button[data-go='tt-x4']"); await p.waitForSelector(".kfs");
  ok(/Cấp xã số 4/.test(await p.locator("main").innerText()), "chuyển tới thủ tục cấp xã số 4");
  ok((await p.locator(".kf").count()) === 6, "tóm tắt nhanh cần 6 ô");
  ok((await p.locator(".buoc").count()) === 4, "cấp xã số 4 có 4 bước");
  ok(await p.locator("main .canh").first().isVisible() && /mục \(3\)/i.test(await p.locator("main .canh").first().innerText()), "thiếu ghi chú về thủ tục cấp xã số 4");
  ok(await p.evaluate(() => document.querySelector("main details").open === true), "cấp xã số 4: phần giấy tờ theo Phụ lục II phải mở sẵn");
  await p.locator("main input[data-ck='tt:x4:0']").check(); await p.locator("main input[data-ck='d7-6:0']").check(); await p.reload(); await p.waitForSelector(".kfs");
  ok(await p.locator("main input[data-ck='tt:x4:0']").isChecked() && await p.locator("main input[data-ck='d7-6:0']").isChecked(), "dấu kiểm danh mục hồ sơ của thủ tục không được lưu");
  await p.goto(U + "#tt-t1"); await p.click("[data-ttq='t1']"); await p.waitForSelector("#th-kq"); ok(/19 ngày làm việc/.test(await p.locator("#th-kq .kq").innerText()), "Tính ngày hẹn từ thủ tục cấp tỉnh số 1 phải dùng 19 ngày");
  await p.goto(U + "#tt-x2"); await p.click("[data-ttq='x2']"); await p.waitForSelector("#th-kq"); ok(/10 ngày làm việc/.test(await p.locator("#th-kq .kq").innerText()), "Tính ngày hẹn từ thủ tục cấp xã số 2 phải dùng 10 ngày");
  await p.goto(U); ok(/Nộp hồ sơ ở đâu\?/.test(await p.locator("main").innerText()), "trang chủ thiếu mục Nộp hồ sơ ở đâu");
  await p.fill("#o-tim", "bo phan tiep nhan"); await p.waitForTimeout(400); ok(/Thủ tục hành chính \(\d+\)/.test(await p.locator("main").innerText()), "tìm kiếm chưa trả về thủ tục hành chính");
  await p.goto(U + "#ts-d5"); await p.waitForSelector(".a4"); ok(/Cấp xã số 2/.test(await p.locator(".a4").innerText()) && /Trung tâm Phục vụ hành chính công cấp xã/.test(await p.locator(".a4").innerText()), "phiếu tóm tắt thiếu thủ tục, nơi nộp");
  await p.goto(U + "#du-dieu-kien"); await p.click("[data-wa='tht']"); await p.click("[data-wn='ca-phe']"); ok(/Nộp hồ sơ:[\s\S]*Cấp xã số 2/.test(await p.locator("#w-kq").innerText()), "trợ lý điều kiện thiếu thủ tục nộp hồ sơ");
  // Quy trình nội bộ (Phụ lục II) và hiệu chỉnh theo Nghị quyết
  await p.goto(U + "#tt-t1"); await p.waitForSelector("#quy-trinh-noi-bo");
  ok((await p.locator("#qt-ds .qt").count()) === 9, "cấp tỉnh số 1 phải có 9 bước nội bộ");
  await p.fill("#qt-ngay", "2026-12-14"); await p.waitForTimeout(100);
  ok(/Thứ Hai, 11\/01\/2027/.test(await p.locator("#qt-ds .kq").innerText()), "ngày dự kiến có kết quả cấp tỉnh số 1 phải là 11/01/2027: " + (await p.locator("#qt-ds .kq").innerText()).slice(0, 120));
  ok(/Hạn dự kiến/.test(await p.locator("#qt-ds .qt").first().innerText()), "mỗi bước phải có hạn dự kiến");
  await p.goto(U + "#tt-x1"); await p.waitForSelector("#quy-trinh-noi-bo");
  const tieuBuoc = (await p.locator("#qt-ds .qt-nd > b").allInnerTexts()).join(" | ");
  ok((await p.locator("#qt-ds .qt").count()) === 7 && !/Hội đồng thẩm định/.test(tieuBuoc) && /Cơ quan chủ trì thẩm định/.test(tieuBuoc), "quy trình cấp xã phải dùng cơ quan chủ trì thẩm định thay Hội đồng (theo Nghị quyết)");
  ok(/Cá nhân vay vốn/.test(await p.locator("main").innerText()) && /thủ tục cấp tỉnh số 1/.test(await p.locator("main").innerText()), "cấp xã số 1 phải chỉ còn đối tượng cá nhân và dẫn sang cấp tỉnh số 1");
  await p.goto(U + "#tt-t2"); ok(/khoản 1 Điều 6/.test(await p.locator("main").innerText()) && /khoản 3 Điều 6/.test(await p.locator("main").innerText()), "đối tượng thủ tục sâm phải tách theo khoản");
  await p.goto(U + "#thu-tuc"); await p.click("[data-ttn='vay']");
  ok(/Cấp xã số 1/.test(await p.locator("#tt-kq").innerText()) && (await p.locator("[data-ttd]").count()) === 2, "vay vốn: cá nhân một xã phải ra cấp xã số 1 và có chọn người vay");
  await p.click("[data-ttd='1']"); ok(/Cấp tỉnh số 1/.test(await p.locator("#tt-kq").innerText()) && !/Cấp xã số 1/.test(await p.locator("#tt-kq").innerText()), "doanh nghiệp, hợp tác xã vay: theo Nghị quyết phải ra cấp tỉnh số 1");
  await p.click("[data-ttn='ca-phe']"); ok((await p.locator("[data-ttd]").count()) === 0, "chỉ hiện chọn người vay khi chọn vay vốn");
  await p.click("[data-ttx='1']"); ok(/Bộ phận Một cửa cấp tỉnh/.test(await p.locator("#tt-kq .canh").innerText()), "cà phê, từ 2 xã: phải nêu nơi nộp theo Nghị quyết");
  await p.goto(U + "#luu-y"); ok(/Hội đồng thẩm định/.test(await p.locator("main").innerText()) && /Thẩm quyền Điều 4/.test(await p.locator("main").innerText()), "Lưu ý áp dụng thiếu các mục rà soát mới");
  // Mẫu 04
  await p.goto(U + "#dien-mau"); await p.click("[data-mtab='m4']"); await p.waitForSelector("#m4-raw");
  await p.fill("#m4-raw", "Lò Văn A\t012345678901\tBản Mai\tTái canh 1,5 ha\t12.000.000\nQuàng Thị B\t012345678902\tBản Pom\tChe bóng 2 ha\t8000000"); await p.fill("[data-m4=dm]", "Hợp tác xã Chiềng Mai"); await p.waitForTimeout(150);
  ok(/Đã nhận\s*2\s*hộ/.test(await p.locator("#m4-tong").innerText()) && /20\.000\.000/.test(await p.locator("#m4-tong").innerText()), "Mẫu 04 chưa tính số hộ, tổng kinh phí");
  ok(/Tổng cộng: 2 hộ/.test(await p.locator("#mau-pv").innerText()) && /Hợp tác xã Chiềng Mai/.test(await p.locator("#mau-pv").innerText()), "bản xem trước Mẫu 04 sai");
  const [d4] = await Promise.all([p.waitForEvent("download"), p.click("[data-act=tai-doc]")]);
  const x4 = cz.docZip(fs.readFileSync(await d4.path()), "word/document.xml").toString("utf8"); ok(/Mau-04/.test(d4.suggestedFilename()) && /Tổng cộng: 2 hộ/.test(x4) && /Quàng Thị B/.test(x4) && /gridSpan w:val="5"/.test(x4), "tệp .docx Mẫu 04 thiếu nội dung");
  // Mẫu 03
  await p.click("[data-mtab='m3']"); await p.waitForSelector("[data-m3=so]"); await p.click("[data-m3cs='d7-6']"); await p.fill("[data-m3=tien]", "125340000"); await p.waitForTimeout(150);
  const pv3 = await p.locator("#mau-pv").innerText(); ok(/tàu bay không người lái/.test(pv3) && /Một trăm hai mươi lăm triệu ba trăm bốn mươi nghìn đồng/.test(pv3) && /ỦY BAN NHÂN DÂN/.test(pv3), "Mẫu 03 chưa điền theo chính sách và số tiền bằng chữ");
  await p.click("[data-m3cap='xa']"); ok(/XÃ\/PHƯỜNG/.test(await p.locator("#mau-pv").innerText()), "chọn UBND cấp xã chưa đổi tiêu đề Mẫu 03");
  const [d3] = await Promise.all([p.waitForEvent("download"), p.click("[data-act=tai-doc]")]);
  const x3 = cz.docZip(fs.readFileSync(await d3.path()), "word/document.xml").toString("utf8"); ok(/Mau-03/.test(d3.suggestedFilename()) && /Điều 1\. Hỗ trợ kinh phí cho tổ chức\/cá nhân/.test(x3), "tệp .docx Mẫu 03 thiếu nội dung");

  console.log("8. CSP và lỗi JavaScript");
  ok(csp.length === 0, "vi phạm CSP: " + csp.slice(0, 2).join(" | "));
  ok(loiJs.length === 0, "lỗi JS/console: " + loiJs.slice(0, 3).join(" | "));
  await b.close(); sv.close();
  console.log("\nGiao diện: " + dat + " đạt, " + loi + " lỗi"); process.exit(loi ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
