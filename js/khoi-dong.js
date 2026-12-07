/* Áp giao diện sáng/tối trước khi vẽ để tránh nháy màn hình (tải đồng bộ trong <head>). */
try {
  var g = localStorage.getItem("nq42-theme");
  if (g === "dark" || g === "light") document.documentElement.setAttribute("data-theme", g);
  else if (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) document.documentElement.setAttribute("data-theme", "dark");
} catch (e) {}
try { var co = localStorage.getItem("nq42-co"); if (co === "1" || co === "2") document.documentElement.setAttribute("data-co", co); } catch (e) {}
