/**
 * generate-brand-sprite.mjs — the Faris portrait mark.
 *
 * One source of truth (the two grids below) renders every output:
 *   public/brand/faris-day-32.png     navbar, day
 *   public/brand/faris-night-32.png   navbar, night
 *   public/brand/faris-day-blink-32.png     blink frame, day
 *   public/brand/faris-night-blink-32.png   blink frame, night
 *   public/favicon.svg      static, with a prefers-color-scheme dark variant
 *   public/favicon-16.png   from the 16 grid
 *   public/favicon-32.png   from the 32 grid
 *   public/apple-touch-icon-180.png  solid sky, no rounded corners
 *   public/icon-192.png     from the 32 grid
 *   public/icon-512.png     from the 32 grid
 *
 * Zero new dependencies: Chrome (headless) rasterises the same SVG the
 * browser will.
 *
 * Usage: node scripts/generate-brand-sprite.mjs
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, join } from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";

const ROOT = resolve(import.meta.dirname, "..");
const PUBLIC = join(ROOT, "public");
const BRAND = join(PUBLIC, "brand");
const TEMP = "C:\\Users\\FARIS\\AppData\\Local\\Temp\\opencode";
const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PROFILE = join(TEMP, "chrome-profile-brand");

// ── Palette. Same keys in both themes; only the values change. ──
const DAY = {
  y: "#61bdff", // sky
  l: "#dff3ff", // cloud
  u: "#ffe08a", // sun
  k: "#2b211b", // hair
  K: "#4a372c", // hair highlight
  s: "#f0c49f", // skin
  t: "#d29a76", // skin shadow / closed lid
  e: "#241a16", // eye
  m: "#b95c50", // mouth
  c: "#f2ead9", // shirt
  b: "#b3a891", // placket
};
const NIGHT = {
  y: "#202953",
  l: "#2c3a6b",
  u: "#e8eefc", // moon
  k: "#150f0c",
  K: "#2b2119",
  s: "#cf9f7d",
  t: "#a87b5d",
  e: "#100b09",
  m: "#94504a",
  c: "#aab4c6",
  b: "#7c8798",
};
const DARK_THEME = { ...NIGHT, u: "#e8eefc" };

// ── Grids as run-length rows: [char, count][]. Sum must equal the width. ──
const G32 = [
  [["y", 32]],
  [["y", 32]],
  [["y", 23], ["u", 4], ["y", 5]],
  [["y", 23], ["u", 4], ["y", 5]],
  [["y", 4], ["l", 3], ["y", 5], ["k", 3], ["y", 8], ["u", 4], ["y", 5]],
  [["y", 4], ["l", 3], ["y", 4], ["k", 5], ["y", 7], ["u", 4], ["y", 5]],
  [["y", 11], ["k", 10], ["y", 11]],
  [["y", 10], ["k", 12], ["y", 10]],
  [["y", 9], ["k", 14], ["y", 9]],
  [["y", 9], ["k", 14], ["y", 9]],
  [["y", 9], ["k", 14], ["y", 9]],
  [["y", 9], ["k", 3], ["s", 4], ["k", 6], ["y", 10]],
  [["y", 8], ["k", 2], ["s", 6], ["k", 6], ["y", 10]],
  [["y", 8], ["k", 2], ["s", 10], ["k", 2], ["y", 10]],
  [["y", 8], ["k", 2], ["s", 2], ["t", 2], ["s", 4], ["t", 2], ["s", 2], ["k", 2], ["y", 8]],
  [["y", 8], ["k", 2], ["s", 2], ["e", 2], ["s", 4], ["e", 2], ["s", 2], ["k", 2], ["y", 8]],
  [["y", 7], ["s", 1], ["k", 2], ["s", 12], ["k", 2], ["s", 1], ["y", 7]],
  [["y", 7], ["s", 1], ["k", 2], ["s", 12], ["k", 2], ["s", 1], ["y", 7]],
  [["y", 8], ["k", 2], ["s", 2], ["t", 1], ["m", 2], ["t", 1], ["s", 6], ["k", 2], ["y", 8]],
  [["y", 8], ["k", 2], ["s", 12], ["k", 2], ["y", 8]],
  [["y", 9], ["k", 1], ["s", 12], ["k", 1], ["y", 9]],
  [["y", 10], ["s", 12], ["y", 10]],
  [["y", 11], ["s", 10], ["y", 11]],
  [["y", 11], ["t", 10], ["y", 11]],
  [["y", 11], ["t", 8], ["y", 13]],
  [["y", 9], ["c", 6], ["b", 2], ["c", 6], ["y", 9]],
  [["y", 7], ["c", 8], ["b", 2], ["c", 8], ["y", 7]],
  [["y", 5], ["c", 22], ["y", 5]],
  [["y", 4], ["c", 24], ["y", 4]],
  [["y", 4], ["c", 24], ["y", 4]],
  [["y", 4], ["c", 24], ["y", 4]],
  [["y", 4], ["c", 24], ["y", 4]],
];

const G16 = [
  [["y", 16]],
  [["y", 10], ["u", 2], ["y", 4]],
  [["y", 10], ["u", 2], ["y", 4]],
  [["y", 5], ["k", 6], ["y", 5]],
  [["y", 4], ["k", 8], ["y", 4]],
  [["y", 4], ["k", 2], ["s", 4], ["k", 2], ["y", 4]],
  [["y", 4], ["k", 2], ["s", 4], ["k", 2], ["y", 4]],
  [["y", 4], ["k", 1], ["s", 1], ["e", 1], ["s", 2], ["e", 1], ["s", 1], ["k", 1], ["y", 4]],
  [["y", 4], ["k", 1], ["s", 6], ["k", 1], ["y", 4]],
  [["y", 4], ["k", 1], ["s", 2], ["m", 2], ["s", 2], ["k", 1], ["y", 4]],
  [["y", 5], ["s", 6], ["y", 5]],
  [["y", 5], ["s", 4], ["y", 7]],
  [["y", 4], ["c", 8], ["y", 4]],
  [["y", 2], ["c", 12], ["y", 2]],
  [["y", 1], ["c", 14], ["y", 1]],
  [["y", 1], ["c", 14], ["y", 1]],
];

const W32 = 32;
const W16 = 16;

function expand(grid, width, label) {
  if (grid.length !== width) fail(`${label}: ${grid.length} rows, expected ${width}`);
  return grid.map((runs, y) => {
    const total = runs.reduce((n, [, c]) => n + c, 0);
    if (total !== width) fail(`${label} row ${y}: sums to ${total}, expected ${width}`);
    return runs.map(([ch, n]) => ch.repeat(n)).join("");
  });
}

function fail(msg) {
  console.error("✗ " + msg);
  process.exit(1);
}
const sha256 = (b) => createHash("sha256").update(b).digest("hex");

const rows32 = expand(G32, W32, "G32");
const rows16 = expand(G16, W16, "G16");

// ── Blink frame: the eyes vanish into skin, everything else identical. ──
// A closed lid drawn as a dark line reads the same as an open eye at 32px;
// dropping the eyes to skin is the only frame change that reads as a blink.
function blinkRows(rows) {
  return rows.map((row) => row.replace(/e/g, "s"));
}

// ── SVG builder (horizontal run merge, optional rounded clip) ──
function rectsFor(rows, pal) {
  const out = [];
  for (let y = 0; y < rows.length; y++) {
    const row = rows[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      if (ch === ".") {
        x++;
        continue;
      }
      const fill = pal[ch];
      if (!fill) fail(`no fill for '${ch}'`);
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      out.push(`<rect x="${x}" y="${y}" width="${end - x}" height="1" fill="${fill}"/>`);
      x = end;
    }
  }
  return out.join("");
}

function svgFor(rows, pal, { out, rounded = true, transparent = true } = {}) {
  const size = rows.length;
  // The viewBox stays on the grid; width/height carry the output size, so a
  // 32px grid can be rasterised at 180/192/512 without a 32px inset.
  const px = out ?? size;
  const body = rectsFor(rows, pal);
  const bg = transparent ? "" : `<rect x="0" y="0" width="${size}" height="${size}" fill="${pal.y}"/>`;
  const radius = size === 32 ? 6 : size === 16 ? 3 : 0;
  const clip =
    rounded && radius > 0
      ? `<defs><clipPath id="r"><rect x="0" y="0" width="${size}" height="${size}" rx="${radius}" ry="${radius}"/></clipPath></defs><g clip-path="url(#r)">${bg}${body}</g>`
      : `${bg}<g>${body}</g>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${px}" height="${px}" shape-rendering="crispEdges">${clip}</svg>`;
}

// ── Chrome screenshot of a page holding one SVG at exact pixel size ──
function shot(name, svg, size, solid) {
  mkdirSync(TEMP, { recursive: true });
  mkdirSync(BRAND, { recursive: true });
  const page = join(TEMP, `brand-${name}.html`);
  writeFileSync(
    page,
    `<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0}html,body{overflow:hidden}svg{display:block}</style></head><body>${svg}</body></html>`,
    "utf-8"
  );
  const out = name.startsWith("favicon") || name.startsWith("icon") || name.startsWith("apple")
    ? join(PUBLIC, name)
    : join(BRAND, name);
  execFileSync(
    CHROME,
    [
      "--headless=new",
      "--disable-gpu",
      "--hide-scrollbars",
      `--user-data-dir=${PROFILE}`,
      "--force-device-scale-factor=1",
      solid ? "--default-background-color=0C0D0EFF" : "--default-background-color=00000000",
      `--screenshot=${out}`,
      `--window-size=${size},${size}`,
      `file:///${page.replace(/\\/g, "/")}`,
    ],
    { timeout: 60000, stdio: ["ignore", "ignore", "pipe"], windowsHide: true }
  );
  const buf = readFileSync(out);
  if (buf.subarray(12, 16).toString("ascii") !== "IHDR") fail(name + ": first chunk not IHDR");
  const w = buf.readUInt32BE(16);
  const h = buf.readUInt32BE(20);
  if (w !== size || h !== size) fail(`${name}: ${w}x${h}, expected ${size}x${size}`);
  console.log(`  ${name.padEnd(30)} ${w}x${h}  ${String(buf.length).padStart(6)}B  ${sha256(buf).slice(0, 12)}`);
}

if (!existsSync(CHROME)) fail("Chrome not found: " + CHROME);

console.log("=== generate-brand-sprite.mjs ===");
console.log(`grids: 32x32 (${W32} cols) and 16x16 (${W16} cols) — validated`);

const day32 = svgFor(rows32, DAY);
const night32 = svgFor(rows32, NIGHT);
const dayBlink = svgFor(blinkRows(rows32), DAY);
const nightBlink = svgFor(blinkRows(rows32), NIGHT);

console.log("\n-- navbar marks (32px, transparent, rounded) --");
shot("faris-day-32.png", day32, 32, false);
shot("faris-night-32.png", night32, 32, false);
shot("faris-day-blink-32.png", dayBlink, 32, false);
shot("faris-night-blink-32.png", nightBlink, 32, false);

console.log("\n-- favicons --");
shot("favicon-16.png", svgFor(rows16, DAY, { out: 16 }), 16, false);
shot("favicon-32.png", day32, 32, false);
shot("apple-touch-icon-180.png", svgFor(rows32, DAY, { out: 180, rounded: false, transparent: false }), 180, true);
shot("icon-192.png", svgFor(rows32, DAY, { out: 192 }), 192, false);
shot("icon-512.png", svgFor(rows32, DAY, { out: 512 }), 512, false);

// ── favicon.svg: same rects, classes resolved by prefers-color-scheme ──
function svgThemed() {
  const out = [];
  for (let y = 0; y < rows32.length; y++) {
    const row = rows32[y];
    let x = 0;
    while (x < row.length) {
      const ch = row[x];
      let end = x + 1;
      while (end < row.length && row[end] === ch) end++;
      if (ch !== ".") out.push(`<rect class="${ch}" x="${x}" y="${y}" width="${end - x}" height="1"/>`);
      x = end;
    }
  }
  const light = Object.keys(DAY).map((k) => `.${k}{fill:${DAY[k]}}`).join("");
  const dark = Object.keys(DAY).map((k) => `.${k}{fill:${DARK_THEME[k]}}`).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" shape-rendering="crispEdges"><defs><clipPath id="r"><rect x="0" y="0" width="32" height="32" rx="6" ry="6"/></clipPath><style>${light}@media (prefers-color-scheme:dark){${dark}}</style></defs><g clip-path="url(#r)">${out.join("")}</g></svg>\n`;
}

const svgText = svgThemed();
const svgPath = join(PUBLIC, "favicon.svg");
writeFileSync(svgPath, svgText, "utf-8");
const svgBuf = readFileSync(svgPath);
if (svgBuf.toString("utf-8").includes("<text")) fail("favicon.svg must not contain text");
console.log(`\n  ${"favicon.svg".padEnd(30)} —       ${String(svgBuf.length).padStart(6)}B  ${sha256(svgBuf).slice(0, 12)}`);

console.log("\n=== OK — all marks verified at exact dimensions ===");
