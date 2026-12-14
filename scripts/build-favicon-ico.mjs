import { readFileSync, writeFileSync } from "node:fs";
import { resolve, join } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const entries = [
  { size: 16, buf: readFileSync(join(ROOT, "public", "favicon-16.png")) },
  { size: 32, buf: readFileSync(join(ROOT, "public", "favicon-32.png")) },
];

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(entries.length, 4);

const dir = Buffer.alloc(16 * entries.length);
let offset = 6 + dir.length;
entries.forEach((entry, i) => {
  const at = i * 16;
  dir.writeUInt8(entry.size, at);
  dir.writeUInt8(entry.size, at + 1);
  dir.writeUInt8(0, at + 2);
  dir.writeUInt8(0, at + 3);
  dir.writeUInt16LE(1, at + 4);
  dir.writeUInt16LE(32, at + 6);
  dir.writeUInt32LE(entry.buf.length, at + 8);
  dir.writeUInt32LE(offset, at + 12);
  offset += entry.buf.length;
});

const out = Buffer.concat([header, dir, ...entries.map((e) => e.buf)]);
const dest = join(ROOT, "src", "app", "favicon.ico");
writeFileSync(dest, out);

const back = readFileSync(dest);
const count = back.readUInt16LE(4);
const firstW = back.readUInt8(6);
const firstH = back.readUInt8(7);
const firstOff = back.readUInt32LE(6 + 12);
const isPng = back.subarray(firstOff, firstOff + 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
console.log(`favicon.ico ${back.length}B entries=${count} first=${firstW}x${firstH} pngPayload=${isPng}`);
if (count !== entries.length || !isPng) {
  console.error("FAIL: icon directory or payload invalid");
  process.exit(1);
}
