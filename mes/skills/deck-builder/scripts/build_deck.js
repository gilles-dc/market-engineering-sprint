#!/usr/bin/env node
/*
 * Builds the investor deck from deck.json and theme.json.
 *
 *   node build_deck.js <folder>            reads <folder>/deck.json and <folder>/theme.json
 *                                          writes <folder>/<deck.file>.pptx
 *
 * Needs pptxgenjs (npm install pptxgenjs). sharp is optional: with it, an SVG logo
 * is turned into a PNG first, which Google Slides imports more reliably.
 * The format of both files is in ../references/deck-spec.md.
 */
const fs = require("fs");
const path = require("path");

const dir = path.resolve(process.argv[2] || ".");
const EACH = process.argv.includes("--each"); // also write render/slide-NN.pptx, one slide each, for Quick Look checks
function need(name) {
  const tries = [name, path.join(dir, "node_modules", name), path.join(process.cwd(), "node_modules", name), path.join(__dirname, "node_modules", name)];
  for (const t of tries) { try { return require(t); } catch (e) { /* next */ } }
  return null;
}
const PptxGenJS = need("pptxgenjs");
if (!PptxGenJS) {
  console.error(`pptxgenjs is missing. Run:  npm install --prefix "${dir}" pptxgenjs   then run this again.`);
  process.exit(2);
}
const sharp = need("sharp");

const deck = JSON.parse(fs.readFileSync(path.join(dir, "deck.json"), "utf8"));
const theme = JSON.parse(fs.readFileSync(path.join(dir, "theme.json"), "utf8"));

// ---------- theme ----------
const hex = (v, d) => String(v || d).replace("#", "").toUpperCase();
const C = theme.colors || {};
const T = {
  bg: hex(C.bg, "FFFFFF"),
  surface: hex(C.surface, "F4F4F5"),
  ink: hex(C.ink, "111111"),
  muted: hex(C.muted, "666666"),
  primary: hex(C.primary, "2F5BEA"),
  primaryText: hex(C.primaryText || C.primary, "2F5BEA"),
  onPrimary: hex(C.onPrimary, "FFFFFF"),
  line: hex(C.line, "DDDDDD"),
  dark: hex(C.dark || C.ink, "111111"),
  onDark: hex(C.onDark, "FFFFFF"),
};
const F = { head: (theme.fonts || {}).head || "Arial", body: (theme.fonts || {}).body || "Arial" };
const MOTIF = theme.motif || "circle";
const TITLE_BG = theme.titleSlide || "light"; // light | dark | primary

function mix(a, b, t) { // a toward b by t (0..1)
  const pa = [0, 2, 4].map(i => parseInt(a.substr(i, 2), 16));
  const pb = [0, 2, 4].map(i => parseInt(b.substr(i, 2), 16));
  return pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("").toUpperCase();
}
const tint = (t) => mix(T.bg, T.primary, t);

// ---------- logo ----------
function imgSize(file) {
  const b = fs.readFileSync(file);
  if (b.slice(1, 4).toString() === "PNG") return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  const s = b.toString("utf8", 0, 4000);
  const vb = s.match(/viewBox=["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/);
  if (vb) return { w: +vb[1], h: +vb[2] };
  if (b[0] === 0xff && b[1] === 0xd8) { // JPEG: scan for SOF
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1], len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xc3) return { w: b.readUInt16BE(i + 7), h: b.readUInt16BE(i + 5) };
      i += 2 + len;
    }
  }
  return { w: 4, h: 1 };
}
async function prepLogo(rel) {
  if (!rel) return null;
  let file = path.resolve(dir, rel);
  if (!fs.existsSync(file)) { console.warn(`logo not found: ${rel}`); return null; }
  if (/\.svg$/i.test(file) && sharp) {
    const out = file.replace(/\.svg$/i, ".png");
    await sharp(file, { density: 300 }).trim().png().toFile(out);
    file = out;
  } else if (/\.png$/i.test(file) && sharp) {
    const out = file.replace(/\.png$/i, "-trim.png");
    try { await sharp(file).trim().png().toFile(out); file = out; } catch (e) { /* keep original */ }
  }
  const s = imgSize(file);
  return { path: file, ratio: s.w / s.h };
}
function addLogo(slide, logo, x, y, h, maxW) {
  if (!logo) return false;
  let w = h * logo.ratio;
  if (maxW && w > maxW) { w = maxW; h = w / logo.ratio; }
  slide.addImage({ path: logo.path, x, y, w, h, altText: `${deck.startup} logo` });
  return true;
}

