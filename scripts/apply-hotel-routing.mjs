import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const bundlePath = path.join(root, "assets/index-DHAoFk1x.js");
const mapPath = `${bundlePath}.map`;
const hotelAddress = "Rua das Flores 62, 4050-265 Porto, Portugal";

const oldRuntimeDirections =
  "m=(e,t)=>`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${e}, ${t}, Portugal`)}`";
const newRuntimeDirections =
  "m=(e,t)=>`https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`Rua das Flores 62, 4050-265 Porto, Portugal`)}&destination=${encodeURIComponent(`${e}, ${t}, Portugal`)}&travelmode=walking`";

function updateRuntime(input) {
  let output = input;
  if (output.includes(oldRuntimeDirections)) {
    output = output.replace(oldRuntimeDirections, newRuntimeDirections);
  } else if (!output.includes(newRuntimeDirections)) {
    throw new Error("Runtime directions function not found");
  }

  output = output
    .replace("p=`24 July 2026`", "p=`25 July 2026`")
    .replace("children:`Directions ↗`", "children:`Walk from hotel ↗`")
    .replace("children:`Get directions ↗`", "children:`Walk from hotel ↗`");

  return output;
}

const htmlFiles = [];
function visit(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) visit(fullPath);
    else if (entry.name.endsWith(".html")) htmlFiles.push(fullPath);
  }
}
visit(root);

fs.writeFileSync(
  bundlePath,
  updateRuntime(fs.readFileSync(bundlePath, "utf8")),
);

for (const htmlPath of htmlFiles) {
  const html = fs.readFileSync(htmlPath, "utf8");
  const updated = html.replace(
    /<script>([\s\S]*?)<\/script>/g,
    (whole, script) =>
      script.includes("slug:`mercado-do-bolhao`")
        ? `<script>${updateRuntime(script)}</script>`
        : whole,
  );
  fs.writeFileSync(htmlPath, updated);
}

const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));
const oldSourceDirections = `const directions = (name: string, address: string) =>
  \`https://www.google.com/maps/search/?api=1&query=\${encodeURIComponent(
    \`\${name}, \${address}, Portugal\`,
  )}\`;`;
const newSourceDirections = `const hotelOrigin = ${JSON.stringify(hotelAddress)};

const directions = (name: string, address: string) =>
  \`https://www.google.com/maps/dir/?api=1&origin=\${encodeURIComponent(
    hotelOrigin,
  )}&destination=\${encodeURIComponent(
    \`\${name}, \${address}, Portugal\`,
  )}&travelmode=walking\`;`;

if (map.sourcesContent[11].includes(oldSourceDirections)) {
  map.sourcesContent[11] = map.sourcesContent[11].replace(
    oldSourceDirections,
    newSourceDirections,
  );
} else if (!map.sourcesContent[11].includes("const hotelOrigin =")) {
  throw new Error("Source directions function not found");
}

map.sourcesContent[16] = map.sourcesContent[16].replace(
  ">Directions ↗</a>",
  ">Walk from hotel ↗</a>",
);
map.sourcesContent[17] = map.sourcesContent[17].replace(
  "Get directions ↗",
  "Walk from hotel ↗",
);
fs.writeFileSync(mapPath, JSON.stringify(map));

const swPath = path.join(root, "sw.js");
const sw = fs
  .readFileSync(swPath, "utf8")
  .replace(
    /const CACHE = "porto-field-notes-v\d+";/,
    'const CACHE = "porto-field-notes-v9";',
  );
fs.writeFileSync(swPath, sw);

console.log(`Hotel routing applied from ${hotelAddress}.`);
