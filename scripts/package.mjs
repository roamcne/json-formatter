import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { zipSync } from "fflate";

const manifest = JSON.parse(readFileSync("dist/manifest.json", "utf8"));
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
if (manifest.version !== pkg.version) {
  throw new Error("Match the versions in package.json and public/manifest.json before packaging.");
}

// Ship only the extension's runtime files and license notices.
const paths = [
  "manifest.json",
  "LICENSE",
  "jsonc-parser.LICENSE.md",
  ...Object.values(manifest.icons),
  ...manifest.content_scripts.flatMap(({ js, css }) => [...js, ...css]),
];
const files = Object.create(null);
for (const path of paths) {
  if (!/^(?:icons\/\d+\.png|manifest\.json|viewer\.(js|css)|LICENSE|jsonc-parser\.LICENSE\.md)$/.test(path)) {
    throw new Error("Unexpected extension asset: " + path);
  }
  files[path] = readFileSync("dist/" + path);
}

mkdirSync("release", { recursive: true });
const filename = "release/json-formatter-" + manifest.version + ".zip";
// Keep the same inputs byte-identical across rebuilds.
writeFileSync(filename, zipSync(files, { level: 9, mtime: new Date(2000, 0, 1) }));
console.log("Packaged " + filename);