// ---------- helpers ----------
const W = 10, H = 5.625, M = 0.55;
let num = 0;

function sizeFor(text, steps) { // steps: [[maxChars, pt], ...] ascending
  const n = (text || "").length;
  for (const [max, pt] of steps) if (n <= max) return pt;
  return steps[steps.length - 1][1] - 2;
}
function txt(slide, text, o) {
  if (text === undefined || text === null || text === "") return;
  slide.addText(text, Object.assign({ isTextBox: true, margin: 0, fontFace: F.body, color: T.ink, valign: "top", fit: "shrink" }, o));
}
function eyebrow(slide, text, y = 0.42, color = T.primaryText) {
  txt(slide, (text || "").toUpperCase(), { x: M, y, w: W - 2 * M, h: 0.25, fontSize: 10, bold: true, charSpacing: 2, color });
}
function title(slide, text, o = {}) {
  const fs = o.fontSize || sizeFor(text, [[45, 28], [70, 25], [100, 22], [140, 19]]);
  txt(slide, text, Object.assign({ x: M, y: 0.68, w: W - 2 * M, h: 0.95, fontFace: F.head, bold: true, fontSize: fs, lineSpacingMultiple: 0.95 }, o));
}
function footer(slide, s, logo) {
  if (s.source) txt(slide, s.source, { x: M, y: 4.93, w: W - 2 * M - 0.6, h: 0.3, fontSize: 7, color: T.muted, valign: "bottom" });
  if (!addLogo(slide, logo, M, 5.27, 0.18, 1.3)) {
    txt(slide, deck.startup, { x: M, y: 5.25, w: 3, h: 0.22, fontSize: 8, bold: true, color: T.muted });
  }
  txt(slide, String(num), { x: W - M - 0.5, y: 5.25, w: 0.5, h: 0.22, fontSize: 8, color: T.muted, align: "right" });
}
function notes(slide, s) {
  const parts = [];
  if (s.notes) parts.push(s.notes);
  if (s.sources && s.sources.length) parts.push("Sources:\n" + s.sources.map(x => "- " + x).join("\n"));
  if (parts.length) slide.addNotes(parts.join("\n\n"));
}
function motif(slide, color) {
  if (MOTIF === "circle") {
    slide.addShape("ellipse", { x: W - 2.3, y: H - 2.1, w: 3.4, h: 3.4, fill: { color }, line: { color, width: 0 } });
  } else if (MOTIF === "bar") {
    slide.addShape("rect", { x: 0, y: H - 0.18, w: W, h: 0.18, fill: { color }, line: { color, width: 0 } });
  }
}
// one stat: big value, small label, optional "was" line above
function stat(slide, st, x, y, w, o = {}) {
  const vColor = o.vColor || T.primaryText, lColor = o.lColor || T.ink, big = o.big || 32;
  slide.addShape("line", { x, y, w: Math.min(w, 2.4), h: 0, line: { color: o.rule || T.primary, width: 1.5 } });
  let yy = y + 0.08;
  if (st.was) { txt(slide, st.was, { x, y: yy, w, h: 0.22, fontSize: 9, color: T.muted }); yy += 0.2; }
  else if (o.pad) yy += 0.2; // line up with neighbours that carry a "was" line
  txt(slide, st.value, { x, y: yy, w, h: big / 60, fontFace: F.head, bold: true, fontSize: sizeFor(st.value, [[6, big], [10, big - 6], [16, big - 12]]), color: vColor });
  const lh = (st.label || "").length > 38 * (w / 3) ? 0.42 : 0.24;
  txt(slide, st.label, { x, y: yy + big / 60 + 0.02, w, h: lh, fontSize: 10.5, color: lColor, lineSpacingMultiple: 1.05 });
  return yy + big / 60 + 0.02 + lh; // bottom of the stat
}

// ---------- layouts ----------
const L = {};

