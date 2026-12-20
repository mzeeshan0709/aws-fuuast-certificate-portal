const fs = require("node:fs");
const path = require("node:path");

fs.mkdirSync(path.join("dist", "assets"), { recursive: true });
fs.copyFileSync(
  path.join("assets", "favicon.png"),
  path.join("dist", "assets", "favicon.png"),
);
fs.copyFileSync(
  path.join("assets", "favicon.svg"),
  path.join("dist", "assets", "favicon.svg"),
);
fs.copyFileSync(path.join("src", "style.css"), path.join("dist", "style.css"));
fs.copyFileSync(path.join("src", "script.js"), path.join("dist", "script.js"));
fs.copyFileSync(path.join("src", "robots.txt"), path.join("dist", "robots.txt"));
fs.copyFileSync(path.join("src", "sitemap.xml"), path.join("dist", "sitemap.xml"));
