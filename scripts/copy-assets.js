const fs = require("node:fs");
const path = require("node:path");

fs.mkdirSync(path.join("dist", "assets"), { recursive: true });
fs.copyFileSync(
  path.join("assets", "favicon.png"),
  path.join("dist", "assets", "favicon.png"),
);
