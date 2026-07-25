import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const bundlePath = path.join(root, "assets/index-DHAoFk1x.js");
const mapPath = `${bundlePath}.map`;
const today = "25 July 2026";
const isoDate = "2026-07-25";

const additions = [
  {
    slug: "candelabro",
    name: "Candelabro",
    category: "Bars",
    summary:
      "A former second-hand bookshop turned enduring neighborhood bar for Portuguese wine, gin, conversation and the occasional cultural event.",
    neighborhood: "Baixa",
    address: "Rua da Conceição 3, 4050-215 Porto",
    coordinates: { lat: 41.1499342, lng: -8.6131721 },
    why:
      "Books still line the room, the pavement fills after work and the atmosphere feels lived-in rather than styled for a one-night visit.",
    bestTime: "After work or from 21:00 for a livelier room",
    duration: "60–120 min",
    price: "€€",
    reservation: "Walk-in",
    accessibility:
      "Compact historic premises and a busy pavement terrace; confirm the entrance threshold and toilet access directly.",
    officialUrl: "https://visitporto.travel/en-GB/poi/5cd04b45f979e000018e5a72",
    source: "Visit Porto — official tourism listing",
    tags: ["bars", "wine", "books", "local-classic", "evening", "solo"],
    rating: 4.5,
  },
  {
    slug: "mirajazz",
    name: "Mirajazz",
    category: "Bars",
    summary:
      "A Miragaia rooftop for Portuguese wine, petiscos, jazz and a broad, unhurried view across the Douro.",
    neighborhood: "Miragaia",
    address: "Escadas do Caminho Novo 11, 4050-554 Porto",
    coordinates: { lat: 41.1416835, lng: -8.6180975 },
    why:
      "The river panorama is matched by a genuinely relaxed musical identity, making it a good sunset stop that does not depend on spectacle alone.",
    bestTime: "Late afternoon through sunset",
    duration: "75–150 min",
    price: "€€",
    reservation: "Recommended for sunset and live-music sessions",
    accessibility:
      "The address is reached by steep streets and stairs; contact Mirajazz before visiting for the most suitable route.",
    officialUrl: "https://mirajazz.pt/?lang=en",
    source: "Mirajazz — official site",
    tags: ["bars", "wine", "jazz", "views", "sunset", "romantic"],
    rating: 4.5,
  },
  {
    slug: "catraio",
    name: "Catraio Craft Beer Shop & Bar",
    category: "Bars",
    summary:
      "Porto’s specialist craft-beer shop and bar, with rotating taps and hand-picked Portuguese and international bottles.",
    neighborhood: "Cedofeita",
    address: "Rua de Cedofeita 256, 4050-174 Porto",
    coordinates: { lat: 41.1511077, lng: -8.6172992 },
    why:
      "It gives beer the same guided attention that Porto’s best wine bars give a bottle, while the garden keeps a tasting session informal.",
    bestTime: "Late afternoon before the evening crowd",
    duration: "60–120 min",
    price: "€€",
    reservation: "Walk-in",
    accessibility:
      "Street-facing shop and bar in a historic building; contact the venue to confirm garden and toilet access.",
    officialUrl: "https://catraio.pt/en/contact-us",
    source: "Catraio — official site",
    tags: ["bars", "craft-beer", "garden", "local-producers", "evening"],
    rating: 4.5,
  },
  {
    slug: "terraplana",
    name: "Terraplana Café",
    category: "Bars",
    summary:
      "A laid-back Bonfim bar pairing pizzas with signature drinks, well-made classics, sours, mocktails and late-weekend energy.",
    neighborhood: "Bonfim",
    address: "Avenida Rodrigues de Freitas 287, 4000-421 Porto",
    coordinates: { lat: 41.1455781, lng: -8.6013182 },
    why:
      "It is an easy all-evening address: serious enough about cocktails to reward curiosity, but relaxed enough for pizza and a second round.",
    bestTime: "19:00–22:00; later on Friday and Saturday",
    duration: "90–180 min",
    price: "€€",
    reservation: "Walk-in; contact ahead for groups",
    accessibility:
      "Broad avenue approach; confirm the entrance threshold, seating and adapted toilet details directly.",
    officialUrl: "https://www.terraplanacafe.com/",
    source: "Terraplana Café — official site",
    tags: ["bars", "cocktails", "pizza", "mocktails", "evening", "groups"],
    rating: 4.5,
  },
  {
    slug: "churchills-1982-bar",
    name: "Churchill’s 1982 Bar",
    category: "Bars",
    summary:
      "A seasonal garden above the Gaia lodges for Port-inspired cocktails, wines by the glass and a green-framed river view.",
    neighborhood: "Vila Nova de Gaia",
    address: "Rua da Fonte Nova 5, 4400-156 Vila Nova de Gaia",
    coordinates: { lat: 41.1385266, lng: -8.6219282 },
    why:
      "It places modern Port cocktails inside a working house’s garden, giving the fortified wine a fresher context than a formal tasting room.",
    bestTime: "A sunny afternoon; confirm the current seasonal schedule",
    duration: "75–150 min",
    price: "€€€",
    reservation: "Recommended in summer and for groups",
    accessibility:
      "Uphill approach through the lodge district and outdoor garden surfaces; ask Churchill’s about the best step-free route.",
    officialUrl: "https://drinkchurchills.com/pages/churchills-1982-bar",
    source: "Churchill’s — official site",
    tags: ["bars", "port", "cocktails", "garden", "views", "seasonal"],
    rating: 4.0,
    caution:
      "This is a seasonal outdoor bar. Verify the current opening period, weather arrangements and reservation availability before crossing to Gaia.",
  },
  {
    slug: "genuino",
    name: "Genuíno",
    category: "Bars",
    summary:
      "A compact natural-wine bar with an affectionate weekly-changing menu and bottles from small Portuguese and international producers.",
    neighborhood: "Cedofeita",
    address: "Rua de Miguel Bombarda 78 R/C, 4050-377 Porto",
    coordinates: { lat: 41.150113, lng: -8.6178708 },
    why:
      "The food is more than accompaniment and the short by-the-glass selection invites a useful conversation rather than a long label hunt.",
    bestTime: "Early evening; check the weekly food menu first",
    duration: "90–150 min",
    price: "€€",
    reservation: "Recommended for dinner",
    accessibility:
      "Small historic storefront; contact the venue to confirm threshold, table spacing and toilet access.",
    officialUrl: "https://www.instagram.com/genuino.porto/",
    source: "Genuíno — official Instagram",
    tags: ["bars", "natural-wine", "food", "local-producers", "evening"],
    rating: 4.5,
  },
  {
    slug: "taberna-dos-mercadores",
    name: "Taberna dos Mercadores",
    category: "Food",
    summary:
      "An eight-table Ribeira taberna for traditional Portuguese seafood, salt-baked fish, octopus and generous northern cooking.",
    neighborhood: "Ribeira",
    address: "Rua dos Mercadores 36–38, 4050-373 Porto",
    coordinates: { lat: 41.1413553, lng: -8.6129667 },
    why:
      "The tiny room and direct cooking make this feel personal even in Porto’s busiest quarter; the seafood rice rewards sharing.",
    bestTime: "First lunch seating or a reserved dinner",
    duration: "90–150 min",
    price: "€€€",
    reservation: "Essential; walk-in queues can be long",
    accessibility:
      "Very small room on a narrow, sloped historic lane; discuss entrance, table clearance and toilet access when booking.",
    officialUrl: "https://tabernadosmercadores.com/",
    source: "Taberna dos Mercadores — official site",
    tags: ["food", "portuguese", "seafood", "local-classic", "reservations"],
    rating: 4.5,
  },
  {
    slug: "adega-sao-nicolau",
    name: "Adega São Nicolau",
    category: "Food",
    summary:
      "A small Ribeira dining room serving assured Portuguese classics, with a handful of terrace tables looking toward the Douro.",
    neighborhood: "Ribeira",
    address: "Rua de São Nicolau 1, 4050-561 Porto",
    coordinates: { lat: 41.1404291, lng: -8.6148874 },
    why:
      "It is a dependable traditional table in a heavily visited district, especially for octopus rice, bacalhau and northern meat dishes.",
    bestTime: "Weekday lunch or an early reserved dinner",
    duration: "90–150 min",
    price: "€€",
    reservation: "Recommended",
    accessibility:
      "Cobbled riverfront approach and compact interior; confirm the entrance and adapted facilities directly.",
    officialUrl: "https://visitporto.travel/pt-PT/poi/5cd04b48f979e000016c55e9",
    source: "Visit Porto — official tourism listing",
    tags: ["food", "portuguese", "local-classic", "views", "reservations"],
    rating: 4.5,
  },
  {
    slug: "gruta",
    name: "Gruta",
    category: "Food",
    summary:
      "A warm, contemporary dining room devoted to North Atlantic fish, seafood and carefully selected local wines.",
    neighborhood: "Baixa",
    address: "Rua de Santa Catarina 447, 4000-452 Porto",
    coordinates: { lat: 41.1501372, lng: -8.6057763 },
    why:
      "Seafood is handled with clarity and enough modern technique to feel special without losing the ingredient beneath the presentation.",
    bestTime: "Dinner; reserve a little ahead",
    duration: "90–150 min",
    price: "€€€",
    reservation: "Recommended",
    accessibility:
      "Central street address; contact the restaurant to confirm the entrance threshold, table clearance and toilet access.",
    officialUrl: "https://www.grutaporto.com/",
    source: "Gruta — official site",
    tags: ["food", "seafood", "contemporary", "wine", "reservations", "romantic"],
    rating: 4.5,
  },
  {
    slug: "euskalduna-studio",
    name: "Euskalduna Studio",
    category: "Food",
    summary:
      "A Michelin-starred chef’s counter where Vasco Coelho Santos builds a precise, personal tasting menu around Portuguese ingredients.",
    neighborhood: "Bonfim",
    address: "Rua de Santo Ildefonso 404, 4000-466 Porto",
    coordinates: { lat: 41.1473468, lng: -8.6010462 },
    why:
      "The small counter makes technique visible and turns an ambitious tasting menu into a direct exchange with the kitchen.",
    bestTime: "A reserved dinner; Saturday lunch is also offered",
    duration: "180–240 min",
    price: "€€€€",
    reservation: "Essential, often well in advance",
    accessibility:
      "Counter-led seating and a small room require advance discussion of step-free access, seat height and toilet provision.",
    officialUrl: "https://www.euskaldunastudio.pt/",
    source: "Euskalduna Studio — official site",
    tags: ["food", "tasting-menu", "michelin", "reservations", "special-occasion"],
    rating: 5.0,
  },
  {
    slug: "pedro-lemos",
    name: "Pedro Lemos",
    category: "Food",
    summary:
      "A Michelin-starred Porto restaurant where deep sauces, northern produce and quiet technique put flavor ahead of theatricality.",
    neighborhood: "Lordelo do Ouro",
    address: "Rua do Ouro 258, 4150-553 Porto",
    coordinates: { lat: 41.1480641, lng: -8.6500361 },
    why:
      "The new river-side home gives one of Porto’s defining chefs more room while retaining a cooking style rooted in sea, mountains and memory.",
    bestTime: "Dinner, with time for the full experience",
    duration: "180–240 min",
    price: "€€€€",
    reservation: "Essential",
    accessibility:
      "Historic renovated building; state mobility needs when reserving so the team can confirm the appropriate entrance and seating.",
    officialUrl: "https://pedrolemos.pt/en/",
    source: "Pedro Lemos — official site",
    tags: ["food", "tasting-menu", "michelin", "wine", "reservations", "special-occasion"],
    rating: 5.0,
  },
  {
    slug: "yuko-tavern",
    name: "Yuko Tavern",
    category: "Food",
    summary:
      "A rustic, late-running Porto tavern best known for a rich, carefully assembled francesinha and an easy local rhythm.",
    neighborhood: "Paranhos",
    address: "Rua de Costa Cabral 2331, 4200-232 Porto",
    coordinates: { lat: 41.1763483, lng: -8.5857576 },
    why:
      "Going beyond the center is part of the appeal: this is a focused destination for Porto’s signature sandwich rather than a generic menu stop.",
    bestTime: "Weekday lunch or early dinner",
    duration: "75–120 min",
    price: "€€",
    reservation: "Recommended at dinner",
    accessibility:
      "Outside the tourist center; contact the restaurant to confirm the entrance threshold and adapted facilities.",
    officialUrl: "http://www.yuko.com.pt/",
    source: "Yuko Tavern — official site",
    tags: ["food", "francesinha", "local-classic", "late-night", "reservations"],
    rating: 4.5,
  },
  {
    slug: "casa-nanda",
    name: "Casa Nanda",
    category: "Food",
    summary:
      "A family-run traditional restaurant serving wood-fired roasts, tripas, bacalhau and generous home-style Portuguese dishes since 1978.",
    neighborhood: "Bonfim",
    address: "Rua da Alegria 394, 4000-035 Porto",
    coordinates: { lat: 41.153188, lng: -8.6033791 },
    why:
      "It preserves the comfort and generosity of a neighborhood family restaurant, making it a strong counterpoint to Porto’s tasting-menu scene.",
    bestTime: "Weekday lunch; ask for the day’s specialty",
    duration: "90–150 min",
    price: "€€",
    reservation: "Recommended",
    accessibility:
      "The restaurant reports mobility access; confirm the most suitable entrance and toilet arrangements when booking.",
    officialUrl: "https://restaurantecasananda.com/",
    source: "Casa Nanda — official site",
    tags: ["food", "portuguese", "family", "local-classic", "wood-fired", "reservations"],
    rating: 4.5,
  },
  {
    slug: "casa-de-cha-da-boa-nova",
    name: "Casa de Chá da Boa Nova",
    category: "Food",
    summary:
      "Rui Paula’s two-Michelin-star seafood restaurant inside Álvaro Siza’s national-monument tea house, set directly into Atlantic rocks.",
    neighborhood: "Leça da Palmeira",
    address: "Avenida da Liberdade 1681, 4450-718 Leça da Palmeira",
    coordinates: { lat: 41.2029991, lng: -8.7151089 },
    why:
      "Few meals bind architecture, horizon and cooking so completely: the Atlantic is both the view and the organizing idea of the menu.",
    bestTime: "Lunch for the architecture and ocean view",
    duration: "180–270 min",
    price: "€€€€",
    reservation: "Essential, well in advance",
    accessibility:
      "Rocky coastal setting and a protected Siza building; describe mobility needs before booking so staff can confirm the viable route.",
    officialUrl: "https://www.casadechadaboanova.pt/en/",
    source: "Casa de Chá da Boa Nova — official site",
    tags: ["food", "seafood", "michelin", "architecture", "views", "special-occasion"],
    rating: 5.0,
    caution:
      "This is outside central Porto in Leça da Palmeira. Build in transport time and avoid combining it with a tightly timed city-center reservation.",
  },
];

