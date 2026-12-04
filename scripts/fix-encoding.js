const fs = require("fs");
const path = require("path");

// windows-1252 bytes 0x80-0x9F -> unicode code points
const CP1252_HIGH = {
  0x80: 0x20ac, 0x82: 0x201a, 0x83: 0x0192, 0x84: 0x201e, 0x85: 0x2026,
  0x86: 0x2020, 0x87: 0x2021, 0x88: 0x02c6, 0x89: 0x2030, 0x8a: 0x0160,
  0x8b: 0x2039, 0x8c: 0x0152, 0x8e: 0x017d, 0x91: 0x2018, 0x92: 0x2019,
  0x93: 0x201c, 0x94: 0x201d, 0x95: 0x2022, 0x96: 0x2013, 0x97: 0x2014,
  0x98: 0x02dc, 0x99: 0x2122, 0x9a: 0x0161, 0x9b: 0x203a, 0x9c: 0x0153,
  0x9e: 0x017e, 0x9f: 0x0178,
};
const REVERSE = {};
for (const [byte, code] of Object.entries(CP1252_HIGH)) REVERSE[code] = Number(byte);

const MARKERS = ["Â", "Ã", "â€", "â€™", "â€œ", "â€“", "â€”", "ï»¿"];

function unmangle(text) {
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  const bytes = [];
  for (const ch of text) {
    const c = ch.codePointAt(0);
    if (c <= 0xff) bytes.push(c);
    else if (REVERSE[c] !== undefined) bytes.push(REVERSE[c]);
    else return null;
  }
  const buf = Buffer.from(bytes);
  const decoded = buf.toString("utf8");
  if (decoded.includes("�")) return null;
  return decoded;
}

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git"].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(tsx?|css|json|mjs|md|js)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const root = process.argv[2] || ".";
let fixed = 0;
let review = 0;
for (const file of walk(root)) {
  if (file.endsWith("fix-encoding.js")) continue;
  const original = fs.readFileSync(file, "utf8");
  if (!MARKERS.some((m) => original.includes(m))) continue;
  const repaired = unmangle(original);
  if (!repaired || MARKERS.some((m) => repaired.includes(m))) {
    console.log("REVIEW:", file);
    review++;
    continue;
  }
  fs.writeFileSync(file, repaired, "utf8");
  console.log("fixed:", file);
  fixed++;
}
console.log(`fixed=${fixed} review=${review}`);