L.title = (slide, s, logo, logoDark) => {
  const dark = TITLE_BG !== "light";
  const bg = TITLE_BG === "primary" ? T.primary : TITLE_BG === "dark" ? T.dark : T.bg;
  const fg = TITLE_BG === "primary" ? T.onPrimary : dark ? T.onDark : T.ink;
  slide.background = { color: bg };
  motif(slide, TITLE_BG === "light" ? T.primary : mix(bg, "FFFFFF", 0.12));
  const lg = dark ? (logoDark || null) : logo;
  if (!addLogo(slide, lg, M, 0.5, 0.42, 3.2)) txt(slide, deck.startup, { x: M, y: 0.5, w: 5, h: 0.45, fontFace: F.head, bold: true, fontSize: 22, color: fg });
  eyebrow(slide, s.eyebrow, 1.75, dark ? fg : T.primaryText);
  txt(slide, s.title, { x: M, y: 2.05, w: 7.4, h: 1.9, fontFace: F.head, bold: true, fontSize: sizeFor(s.title, [[60, 34], [100, 29], [150, 25], [200, 22]]), color: fg, lineSpacingMultiple: 0.95 });
  txt(slide, s.sub, { x: M, y: 4.55, w: 6.5, h: 0.5, fontSize: 12, color: dark ? fg : T.muted });
};

L.close = (slide, s, logo, logoDark) => {
  L.title(slide, s, logo, logoDark);
};

L.statement = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow); title(slide, s.title);
  const stats = (s.stats || []).slice(0, 3);
  if (stats.length) {
    txt(slide, s.body, { x: M, y: 1.85, w: 5.3, h: 2.95, fontSize: sizeFor(s.body, [[250, 16], [380, 14.5], [520, 13]]), lineSpacingMultiple: 1.2 });
    let y = 1.85;
    const big = stats.length < 3 ? 32 : stats.some(st => st.was) ? 25 : 28;
    stats.forEach(st => { y = stat(slide, st, 6.35, y, 3.1, { big }) + (stats.length === 3 ? 0.12 : 0.3); });
  } else {
    txt(slide, s.body, { x: M, y: 1.85, w: W - 2 * M, h: 2.9, fontSize: sizeFor(s.body, [[250, 20], [400, 17], [600, 15]]), lineSpacingMultiple: 1.2 });
  }
  footer(slide, s, logo);
};

L.fromto = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow); title(slide, s.title);
  const rows = (s.rows || []).slice(0, 4);
  const top = 1.78, avail = 3.05, gap = 0.07, rh = Math.min(0.78, (avail - 0.3 - gap * (rows.length - 1)) / rows.length);
  const cx = [M, M + 4.35 + 0.15]; const cw = 4.35;
  txt(slide, s.fromLabel || "Today", { x: cx[0], y: top, w: cw, h: 0.24, fontSize: 9.5, bold: true, color: T.muted, charSpacing: 1 });
  txt(slide, s.toLabel || `With ${deck.startup}`, { x: cx[1], y: top, w: cw, h: 0.24, fontSize: 9.5, bold: true, color: T.primaryText, charSpacing: 1 });
  rows.forEach((r, i) => {
    const y = top + 0.3 + i * (rh + gap);
    [[r.fromStat, r.from, T.surface, T.muted], [r.toStat, r.to, tint(0.14), T.primaryText]].forEach(([sv, tx, fill, sc], k) => {
      slide.addShape("rect", { x: cx[k], y, w: cw, h: rh, fill: { color: fill }, line: { color: fill, width: 0 } });
      const sw = sv ? 1.25 : 0;
      if (sv) txt(slide, sv, { x: cx[k] + 0.14, y, w: sw, h: rh, fontFace: F.head, bold: true, fontSize: sizeFor(sv, [[6, 20], [10, 16], [14, 13]]), color: sc, valign: "middle" });
      txt(slide, tx, { x: cx[k] + 0.14 + sw + (sv ? 0.08 : 0), y: y + 0.04, w: cw - sw - 0.32, h: rh - 0.08, fontSize: sizeFor(tx, [[70, 11], [110, 10], [160, 9]]), valign: "middle", lineSpacingMultiple: 1.05 });
    });
    slide.addShape("rightArrow", { x: cx[1] - 0.15, y: y + rh / 2 - 0.09, w: 0.15, h: 0.18, fill: { color: T.primary }, line: { color: T.primary, width: 0 } });
  });
  footer(slide, s, logo);
};

