const fs = require("fs");
const path = require("path");

const names = {
  "esc-q": "ESC-Q",
  achayapathra: "ACHAYAPATHRA",
  autohub: "AUTOHUB SOLUTIONS",
  "smart-parking": "ESP32 SMART PARKING",
  "clouds-nest": "CLOUDS NEST OOTY",
  "ksb-construction": "KSB CONSTRUCTION",
  "pepsi-scooter": "PEPSI SCOOTER",
};

function svg(label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
  <defs>
    <pattern id="g" width="50" height="50" patternUnits="userSpaceOnUse">
      <path d="M50 0H0V50" fill="none" stroke="#1a2334" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="1200" height="750" fill="#060a16"/>
  <rect width="1200" height="750" fill="url(#g)" opacity="0.5"/>
  <rect x="40" y="40" width="1120" height="670" rx="16" fill="none" stroke="#1a2334" stroke-width="2" stroke-dasharray="10 8"/>
  <text x="600" y="360" text-anchor="middle" font-family="ui-monospace, monospace" font-size="46" letter-spacing="6" fill="#65718a">${label}</text>
  <text x="600" y="420" text-anchor="middle" font-family="ui-sans-serif, sans-serif" font-size="26" fill="#22d3ee">Screenshot pending publication</text>
  <rect x="480" y="470" width="240" height="46" rx="23" fill="#0b111f" stroke="#1a2334"/>
  <text x="600" y="500" text-anchor="middle" font-family="ui-monospace, monospace" font-size="16" letter-spacing="4" fill="#94a1b8">AWAITING ASSET</text>
</svg>
`;
}

for (const [slug, label] of Object.entries(names)) {
  const dir = path.join(__dirname, "..", "public", "images", "projects", slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "placeholder.svg"), svg(label));
  console.log("wrote", slug);
}