const tick = (value) => `\`${String(value).replaceAll("\\", "\\\\").replaceAll("`", "\\`")}\``;

function runtimeValue(value) {
  if (typeof value === "string") return tick(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return `[${value.map(runtimeValue).join(",")}]`;
  if (value && typeof value === "object") {
    return `{${Object.entries(value)
      .map(([key, item]) => `${key}:${runtimeValue(item)}`)
      .join(",")}}`;
  }
  throw new Error(`Unsupported runtime value: ${value}`);
}

function runtimePlace(item) {
  return `h(${runtimeValue(item)})`;
}

function sourceValue(value) {
  if (typeof value === "string") return JSON.stringify(value);
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return `[${value.map(sourceValue).join(", ")}]`;
  if (value && typeof value === "object") {
    return `{ ${Object.entries(value)
      .map(([key, item]) => `${key}: ${sourceValue(item)}`)
      .join(", ")} }`;
  }
  throw new Error(`Unsupported source value: ${value}`);
}

function sourcePlace(item) {
  const fields = Object.entries(item)
    .map(([key, value]) => `    ${key}: ${sourceValue(value)},`)
    .join("\n");
  return `  place({\n${fields}\n  })`;
}

function updateRuntime(input) {
  let output = input;
  const missing = additions.filter((item) => !output.includes(`slug:\`${item.slug}\``));
  if (missing.length) {
    const anchor = "})],_=O";
    if (!output.includes(anchor)) throw new Error("Runtime places-array anchor not found");
    output = output.replace(
      anchor,
      `}),${missing.map(runtimePlace).join(",")}],_=O`,
    );
  }
  output = output
    .replaceAll("The collection holds 63 entries", "The collection holds 77 entries")
    .replaceAll(
      "The collection was last reviewed on 24 July 2026",
      `The collection was last reviewed on ${today}`,
    );
  return output;
}

function updatePlacesSource(input) {
  let output = input;
  const missing = additions.filter((item) => !output.includes(`slug: "${item.slug}"`));
  if (missing.length) {
    const anchor = "\n];\n\nexport const placeBySlug";
    if (!output.includes(anchor)) throw new Error("Source places-array anchor not found");
    output = output.replace(
      anchor,
      `\n${missing.map(sourcePlace).join(",\n")}\n];\n\nexport const placeBySlug`,
    );
  }
  return output.replace(
    'const verified = "24 July 2026";',
    `const verified = "${today}";`,
  );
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

const oldBundle = fs.readFileSync(bundlePath, "utf8");
const newBundle = updateRuntime(oldBundle);
fs.writeFileSync(bundlePath, newBundle);

for (const htmlPath of htmlFiles) {
  const html = fs.readFileSync(htmlPath, "utf8");
  const updated = html
    .replace(/<script>([\s\S]*?)<\/script>/g, (whole, script) =>
      script.includes("slug:`mercado-do-bolhao`")
        ? `<script>${updateRuntime(script)}</script>`
        : whole,
    )
    .replaceAll("63 carefully chosen places", "77 carefully chosen places");
  fs.writeFileSync(htmlPath, updated);
}

const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));
map.sourcesContent[11] = updatePlacesSource(map.sourcesContent[11]);
map.sourcesContent = map.sourcesContent.map((source) =>
  source
    .replaceAll("The collection holds 63 entries", "The collection holds 77 entries")
    .replaceAll(
      "The collection was last reviewed on 24 July 2026",
      `The collection was last reviewed on ${today}`,
    ),
);
fs.writeFileSync(mapPath, JSON.stringify(map));