L.list = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow); title(slide, s.title);
  const items = (s.items || []).slice(0, 4);
  const top = 1.8, avail = s.foot ? 2.65 : 3.05, rh = avail / items.length;
  items.forEach((it, i) => {
    const y = top + i * rh;
    slide.addShape("line", { x: M, y, w: W - 2 * M, h: 0, line: { color: T.line, width: 0.75 } });
    txt(slide, it.stat || String(i + 1).padStart(2, "0"), { x: M, y: y + 0.08, w: 1.75, h: rh - 0.12, fontFace: F.head, bold: true, fontSize: sizeFor(it.stat || "01", [[5, 22], [9, 18], [14, 14]]), color: T.primaryText });
    const body = [{ text: it.head || "", options: { bold: true, breakLine: !!it.text } }];
    if (it.text) body.push({ text: it.text, options: { color: T.muted } });
    txt(slide, body, { x: M + 1.9, y: y + 0.08, w: W - 2 * M - 1.9, h: rh - 0.12, fontSize: sizeFor((it.head || "") + (it.text || ""), [[120, 12.5], [190, 11], [260, 10]]), lineSpacingMultiple: 1.1 });
  });
  if (s.foot) txt(slide, s.foot, { x: M, y: top + avail + 0.05, w: W - 2 * M, h: 0.4, fontSize: 10.5, italic: true, color: T.muted });
  footer(slide, s, logo);
};

L.category = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow);
  if (s.title) title(slide, s.title, { fontSize: 18, bold: false, color: T.muted, fontFace: F.body });
  if (s.from) txt(slide, s.from, { x: M, y: 1.85, w: W - 2 * M, h: 0.35, fontSize: 15, color: T.muted, align: "center" });
  txt(slide, s.term, { x: M, y: 2.25, w: W - 2 * M, h: 1.0, fontFace: F.head, bold: true, fontSize: sizeFor(s.term, [[24, 44], [36, 38], [50, 32]]), color: T.primaryText, align: "center", valign: "middle" });
  if (s.next) txt(slide, s.next, { x: M, y: 3.3, w: W - 2 * M, h: 0.35, fontSize: 14, color: T.ink, align: "center" });
  const lad = (s.ladder || []).slice(0, 4);
  if (lad.length) {
    const cw = 2.2, gap = 0.15, total = lad.length * cw + (lad.length - 1) * gap; let x = (W - total) / 2;
    lad.forEach(l => {
      const on = !!l.chosen;
      slide.addShape("roundRect", { x, y: 4.05, w: cw, h: 0.62, rectRadius: 0.08, fill: { color: on ? T.primary : T.surface }, line: { color: on ? T.primary : T.line, width: 0.75 } });
      txt(slide, [{ text: l.words, options: { fontSize: 8, color: on ? T.onPrimary : T.muted, bold: true, breakLine: true } }, { text: l.term, options: { fontSize: 10.5, color: on ? T.onPrimary : T.ink } }],
        { x: x + 0.1, y: 4.08, w: cw - 0.2, h: 0.56, align: "center", valign: "middle" });
      x += cw + gap;
    });
  }
  footer(slide, s, logo);
};

const SYM = { "✓": "primary", "~": "muted", "–": "muted", "-": "muted", "?": "muted" };
L.table = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow); title(slide, s.title);
  const cols = s.cols || [], me = s.me || 0, rows = (s.rows || []).slice(0, 7);
  const labelW = 1.75, cw = (W - 2 * M - labelW) / cols.length;
  const fsz = cols.length > 5 || rows.length > 5 ? 8.5 : 9.5;
  const head = [{ text: "", options: { fill: { color: T.bg } } }].concat(cols.map((c, i) => ({
    text: c, options: { bold: true, color: i === me ? T.onPrimary : T.ink, fill: { color: i === me ? T.primary : T.surface }, fontFace: F.head, fontSize: fsz + 0.5 }
  })));
  const body = rows.map(r => [{ text: r.label, options: { bold: true, color: T.ink, fill: { color: T.bg } } }].concat(
    r.cells.map((c, i) => {
      const v = typeof c === "string" ? c : c.v;
      const first = (v || "").trim().charAt(0);
      const sym = SYM[first];
      const color = sym === "primary" ? T.primaryText : sym === "muted" && (v || "").trim().length <= 2 ? T.muted : T.ink;
      return { text: v, options: { color, fill: { color: i === me ? tint(0.12) : T.bg }, bold: i === me } };
    })));
  slide.addTable([head].concat(body), {
    x: M, y: 1.78, w: W - 2 * M, colW: [labelW].concat(cols.map(() => cw)),
    fontFace: F.body, fontSize: fsz, valign: "middle", margin: [0.04, 0.06, 0.04, 0.06],
    border: { type: "solid", pt: 0.5, color: T.line }, autoPage: false,
  });
  if (s.legend) txt(slide, s.legend, { x: M, y: 4.72, w: W - 2 * M, h: 0.2, fontSize: 7.5, color: T.muted });
  footer(slide, s, logo);
};

