const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const OUT_DIR = path.join(__dirname, "..", "public", "images");
fs.mkdirSync(OUT_DIR, { recursive: true });

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#2c6bff"/>
      <stop offset="100%" stop-color="#22d3ee"/>
    </linearGradient>
    <radialGradient id="glow" cx="85%" cy="10%" r="70%">
      <stop offset="0%" stop-color="#2c6bff" stop-opacity="0.35"/>
      <stop offset="100%" stop-color="#2c6bff" stop-opacity="0"/>
    </radialGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M48 0H0V48" fill="none" stroke="#1a2334" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="#060a16"/>
  <rect width="1200" height="630" fill="url(#grid)" opacity="0.55"/>
  <rect width="1200" height="630" fill="url(#glow)"/>

  <rect x="72" y="72" width="1056" height="486" rx="20" fill="#0b111f" stroke="#1a2334" stroke-width="2"/>

  <text x="118" y="150" font-family="ui-monospace, monospace" font-size="20" letter-spacing="6"
        fill="#22d3ee">SOFTWARE DEVELOPER</text>

  <text x="118" y="256" font-family="ui-sans-serif, system-ui, sans-serif" font-size="84"
        font-weight="700" fill="#e9eef8">Srinivasan U.</text>

  <rect x="118" y="300" width="120" height="4" rx="2" fill="url(#accent)"/>

  <text x="118" y="366" font-family="ui-sans-serif, system-ui, sans-serif" font-size="34"
        fill="#94a1b8">AI &amp; Automation Engineer</text>

  <text x="118" y="452" font-family="ui-monospace, monospace" font-size="20" letter-spacing="3"
        fill="#65718a">TRICHY, TAMIL NADU, INDIA</text>
  <text x="118" y="500" font-family="ui-monospace, monospace" font-size="20" letter-spacing="3"
        fill="#65718a">B.TECH IT · CGPA 8.99 · GRADUATING 2029</text>

  <rect x="920" y="452" width="164" height="52" rx="26" fill="#2c6bff"/>
  <text x="1002" y="485" text-anchor="middle" font-family="ui-sans-serif, system-ui, sans-serif"
        font-size="22" font-weight="600" fill="#ffffff">Portfolio</text>
</svg>`;

async function main() {
  const target = path.join(OUT_DIR, "og-default.png");
  await sharp(Buffer.from(svg)).png({ quality: 90 }).toFile(target);
  console.log("generated:", target);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
