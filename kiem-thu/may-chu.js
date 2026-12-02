/* Máy chủ tĩnh cục bộ: phục vụ thư mục gốc và áp ĐÚNG các tiêu đề trong vercel.json (CSP, cache), để thử như khi chạy thật.
 * Dùng: node kiem-thu/may-chu.js [cổng=8686] */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path");
const GOC = path.join(__dirname, "..");
const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8" };
const CAU_HINH = JSON.parse(fs.readFileSync(path.join(GOC, "vercel.json"), "utf8"));
function tieuDe(url) {
  const h = {};
  for (const r of CAU_HINH.headers || []) { const re = new RegExp("^" + r.source.replace(/\(\.\*\)/g, ".*") + "$"); if (re.test(url)) for (const x of r.headers) h[x.key] = x.value; }
  return h;
}
function tao() {
  return http.createServer((req, res) => {
    let u = decodeURIComponent(req.url.split("?")[0]); if (u === "/") u = "/index.html";
    const f = path.normalize(path.join(GOC, u));
    if (!f.startsWith(GOC) || /\/(\.git|node_modules|kiem-thu|cong-cu)\//.test(f) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { res.writeHead(404); return res.end("404"); }
    res.writeHead(200, Object.assign({ "Content-Type": MIME[path.extname(f)] || "application/octet-stream" }, tieuDe(u)));
    fs.createReadStream(f).pipe(res);
  });
}
if (require.main === module) { const c = +process.argv[2] || 8686; tao().listen(c, () => console.log("http://localhost:" + c + "/")); }
module.exports = { tao };
