const http = require("http");

const BASE = "http://localhost:3000";
const seeds = [
  "/",
  "/about",
  "/projects",
  "/skills",
  "/education",
  "/achievements",
  "/experience",
  "/research",
  "/resume",
  "/contact",
  "/projects/esc-q",
  "/projects/fog-shadow",
  "/projects/safeflow",
];

function get(path) {
  return new Promise((resolve) => {
    const req = http.get(BASE + path, { timeout: 15000 }, (res) => {
      let body = "";
      res.on("data", (c) => (body += c));
      res.on("end", () => resolve({ status: res.statusCode, body }));
    });
    req.on("error", () => resolve({ status: 0, body: "" }));
    req.on("timeout", () => {
      req.destroy();
      resolve({ status: 0, body: "" });
    });
  });
}

(async () => {
  const internal = new Set();
  const external = new Set();
  const pages = new Set();

  for (const seed of seeds) {
    const { status, body } = await get(seed);
    if (status !== 200) {
      console.log("SEED FAIL", seed, status);
      continue;
    }
    pages.add(seed);
    const hrefRe = /href="([^"]+)"/g;
    let m;
    while ((m = hrefRe.exec(body))) {
      const href = m[1];
      if (href.startsWith("/")) {
        if (!href.startsWith("/_next") && !href.startsWith("/#")) internal.add(href.split("#")[0] || "/");
      } else if (href.startsWith("http") && !href.includes("localhost")) {
        external.add(href);
      }
    }
  }

  console.log("--- internal links ---");
  for (const path of [...internal].sort()) {
    const { status } = await get(path);
    if (status !== 200) console.log("BROKEN", status, path);
  }
  console.log("internal checked:", internal.size);

  console.log("--- external links ---");
  for (const url of [...external].sort()) {
    const ok = await new Promise((resolve) => {
      const lib = url.startsWith("https") ? require("https") : require("http");
      const r = lib.request(
        url,
        { method: "HEAD", timeout: 15000, headers: { "user-agent": "Mozilla/5.0" } },
        (res) => resolve(res.statusCode),
      );
      r.on("error", () => resolve(0));
      r.on("timeout", () => {
        r.destroy();
        resolve(0);
      });
      r.end();
    });
    console.log(ok, url);
  }
})();
