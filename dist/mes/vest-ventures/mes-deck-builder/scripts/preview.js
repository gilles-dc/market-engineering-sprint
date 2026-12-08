#!/usr/bin/env node
/*
 * Renders the built deck to slide images and contact sheets, to show the founder in the chat.
 *
 *   node preview.js <folder>        after build_deck.js; reads <folder>/deck.json for the file name
 *
 * Writes <folder>/preview/slide-NN.png (one per slide) and <folder>/preview/deck-N.png
 * (four slides per sheet, numbered). Uses LibreOffice when installed (soffice + pdftoppm),
 * otherwise macOS Quick Look on one-slide copies of the deck (build_deck.js --each).
 * Prints the sheet paths, or what is missing when no renderer is available.
 */
const fs = require("fs");
const path = require("path");
const { execFileSync, spawnSync } = require("child_process");

const dir = path.resolve(process.argv[2] || ".");
const deck = JSON.parse(fs.readFileSync(path.join(dir, "deck.json"), "utf8"));
const pptx = path.join(dir, (deck.file || "investor-deck") + ".pptx");
const out = path.join(dir, "preview");
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

function need(name) {
  for (const t of [name, path.join(dir, "node_modules", name), path.join(process.cwd(), "node_modules", name), path.join(__dirname, "node_modules", name)]) {
    try { return require(t); } catch (e) { /* next */ }
  }
  return null;
}
const has = (cmd) => spawnSync(process.platform === "win32" ? "where" : "which", [cmd]).status === 0;
function soffice() {
  for (const c of ["soffice", "libreoffice"]) if (has(c)) return c;
  const mac = "/Applications/LibreOffice.app/Contents/MacOS/soffice";
  return fs.existsSync(mac) ? mac : null;
}

let rendered = false;
const so = soffice();
if (so && has("pdftoppm")) {
  execFileSync(so, ["--headless", "--convert-to", "pdf", "--outdir", out, pptx], { stdio: "ignore" });
  const pdf = path.join(out, path.basename(pptx).replace(/\.pptx$/, ".pdf"));
  execFileSync("pdftoppm", ["-png", "-r", "110", pdf, path.join(out, "slide")], { stdio: "ignore" });
  fs.rmSync(pdf, { force: true });
  // pdftoppm names them slide-1.png or slide-01.png: normalise to two digits
  for (const f of fs.readdirSync(out)) {
    const m = f.match(/^slide-(\d+)\.png$/);
    if (m) fs.renameSync(path.join(out, f), path.join(out, `slide-${m[1].padStart(2, "0")}.png`));
  }
  rendered = true;
} else if (process.platform === "darwin" && has("qlmanage")) {
  execFileSync("node", [path.join(__dirname, "build_deck.js"), dir, "--each"], { stdio: "ignore" });
  const rdir = path.join(dir, "render");
  const files = fs.readdirSync(rdir).filter(f => /^slide-\d+\.pptx$/.test(f)).sort();
  for (const f of files) {
    spawnSync("qlmanage", ["-t", "-s", "1400", "-o", out, path.join(rdir, f)], { stdio: "ignore" });
    const png = path.join(out, f + ".png");
    if (fs.existsSync(png)) fs.renameSync(png, path.join(out, f.replace(/\.pptx$/, ".png")));
  }
  fs.rmSync(rdir, { recursive: true, force: true });
  rendered = true;
}

const slides = fs.readdirSync(out).filter(f => /^slide-\d+\.png$/.test(f)).sort();
if (!rendered || !slides.length) {
  console.log("no preview: needs LibreOffice (soffice and pdftoppm) or macOS Quick Look. Check the slides in the .pptx itself.");
  process.exit(3);
}

const sharp = need("sharp");
(async () => {
  if (!sharp) {
    console.log("slides:\n" + slides.map(f => path.join(out, f)).join("\n"));
    return;
  }
  const W = 800, H = 450, G = 16, LBL = 26;
  const sheets = [];
  for (let g = 0; g < slides.length; g += 4) {
    const group = slides.slice(g, g + 4);
    const rows = Math.ceil(group.length / 2), cols = group.length > 1 ? 2 : 1;
    const comps = [];
    for (let k = 0; k < group.length; k++) {
      const n = parseInt(group[k].match(/\d+/)[0], 10);
      const x = G + (k % 2) * (W + G), y = G + Math.floor(k / 2) * (H + LBL + G);
      const img = await sharp(path.join(out, group[k])).resize(W, H, { fit: "contain", background: "#ffffff" }).toBuffer();
      const frame = await sharp({ create: { width: W + 2, height: H + 2, channels: 3, background: "#c8c8c8" } }).png().toBuffer();
      const label = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${LBL}"><text x="0" y="19" font-family="Helvetica, Arial, sans-serif" font-size="16" font-weight="700" fill="#333">${n}</text></svg>`);
      comps.push({ input: frame, left: x - 1, top: y + LBL - 1 }, { input: img, left: x, top: y + LBL }, { input: label, left: x, top: y });
    }
    const file = path.join(out, `deck-${g / 4 + 1}.png`);
    await sharp({ create: { width: G + cols * (W + G), height: G + rows * (H + LBL + G), channels: 3, background: "#f2f2f2" } })
      .composite(comps).png().toFile(file);
    sheets.push(file);
  }
  console.log("sheets:\n" + sheets.join("\n"));
})().catch(e => { console.error(e); process.exit(1); });
