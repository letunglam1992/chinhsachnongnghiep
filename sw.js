/* Chạy khi mất mạng: lưu sẵn vỏ ứng dụng; điều hướng ưu tiên mạng (để nhận bản mới), tài nguyên tĩnh dùng bản lưu rồi cập nhật ngầm.
 * Tăng PHIEN_BAN mỗi lần phát hành để xóa bộ nhớ đệm cũ. */
const PHIEN_BAN = "nq42-v22";
const VO = ["./", "index.html", "css/app.css", "manifest.webmanifest",
  "js/khoi-dong.js", "js/thoi-han.js", "js/du-lieu.js", "js/nguyen-van.js", "js/tthc.js", "js/quy-trinh.js", "js/loi.js", "js/docx.js", "js/thu-vien/qrcode.min.js", "js/ung-dung.js",
  "tai-nguyen/icon.svg", "tai-nguyen/icon-192.png", "tai-nguyen/icon-512.png", "tai-nguyen/hero.webp"]
  .concat(["vi", "latin"].flatMap(k => [400, 500, 600, 700].map(w => "tai-nguyen/fonts/be-vietnam-pro-" + k + "-" + w + ".woff2")));
self.addEventListener("install", e => { e.waitUntil(caches.open(PHIEN_BAN).then(c => c.addAll(VO)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== PHIEN_BAN).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const r = e.request; if (r.method !== "GET" || new URL(r.url).origin !== location.origin) return;
  if (r.mode === "navigate") {
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(PHIEN_BAN).then(c => c.put("index.html", cp)); return res; }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(r).then(hit => {
    const mang = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(PHIEN_BAN).then(c => c.put(r, cp)); } return res; }).catch(() => hit);
    return hit || mang;
  }));
});
