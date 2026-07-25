import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const vendorPath = path.join(root, "assets/vendor-ogl-1.0.11.js");
const enhancementPath = path.join(root, "assets/porto-depth.js");

if (!fs.existsSync(vendorPath) || !fs.existsSync(enhancementPath)) {
  throw new Error("Depth enhancement assets are missing.");
}

const htmlFiles = [];
const visit = (directory) => {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) visit(fullPath);
    else if (entry.name.endsWith(".html")) htmlFiles.push(fullPath);
  }
};
visit(root);

let updated = 0;
for (const htmlPath of htmlFiles) {
  let html = fs.readFileSync(htmlPath, "utf8");
  if (html.includes("data-porto-depth")) continue;

  const vendorSrc = path
    .relative(path.dirname(htmlPath), vendorPath)
    .split(path.sep)
    .join("/");
  const enhancementSrc = path
    .relative(path.dirname(htmlPath), enhancementPath)
    .split(path.sep)
    .join("/");
  const scripts = [
    `  <script defer src="${vendorSrc}" data-porto-depth="framework"></script>`,
    `  <script defer src="${enhancementSrc}" data-porto-depth="experience"></script>`,
  ].join("\n");

  if (!html.includes("</body>")) throw new Error(`Missing body end: ${htmlPath}`);
  html = html.replace("</body>", `${scripts}\n  </body>`);
  fs.writeFileSync(htmlPath, html);
  updated += 1;
}

console.log(`Depth layer applied to ${updated} of ${htmlFiles.length} HTML files.`);
