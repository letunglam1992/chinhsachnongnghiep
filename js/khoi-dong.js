/* Áp giao diện sáng/tối trước khi vẽ để tránh nháy màn hình (tải đồng bộ trong <head>). */
try {
  var g = localStorage.getItem("nq42-theme");
  if (g === "dark" || g === "light") document.documentElement.setAttribute("data-theme", g);
  else if (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.setAttribute("data-theme", "dark");
} catch (e) {}
