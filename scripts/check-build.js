const fs = require("node:fs");

const html = fs.readFileSync("dist/index.html", "utf8");
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)].filter(
  ([, attributes]) => !/\btype\s*=\s*(["'])application\/ld\+json\1/i.test(attributes),
);

for (const [index, match] of scripts.entries()) {
  try {
    new Function(match[2]);
  } catch (error) {
    console.error(`Script ${index + 1} failed syntax validation: ${error.message}`);
    process.exit(1);
  }
}

console.log(`Build OK: ${html.length} bytes, ${scripts.length} script(s).`);
