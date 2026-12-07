/* Xuất tệp Word thật (.docx, Office Open XML) không cần thư viện ngoài: tự ghép gói ZIP (lưu không nén) và document.xml.
 * Đầu vào là các khối do mauKhoi() dựng (xem loi.js). Không phụ thuộc giao diện. */
var CRC_BANG = (function () { var t = [], c, n, k; for (n = 0; n < 256; n++) { c = n; for (k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(u8) { var c = 0xFFFFFFFF; for (var i = 0; i < u8.length; i++) c = CRC_BANG[(c ^ u8[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function zipLuu(files) {
  var enc = new TextEncoder(), parts = [], cen = [], off = 0;
  var u16 = function (v) { return [v & 255, (v >>> 8) & 255]; }, u32 = function (v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; };
  var TIME = 0, DATE = (46 << 9) | (1 << 5) | 1; // 01/01/2026
  files.forEach(function (f) {
    var name = enc.encode(f.name), data = typeof f.data === "string" ? enc.encode(f.data) : f.data, crc = crc32(data);
    var lh = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(TIME), u16(DATE), u32(crc), u32(data.length), u32(data.length), u16(name.length), u16(0));
    parts.push(new Uint8Array(lh), name, data);
    cen.push({ name: name, crc: crc, size: data.length, off: off }); off += lh.length + name.length + data.length;
  });
  var cdStart = off, cdParts = [];
  cen.forEach(function (c) {
    var h = [].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(TIME), u16(DATE), u32(c.crc), u32(c.size), u32(c.size), u16(c.name.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(c.off));
    cdParts.push(new Uint8Array(h), c.name); off += h.length + c.name.length;
  });
  var eocd = new Uint8Array([].concat(u32(0x06054b50), u16(0), u16(0), u16(cen.length), u16(cen.length), u32(off - cdStart), u32(cdStart), u16(0)));
  var all = parts.concat(cdParts, [eocd]), tong = 0; all.forEach(function (a) { tong += a.length; });
  var out = new Uint8Array(tong), p = 0; all.forEach(function (a) { out.set(a, p); p += a.length; }); return out;
}
function xmlEsc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function docxRun(text, f, sz) {
  return "<w:r><w:rPr>" + (/b/.test(f) ? "<w:b/>" : "") + (/i/.test(f) ? "<w:i/>" : "") + (sz ? '<w:sz w:val="' + sz + '"/>' : "") + '</w:rPr><w:t xml:space="preserve">' + xmlEsc(text) + "</w:t></w:r>";
}
function docxDoan(k) {
  var sz = k.to ? k.to * 2 : 0;
  var body = k.d.map(function (dong, i) { return (i ? "<w:r><w:br/></w:r>" : "") + dong.map(function (r) { return docxRun(r[0], r[1], sz); }).join(""); }).join("");
  return '<w:p><w:pPr><w:spacing w:after="120" w:line="300" w:lineRule="auto"/><w:jc w:val="' + (k.al || "left") + '"/></w:pPr>' + body + "</w:p>";
}
function docxBang(k) {
  var W = k.w || [750, 2350, 850, 1100, 1500, 1300, 1550], span = k.span || 6, sau = k.sau || 0, al = k.al || ["center", "left", "left", "right", "right", "right", "right"];
  var tc = function (t, w, b, a) { return '<w:tc><w:tcPr><w:tcW w:w="' + w + '" w:type="dxa"/></w:tcPr><w:p><w:pPr><w:spacing w:after="0"/><w:jc w:val="' + (a || "left") + '"/></w:pPr>' + docxRun(t, b ? "b" : "", 24) + "</w:p></w:tc>"; };
  var bd = ["top", "left", "bottom", "right", "insideH", "insideV"].map(function (s) { return "<w:" + s + ' w:val="single" w:sz="4" w:space="0" w:color="000000"/>'; }).join("");
  var rows = '<w:tr><w:trPr><w:tblHeader/></w:trPr>' + k.dau.map(function (t, i) { return tc(t, W[i], true, "center"); }).join("") + "</w:tr>";
  k.hang.forEach(function (r) { rows += '<w:tr><w:trPr><w:cantSplit/></w:trPr>' + r.map(function (t, i) { return tc(t, W[i], false, al[i]); }).join("") + "</w:tr>"; });
  var wk = W.slice(0, span).reduce(function (a, b) { return a + b; }, 0);
  rows += "<w:tr>" + '<w:tc><w:tcPr><w:tcW w:w="' + wk + '" w:type="dxa"/><w:gridSpan w:val="' + span + '"/></w:tcPr><w:p><w:pPr><w:spacing w:after="0"/><w:jc w:val="center"/></w:pPr>' + docxRun(k.chan[0], "b", 24) + "</w:p></w:tc>" + tc(k.chan[1], W[span], true, "right") + (sau ? tc("", W[span + 1]) : "") + "</w:tr>";
  return '<w:tbl><w:tblPr><w:tblW w:w="' + W.reduce(function (a, b) { return a + b; }, 0) + '" w:type="dxa"/><w:tblBorders>' + bd + '</w:tblBorders><w:tblLayout w:type="fixed"/><w:tblCellMar><w:left w:w="80" w:type="dxa"/><w:right w:w="80" w:type="dxa"/></w:tblCellMar></w:tblPr><w:tblGrid>' + W.map(function (w) { return '<w:gridCol w:w="' + w + '"/>'; }).join("") + "</w:tblGrid>" + rows + "</w:tbl><w:p/>";
}
function taoDocx(khoi) {
  var NS = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"';
  var thanDoc = khoi.map(function (k) { return k.k === "bang" ? docxBang(k) : (k.k === "ngat" ? '<w:p><w:r><w:br w:type="page"/></w:r></w:p>' : docxDoan(k)); }).join("");
  var doc = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document ' + NS + "><w:body>" + thanDoc + '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1134" w:right="1134" w:bottom="1134" w:left="1701" w:header="709" w:footer="709" w:gutter="0"/></w:sectPr></w:body></w:document>';
  var styles = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:styles ' + NS + '><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:eastAsia="Times New Roman" w:cs="Times New Roman"/><w:sz w:val="28"/><w:szCs w:val="28"/><w:lang w:val="vi-VN"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style></w:styles>';
  var ct = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/><Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/></Types>';
  var rels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>';
  var drels = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
  return zipLuu([{ name: "[Content_Types].xml", data: ct }, { name: "_rels/.rels", data: rels }, { name: "word/document.xml", data: doc }, { name: "word/styles.xml", data: styles }, { name: "word/_rels/document.xml.rels", data: drels }]);
}
