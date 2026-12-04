const fs = require("fs");
const files = process.argv.slice(2);
for (const f of files) {
  const s = fs.readFileSync(f, "utf8");
  console.log(f);
  console.log("  BOM:", s.charCodeAt(0) === 0xfeff);
  console.log("  FFFD:", (s.match(/\uFFFD/g) || []).length);
  console.log("  mojibake:", /Â|Ã|â€|ï»/.test(s));
  const i = s.indexOf('eyebrow="01');
  if (i >= 0) console.log("  sample:", JSON.stringify(s.slice(i, i + 30)));
}
