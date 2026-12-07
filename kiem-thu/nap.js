/* Nạp các tệp JS của ứng dụng vào một ngữ cảnh Node (không cần trình duyệt) để kiểm thử logic thuần. */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const GOC = path.join(__dirname, "..");
function nap() {
  const ctx = { console, TextEncoder, Math, Date, JSON, parseFloat, isFinite, Object, Array, String, RegExp, Number, Set };
  vm.createContext(ctx); ctx.globalThis = ctx;
  for (const f of ["thoi-han", "du-lieu", "nguyen-van", "tthc", "quy-trinh", "loi", "docx"]) vm.runInContext(fs.readFileSync(path.join(GOC, "js", f + ".js"), "utf8"), ctx, { filename: f + ".js" });
  return ctx;
}
module.exports = { nap, GOC };