const templatePath = path.join(root, "places/torto/index.html");
const template = fs.readFileSync(templatePath, "utf8");
for (const item of additions) {
  const directory = path.join(root, "places", item.slug);
  const outputPath = path.join(directory, "index.html");
  fs.mkdirSync(directory, { recursive: true });
  const title = `${item.name} — Porto Field Notes`;
  const canonical = `https://porto.neonblack.dk/places/${item.slug}/`;
  const page = template
    .replace(
      /<meta name="description" content="[^"]*" \/>/,
      `<meta name="description" content="${item.summary.replaceAll('"', "&quot;")}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*" \/>/,
      `<link rel="canonical" href="${canonical}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*" \/>/,
      `<meta property="og:title" content="${title}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*" \/>/,
      `<meta property="og:url" content="${canonical}" />`,
    )
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`);
  fs.writeFileSync(outputPath, page);
}

const sitemapPath = path.join(root, "sitemap.xml");
let sitemap = fs
  .readFileSync(sitemapPath, "utf8")
  .replaceAll("<lastmod>2026-07-24</lastmod>", `<lastmod>${isoDate}</lastmod>`);
const newUrls = additions
  .filter((item) => !sitemap.includes(`/places/${item.slug}/`))
  .map(
    (item) =>
      `  <url><loc>https://porto.neonblack.dk/places/${item.slug}/</loc><lastmod>${isoDate}</lastmod></url>`,
  );
if (newUrls.length) {
  sitemap = sitemap.replace("</urlset>", `${newUrls.join("\n")}\n</urlset>`);
}
fs.writeFileSync(sitemapPath, sitemap);

const swPath = path.join(root, "sw.js");
const sw = fs.readFileSync(swPath, "utf8").replace(
  /const CACHE = "porto-field-notes-v\d+";/,
  'const CACHE = "porto-field-notes-v8";',
);
fs.writeFileSync(swPath, sw);

console.log(
  `Applied ${additions.length} venue additions (${additions.filter((item) => item.category === "Bars").length} bars, ${additions.filter((item) => item.category === "Food").length} restaurants).`,
);