L.matrix = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow); title(slide, s.title);
  const px = 0.75, py = 1.95, pw = 4.6, ph = 2.75, cx = px + pw / 2, cy = py + ph / 2;
  const meP = (s.players || []).find(p => p.me);
  if (meP) { // tint the startup's quadrant
    slide.addShape("rect", { x: meP.x >= 0 ? cx : px, y: meP.y >= 0 ? py : cy, w: pw / 2, h: ph / 2, fill: { color: tint(0.12) }, line: { color: tint(0.12), width: 0 } });
  }
  slide.addShape("line", { x: px, y: cy, w: pw, h: 0, line: { color: T.muted, width: 1, beginArrowType: "triangle", endArrowType: "triangle" } });
  slide.addShape("line", { x: cx, y: py, w: 0, h: ph, line: { color: T.muted, width: 1, beginArrowType: "triangle", endArrowType: "triangle" } });
  const al = { fontSize: 8, color: T.muted, lineSpacingMultiple: 1.0 };
  txt(slide, s.x.low, Object.assign({ x: px - 0.2, y: cy + 0.06, w: 1.45, h: 0.45 }, al));
  txt(slide, s.x.high, Object.assign({ x: px + pw - 1.25, y: cy + 0.06, w: 1.45, h: 0.45, align: "right" }, al));
  txt(slide, s.y.high, Object.assign({ x: cx + 0.08, y: py - 0.35, w: 2.4, h: 0.33, valign: "bottom" }, al));
  txt(slide, s.y.low, Object.assign({ x: cx + 0.08, y: py + ph + 0.02, w: 2.4, h: 0.33 }, al));
  (s.players || []).forEach(p => {
    const d = p.me ? 0.2 : 0.13;
    const x = cx + (p.x * pw / 2) * 0.9, y = cy - (p.y * ph / 2) * 0.9;
    slide.addShape("ellipse", { x: x - d / 2, y: y - d / 2, w: d, h: d, fill: { color: p.me ? T.primary : T.ink }, line: { color: T.bg, width: 1 } });
    const right = p.x < 0.55;
    txt(slide, p.short || p.name, { x: right ? x + d / 2 + 0.05 : x - d / 2 - 1.65, y: y - 0.11, w: 1.6, h: 0.22, fontSize: p.me ? 10 : 8.5, bold: !!p.me, color: p.me ? T.primaryText : T.ink, align: right ? "left" : "right", valign: "middle" });
  });
  txt(slide, (s.readLabel || "Where we stand").toUpperCase(), { x: 5.85, y: 1.95, w: 3.6, h: 0.25, fontSize: 9, bold: true, charSpacing: 1.5, color: T.primaryText });
  txt(slide, s.read, { x: 5.85, y: 2.25, w: 3.6, h: 2.45, fontSize: sizeFor(s.read, [[200, 14], [300, 12.5], [420, 11]]), lineSpacingMultiple: 1.15 });
  footer(slide, s, logo);
};

L.usp = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow);
  txt(slide, s.title, { x: M, y: 0.75, w: W - 2 * M, h: 1.7, fontFace: F.head, bold: true, fontSize: sizeFor(s.title, [[90, 28], [140, 24], [190, 21]]), lineSpacingMultiple: 0.98 });
  txt(slide, s.body, { x: M, y: 2.5, w: W - 2 * M, h: 0.95, fontSize: 14, color: T.muted, lineSpacingMultiple: 1.15 });
  const stats = (s.stats || []).slice(0, 3);
  const w = (W - 2 * M - (stats.length - 1) * 0.3) / Math.max(1, stats.length);
  const anyWas = stats.some(st => st.was);
  stats.forEach((st, i) => stat(slide, st, M + i * (w + 0.3), 3.6, w, { big: 26, pad: anyWas && !st.was }));
  footer(slide, s, logo);
};

