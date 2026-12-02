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
  const ds = await p.evaluate(() => CS.map(c => "cs-" + c.id)), tuyen = ["tong-quan", "chinh-sach", "ho-so", "quy-trinh", "cong-cu", "van-ban", "dien-mau", "luu-y", "gioi-thieu", "tim-kiem"].concat(ds);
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

  console.log("8. CSP và lỗi JavaScript");
  ok(csp.length === 0, "vi phạm CSP: " + csp.slice(0, 2).join(" | "));
  ok(loiJs.length === 0, "lỗi JS/console: " + loiJs.slice(0, 3).join(" | "));
  await b.close(); sv.close();
  console.log("\nGiao diện: " + dat + " đạt, " + loi + " lỗi"); process.exit(loi ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