L.market = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow); title(slide, s.title);
  const c = (s.circles || []).slice(0, 4); // largest first
  const base = 4.85, sizes = c.length === 4 ? [3.0, 2.25, 1.5, 0.8] : [3.0, 2.0, 1.05], cx = 2.35;
  const fills = c.length === 4 ? [tint(0.1), tint(0.22), tint(0.42), T.primary] : [tint(0.12), tint(0.32), T.primary];
  c.forEach((ci, i) => {
    const d = sizes[i];
    slide.addShape("ellipse", { x: cx - d / 2, y: base - d, w: d, h: d, fill: { color: fills[i] }, line: { color: T.bg, width: 1 } });
    const last = i === c.length - 1;
    txt(slide, [{ text: ci.name, options: { fontSize: 8.5, bold: true, breakLine: true } }, { text: ci.value, options: { fontSize: last ? 12 : 14, bold: true, fontFace: F.head } }],
      { x: cx - d / 2, y: last ? base - d + d * 0.18 : base - d + 0.08, w: d, h: last ? d * 0.64 : 0.5, align: "center", valign: last ? "middle" : "top", color: last ? T.onPrimary : T.ink });
  });
  const rx = 4.75, rw = W - M - rx, rh = (s.note ? 2.6 : 3.0) / Math.max(1, c.length);
  c.forEach((ci, i) => {
    const y = 1.85 + i * rh;
    txt(slide, [{ text: `${ci.name}  ${ci.value}`, options: { bold: true, fontFace: F.head, fontSize: 13, color: i === c.length - 1 ? T.primaryText : T.ink, breakLine: true } },
      { text: ci.who || "", options: { fontSize: 10, breakLine: !!ci.sub } },
      ...(ci.sub ? [{ text: ci.sub, options: { fontSize: 9, color: T.muted } }] : [])],
      { x: rx, y, w: rw, h: rh - 0.05, lineSpacingMultiple: 1.08 });
  });
  if (s.note) txt(slide, s.note, { x: rx, y: 1.85 + 3.0 * 0.87, w: rw, h: 0.4, fontSize: 9.5, color: T.muted });
  footer(slide, s, logo);
};

L.bullets = (slide, s, logo) => {
  eyebrow(slide, s.eyebrow); title(slide, s.title);
  const items = (s.items || []).slice(0, 6);
  const runs = [];
  items.forEach((it, i) => {
    const t = typeof it === "string" ? it : it.text;
    runs.push({ text: t, options: { bullet: { indent: 16 }, indentLevel: 0, breakLine: i < items.length - 1, paraSpaceAfter: 8 } });
  });
  txt(slide, runs, { x: M + 0.25, y: 1.85, w: (s.stats && s.stats.length) ? 5.05 : W - 2 * M - 0.25, h: 2.95, fontSize: 14, lineSpacingMultiple: 1.1 });
  let sy = 1.85;
  (s.stats || []).slice(0, 3).forEach(st => { sy = stat(slide, st, 6.35, sy, 3.1, { big: 28 }) + 0.14; });
  footer(slide, s, logo);
};

// ---------- build ----------
async function build(slides, out, logo, logoDark) {
  const pres = new PptxGenJS();
  pres.layout = "LAYOUT_16x9";
  pres.title = `${deck.startup} investor deck`;
  pres.company = (deck.startup || "").replace(/&/g, "&amp;");
  pres.theme = { headFontFace: F.head, bodyFontFace: F.body };
  for (const [n, s] of slides) {
    num = n;
    const slide = pres.addSlide();
    slide.background = { color: T.bg };
    L[s.layout](slide, s, logo, logoDark);
    notes(slide, s);
  }
  await pres.writeFile({ fileName: out });
}
(async () => {
  const logo = await prepLogo(theme.logo);
  const logoDark = await prepLogo(theme.logoOnDark);
  const unknown = [], slides = [];
  for (const s of deck.slides) {
    if (s.skip) continue;
    if (!L[s.layout]) { unknown.push(s.layout); continue; }
    slides.push([slides.length + 1, s]);
  }
  const out = path.join(dir, (deck.file || "investor-deck") + ".pptx");
  await build(slides, out, logo, logoDark);
  console.log(`wrote ${out} (${slides.length} slides)` + (unknown.length ? `; unknown layouts skipped: ${unknown.join(", ")}` : ""));
  if (EACH) {
    const rdir = path.join(dir, "render");
    fs.mkdirSync(rdir, { recursive: true });
    for (const sl of slides) await build([sl], path.join(rdir, `slide-${String(sl[0]).padStart(2, "0")}.pptx`), logo, logoDark);
    console.log(`wrote ${slides.length} one-slide files to ${rdir}`);
  }
  if (!sharp && /\.svg$/i.test(theme.logo || "")) console.log("note: the logo is an SVG; without sharp it goes in as SVG (PowerPoint and Keynote show it; Google Slides may not).");
})().catch(e => { console.error(e); process.exit(1); });
