import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const bundlePath = path.join(root, "assets/index-DHAoFk1x.js");
const mapPath = `${bundlePath}.map`;

const photos = [
  {
    slug: "the-royal-cocktail-club",
    image: "/images/royal-cocktail-club.webp",
    alt: "Amber cocktail with a red-leaf garnish inside The Royal Cocktail Club",
    caption: "A cocktail served inside The Royal Cocktail Club.",
    credit: "Bex Walton",
    creditUrl: "https://www.flickr.com/photos/7831824@N04/51707554730",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "aduela",
    image: "/images/aduela-editorial.webp",
    alt: "Close-up of tawny port in a branded Porto wine glass",
    caption: "Editorial atmosphere—not venue photography: a glass of tawny port.",
    credit: "Topi Pigula",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Porto_wine_tawny.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    editorial: true,
  },
  {
    slug: "capela-incomum",
    image: "/images/capela-incomum-editorial.webp",
    alt: "A glass of dark ruby port in warm, low light",
    caption: "Editorial atmosphere—not venue photography: ruby port in low light.",
    credit: "Francisco Antunes",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Port_wine_(5196302462).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    editorial: true,
  },
  {
    slug: "torto",
    image: "/images/torto-editorial.webp",
    alt: "Bartender preparing a red cocktail behind a warmly lit bar",
    caption: "Editorial atmosphere—not venue photography: a bartender preparing a Modern Negroni.",
    credit: "Caro Scuro",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Modern_Negroni.jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    editorial: true,
  },
  {
    slug: "curioso-cocktail-bar",
    image: "/images/curioso-editorial.webp",
    alt: "Orange-red Negroni over ice on a dark bar",
    caption: "Editorial atmosphere—not venue photography: a Negroni served over ice.",
    credit: "Sudhertzen",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Negroni_(cocktail).jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    editorial: true,
  },
  {
    slug: "espaco-porto-cruz",
    image: "/images/espaco-porto-cruz-editorial.webp",
    alt: "Port wine glasses beside a window overlooking Atlantic waves in Porto",
    caption: "Editorial atmosphere—not venue photography: port wine and Atlantic waves at Praia da Luz, Porto.",
    credit: "WASD42",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Port_Wine_and_Waves_(32756471691).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    editorial: true,
  },
  {
    slug: "prova-wine-bar",
    image: "/images/prova-editorial.webp",
    alt: "A tasting flight of five port wines in a historic Gaia cellar",
    caption: "Editorial atmosphere—not venue photography: a port tasting at Ramos Pinto in Vila Nova de Gaia.",
    credit: "Jeremy Keith",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Port_tasting_(8907536314).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    editorial: true,
  },
  {
    slug: "mind-the-glass",
    image: "/images/mind-the-glass-editorial.webp",
    alt: "Hand holding a glass of red wine against an illustrated wine-bar wall",
    caption: "Editorial atmosphere—not venue photography: a red-wine pour in a contemporary wine bar.",
    credit: "Sarah Stierch (Missvain)",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Compline_Wine_Bar_-_March_2024_-_Sarah_Stierch_03.jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    editorial: true,
  },
  {
    slug: "sala-de-prova",
    image: "/images/sala-de-prova-editorial.webp",
    alt: "A row of port wine glasses glowing in a dark Gaia cellar",
    caption: "Editorial atmosphere—not venue photography: port glasses in a Vila Nova de Gaia cellar.",
    credit: "Sönke Biehl",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Portwein_(33673105124).jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    editorial: true,
  },
  {
    slug: "fiasco",
    image: "/images/fiasco-editorial.webp",
    alt: "Rows of old port casks in a Vila Nova de Gaia cellar",
    caption: "Editorial atmosphere—not venue photography: port casks in Sandeman’s Vila Nova de Gaia cellars.",
    credit: "Andy Gregorowicz",
    creditUrl: "https://commons.wikimedia.org/wiki/File:Port_Wine_Cask.jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    editorial: true,
  },
  {
    slug: "casa-guedes",
    image: "/images/casa-guedes.webp",
    alt: "Roast-pork sandwich served on a plate at Casa Guedes",
    caption: "The roast-pork sandwich at Casa Guedes.",
    credit: "Bex Walton",
    creditUrl: "https://www.flickr.com/photos/7831824@N04/51706948828",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "combi-coffee",
    image: "/images/combi-coffee.webp",
    alt: "Coffee counter, grinder and retail shelves inside Combi Coffee Roasters",
    caption: "Inside Combi Coffee Roasters.",
    credit: "Bex Walton",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Combi_Coffee_Roasters,_Porto_(51707556015).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "cafe-majestic",
    image: "/images/cafe-majestic.webp",
    alt: "Carved wood, mirrors and sculptural details inside Café Majestic",
    caption: "The mirrored Belle Époque interior of Café Majestic.",
    credit: "Davitof",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Porto_-_caf%C3%A9_Majestic_(7).jpg",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  {
    slug: "perola-do-bolhao",
    image: "/images/perola-do-bolhao.webp",
    alt: "Yellow Art Nouveau tiled storefront of Pérola do Bolhão",
    caption: "The Art Nouveau storefront of Pérola do Bolhão.",
    credit: "Jorge Franganillo",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Oporto-_A_P%C3%A9rola_do_Bolh%C3%A3o_(36952711492).jpg",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "matosinhos-market",
    image: "/images/matosinhos-market.webp",
    alt: "Seafood stalls beneath the curved skylights of Matosinhos Municipal Market",
    caption: "The market hall and seafood stalls at Matosinhos Municipal Market.",
    credit: "Vitor Oliveira",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Mercado_Municipal_de_Matosinhos_-_Portugal_(16265346814).jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    slug: "taylors-port",
    image: "/images/taylors-cellars.webp",
    alt: "Long symmetrical rows of wooden port barrels inside Taylor’s cellars",
    caption: "Rows of port barrels inside Taylor’s cellars.",
    credit: "Ray in Manila",
    creditUrl: "https://commons.wikimedia.org/?curid=82823839",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "grahams-lodge",
    image: "/images/grahams-lodge.webp",
    alt: "Douro and Porto view framed by a window and vines at Graham’s lodge",
    caption: "The Douro-facing view from Graham’s lodge.",
    credit: "Ewan-M",
    creditUrl: "https://www.flickr.com/photos/55935853@N00/5868449643",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    slug: "porto-cathedral",
    image: "/images/porto-cathedral.webp",
    alt: "Porto Cathedral and the Douro seen from above the historic center",
    caption: "Porto Cathedral anchoring the historic center above the Douro.",
    credit: "Deensel",
    creditUrl: "https://www.flickr.com/photos/158619309@N03/37008796341",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "clerigos-tower",
    image: "/images/clerigos-tower.webp",
    alt: "Historic Porto tram passing below Clérigos Tower",
    caption: "A historic tram crossing the square beneath Clérigos Tower.",
    credit: "bvi4092",
    creditUrl: "https://www.flickr.com/photos/13445173@N06/54190709494",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "livraria-lello",
    image: "/images/livraria-lello.webp",
    alt: "Red staircase, carved bookcases and stained-glass ceiling inside Livraria Lello",
    caption: "The staircase and stained-glass ceiling inside Livraria Lello.",
    credit: "WASD42",
    creditUrl: "https://www.flickr.com/photos/34862635@N03/32727410642",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "palacio-da-bolsa",
    image: "/images/palacio-da-bolsa.webp",
    alt: "Ornate Moorish Revival decoration inside the Arab Room of Palácio da Bolsa",
    caption: "The Moorish Revival Arab Room inside Palácio da Bolsa.",
    credit: "bvi4092",
    creditUrl: "https://www.flickr.com/photos/13445173@N06/54313069837",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "serralves",
    image: "/images/serralves.webp",
    alt: "Tree-lined path illuminated at night in the gardens of Serralves",
    caption: "A tree-lined path in the gardens of Serralves.",
    credit: "Rafael Ojea",
    creditUrl: "https://www.flickr.com/photos/41550103@N02/21016749441",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    slug: "carmo-church",
    image: "/images/carmo-church.webp",
    alt: "Large blue-and-white azulejo mural covering the side of Carmo Church",
    caption: "The azulejo-covered side elevation of Carmo Church.",
    credit: "ustung",
    creditUrl: "https://www.flickr.com/photos/126397594@N03/36174251856",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "capela-das-almas",
    image: "/images/capela-das-almas.webp",
    alt: "Blue-and-white tiled exterior of Capela das Almas under a clear sky",
    caption: "The tiled exterior of Capela das Almas.",
    credit: "Nelson Rocha",
    creditUrl: "https://commons.wikimedia.org/?curid=9781389",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "serra-do-pilar",
    image: "/images/serra-do-pilar.webp",
    alt: "Circular Serra do Pilar Monastery rising above the Dom Luís I Bridge",
    caption: "Serra do Pilar Monastery above the Dom Luís I Bridge.",
    credit: "flowcomm",
    creditUrl: "https://www.flickr.com/photos/21162417@N07/53974708543",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "jardim-do-morro",
    image: "/images/jardim-do-morro.webp",
    alt: "Crowds watching sunset over Porto from the grass at Jardim do Morro",
    caption: "Sunset gathering on the grass at Jardim do Morro.",
    credit: "Ridiculopathy",
    creditUrl: "https://commons.wikimedia.org/?curid=162897274",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
  {
    slug: "matosinhos-beach",
    image: "/images/matosinhos-beach.webp",
    alt: "Atlantic waves breaking against rocks beside Matosinhos Beach",
    caption: "Atlantic surf and rock shelves beside Matosinhos Beach.",
    credit: "Cornelius Kibelka",
    creditUrl: "https://www.flickr.com/photos/77704362@N00/407715189",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    slug: "fc-porto-museum",
    image: "/images/estadio-dragao.webp",
    alt: "Curving white exterior of Estádio do Dragão with the dragon crest",
    caption: "The exterior of Estádio do Dragão.",
    credit: "ReservasdeCoches.com",
    creditUrl: "https://www.flickr.com/photos/33083165@N02/3156171695",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
  },
  {
    slug: "ribeira-quays",
    image: "/images/ribeira-quays.webp",
    alt: "Ribeira quays illuminated at night beside the Douro",
    caption: "The Ribeira quays illuminated after dark.",
    credit: "Vitor Oliveira",
    creditUrl: "https://www.flickr.com/photos/21446942@N00/4520988175",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
];

function escapeTemplate(value) {
  return value.replaceAll("\\", "\\\\").replaceAll("`", "\\`");
}

function addRuntimePhoto(bundle, photo) {
  const start = bundle.indexOf(`slug:\`${photo.slug}\``);
  if (start === -1) throw new Error(`Runtime place not found: ${photo.slug}`);

  const next = bundle.indexOf("}),h({", start);
  const end = next === -1 ? bundle.indexOf("];var", start) : next;
  if (end === -1) throw new Error(`Runtime place end not found: ${photo.slug}`);

  const block = bundle.slice(start, end);
  if (block.includes("imageCredit:")) return bundle;

  const tags = /tags:\[([^\]]*)\]/;
  if (!tags.test(block)) throw new Error(`Runtime tags not found: ${photo.slug}`);

  const fields =
    `,image:\`${escapeTemplate(photo.image)}\`` +
    `,imageAlt:\`${escapeTemplate(photo.alt)}\`` +
    `,imageCaption:\`${escapeTemplate(photo.caption)}\`` +
    `,imageCredit:\`${escapeTemplate(photo.credit)}\`` +
    `,imageCreditUrl:\`${escapeTemplate(photo.creditUrl)}\`` +
    `,imageLicense:\`${escapeTemplate(photo.license)}\`` +
    `,imageLicenseUrl:\`${escapeTemplate(photo.licenseUrl)}\`` +
    (photo.editorial ? ",imageEditorial:!0" : "");

  const updated = block.replace(tags, `tags:[$1]${fields}`);
  return bundle.slice(0, start) + updated + bundle.slice(end);
}

function addSourcePhoto(source, photo) {
  const start = source.indexOf(`slug: "${photo.slug}"`);
  if (start === -1) throw new Error(`Source place not found: ${photo.slug}`);

  const next = source.indexOf("  place({", start + 1);
  const end = next === -1 ? source.indexOf("\n];", start) : next;
  if (end === -1) throw new Error(`Source place end not found: ${photo.slug}`);

  const block = source.slice(start, end);
  if (block.includes("imageCredit:")) return source;

  const tags = /    tags: \[([^\]]*)\],/;
  if (!tags.test(block)) throw new Error(`Source tags not found: ${photo.slug}`);

  const fields = [
    `    image: "${photo.image}",`,
    `    imageAlt: "${photo.alt}",`,
    `    imageCaption: "${photo.caption}",`,
    `    imageCredit: "${photo.credit}",`,
    `    imageCreditUrl: "${photo.creditUrl}",`,
    `    imageLicense: "${photo.license}",`,
    `    imageLicenseUrl: "${photo.licenseUrl}",`,
    ...(photo.editorial ? ["    imageEditorial: true,"] : []),
  ].join("\n");

  const updated = block.replace(tags, `    tags: [$1],\n${fields}`);
  return source.slice(0, start) + updated + source.slice(end);
}

const runtimeFigure =
  "e.image?(0,b.jsx)(`figure`,{className:`detail-image`,children:(0,b.jsx)(`img`,{src:ne(e.image),alt:e.imageAlt||``})})";
const runtimeFigureWithCredit =
  "e.image?(0,b.jsxs)(`figure`,{className:`detail-image`,children:[(0,b.jsx)(`img`,{src:ne(e.image),alt:e.imageAlt||``}),e.imageCredit&&(0,b.jsxs)(`figcaption`,{className:`image-credit`,children:[(0,b.jsx)(`span`,{children:e.imageCaption||e.imageAlt}),(0,b.jsxs)(`span`,{children:[`Photo: `,(0,b.jsx)(`a`,{href:e.imageCreditUrl,target:`_blank`,rel:`noreferrer`,children:e.imageCredit}),` · `,(0,b.jsx)(`a`,{href:e.imageLicenseUrl,target:`_blank`,rel:`noreferrer`,children:e.imageLicense})]})]})]})";

const runtimeCss =
  ".detail-image img{object-fit:cover;width:100%;height:100%}";
const runtimeCssWithCredit =
  ".detail-image{background:var(--ink);position:relative;overflow:hidden}.detail-image img{object-fit:cover;width:100%;height:100%}.image-credit{z-index:2;background:#172224e8;color:#fff;letter-spacing:.035em;justify-content:space-between;gap:18px;padding:12px 16px;font-size:10px;line-height:1.45;display:flex;position:absolute;bottom:0;left:0;right:0}.image-credit span:last-child{text-align:right;white-space:nowrap}.image-credit a{text-underline-offset:2px;text-decoration:underline}@media (max-width:600px){.image-credit{flex-direction:column;gap:4px}.image-credit span:last-child{text-align:left;white-space:normal}}";

const runtimeCreditAnchor =
  "(0,b.jsx)(`li`,{children:`Palácio de Cristal Gardens and Mercado do Bolhão — Vitor Oliveira, CC BY-SA 2.0.`}),";
const runtimeCreditExtra =
  "(0,b.jsx)(`li`,{children:`Additional Creative Commons venue photography — linked creator, source and license details appear beneath each photograph.`}),";
const runtimeCreditExtraPrevious =
  "(0,b.jsx)(`li`,{children:`Venue photography for Royal Cocktail Club, Casa Guedes, Combi Coffee, Café Majestic, Pérola do Bolhão, Matosinhos Market, Taylor’s and Graham’s — linked creator and license details appear beneath each photograph.`}),";
const runtimeCardClass = "className:`place-card-image`";
const runtimeCardClassWithEditorial =
  "className:e.imageEditorial?`place-card-image is-editorial`:`place-card-image`";
const runtimeEditorialCss =
  '.place-card-image.is-editorial:after{content:"Editorial atmosphere";z-index:2;background:#172224e8;color:#fff;letter-spacing:.12em;text-transform:uppercase;border:1px solid #ffffff80;padding:7px 9px;font-size:8px;font-weight:700;line-height:1;position:absolute;top:12px;left:12px}';

function updateRuntime(input) {
  let output = input;
  for (const photo of photos) output = addRuntimePhoto(output, photo);

  if (!output.includes(runtimeFigureWithCredit)) {
    if (!output.includes(runtimeFigure)) throw new Error("Runtime detail figure not found");
    output = output.replace(runtimeFigure, runtimeFigureWithCredit);
  }

  if (!output.includes(".image-credit{")) {
    if (!output.includes(runtimeCss)) throw new Error("Runtime detail image CSS not found");
    output = output.replace(runtimeCss, runtimeCssWithCredit);
  }

  if (!output.includes(runtimeCardClassWithEditorial)) {
    const cardCount = output.split(runtimeCardClass).length - 1;
    if (cardCount !== 2) throw new Error(`Expected 2 runtime card image classes, found ${cardCount}`);
    output = output.replaceAll(runtimeCardClass, runtimeCardClassWithEditorial);
  }

  if (!output.includes(".place-card-image.is-editorial:after{")) {
    const cardImageCss = ".place-card-image img{";
    if (!output.includes(cardImageCss)) throw new Error("Runtime place card image CSS not found");
    output = output.replace(cardImageCss, runtimeEditorialCss + cardImageCss);
  }

  if (output.includes(runtimeCreditExtraPrevious)) {
    output = output.replace(runtimeCreditExtraPrevious, runtimeCreditExtra);
  } else if (!output.includes("Additional Creative Commons venue photography")) {
    if (!output.includes(runtimeCreditAnchor)) throw new Error("Runtime image credit list not found");
    output = output.replace(runtimeCreditAnchor, runtimeCreditAnchor + runtimeCreditExtra);
  }

  return output;
}

const oldBundle = fs.readFileSync(bundlePath, "utf8");
const bundle = updateRuntime(oldBundle);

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

for (const htmlPath of htmlFiles) {
  const html = fs.readFileSync(htmlPath, "utf8");
  let changed = false;
  const updatedHtml = html.replace(/<script>([\s\S]*?)<\/script>/g, (whole, script) => {
    if (!script.includes("slug:`the-royal-cocktail-club`")) return whole;
    changed = true;
    return `<script>${updateRuntime(script)}</script>`;
  });
  if (changed) fs.writeFileSync(htmlPath, updatedHtml);
}
fs.writeFileSync(bundlePath, bundle);

const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));
let placesSource = map.sourcesContent[11];
for (const photo of photos) placesSource = addSourcePhoto(placesSource, photo);
map.sourcesContent[11] = placesSource;

const routeIndex = 17;
const sourceFigure = `        {item.image ? (
          <figure className="detail-image">
            <img src={assetUrl(item.image)} alt={item.imageAlt || ""} />
          </figure>
        ) : (`;
const sourceFigureWithCredit = `        {item.image ? (
          <figure className="detail-image">
            <img src={assetUrl(item.image)} alt={item.imageAlt || ""} />
            {item.imageCredit && (
              <figcaption className="image-credit">
                <span>{item.imageCaption || item.imageAlt}</span>
                <span>
                  Photo: <a href={item.imageCreditUrl} target="_blank" rel="noreferrer">{item.imageCredit}</a>
                  {" · "}
                  <a href={item.imageLicenseUrl} target="_blank" rel="noreferrer">{item.imageLicense}</a>
                </span>
              </figcaption>
            )}
          </figure>
        ) : (`;
if (!map.sourcesContent[routeIndex].includes("className=\"image-credit\"")) {
  if (!map.sourcesContent[routeIndex].includes(sourceFigure)) {
    throw new Error("Source detail figure not found");
  }
  map.sourcesContent[routeIndex] = map.sourcesContent[routeIndex].replace(
    sourceFigure,
    sourceFigureWithCredit,
  );
}

const sourceCreditAnchor =
  "          <li>Palácio de Cristal Gardens and Mercado do Bolhão — Vitor Oliveira, CC BY-SA 2.0.</li>\n";
const sourceCreditExtra =
  "          <li>Additional Creative Commons venue photography — linked creator, source and license details appear beneath each photograph.</li>\n";
const sourceCreditExtraPrevious =
  "          <li>Venue photography for Royal Cocktail Club, Casa Guedes, Combi Coffee, Café Majestic, Pérola do Bolhão, Matosinhos Market, Taylor’s and Graham’s — linked creator and license details appear beneath each photograph.</li>\n";
if (map.sourcesContent[routeIndex].includes(sourceCreditExtraPrevious)) {
  map.sourcesContent[routeIndex] = map.sourcesContent[routeIndex].replace(
    sourceCreditExtraPrevious,
    sourceCreditExtra,
  );
} else if (!map.sourcesContent[routeIndex].includes("Additional Creative Commons venue photography")) {
  if (!map.sourcesContent[routeIndex].includes(sourceCreditAnchor)) {
    throw new Error("Source image credit list not found");
  }
  map.sourcesContent[routeIndex] = map.sourcesContent[routeIndex].replace(
    sourceCreditAnchor,
    sourceCreditAnchor + sourceCreditExtra,
  );
}

const sourceMainCardClass = 'className="place-card-image"';
const sourceMainCardClassWithEditorial =
  'className={item.imageEditorial ? "place-card-image is-editorial" : "place-card-image"}';
if (!map.sourcesContent[16].includes(sourceMainCardClassWithEditorial)) {
  if (!map.sourcesContent[16].includes(sourceMainCardClass)) {
    throw new Error("Source main place card image class not found");
  }
  map.sourcesContent[16] = map.sourcesContent[16].replace(
    sourceMainCardClass,
    sourceMainCardClassWithEditorial,
  );
}

const sourceRelatedCardClass = 'className="place-card-image"';
const sourceRelatedCardClassWithEditorial =
  'className={candidate.imageEditorial ? "place-card-image is-editorial" : "place-card-image"}';
if (!map.sourcesContent[routeIndex].includes(sourceRelatedCardClassWithEditorial)) {
  if (!map.sourcesContent[routeIndex].includes(sourceRelatedCardClass)) {
    throw new Error("Source related place card image class not found");
  }
  map.sourcesContent[routeIndex] = map.sourcesContent[routeIndex].replace(
    sourceRelatedCardClass,
    sourceRelatedCardClassWithEditorial,
  );
}

const cssIndex = 8;
const sourceCss = `.detail-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}`;
const sourceCssWithCredit = `.detail-image {
  position: relative;
  overflow: hidden;
  background: var(--ink);
}

.detail-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-credit {
  position: absolute;
  z-index: 2;
  right: 0;
  bottom: 0;
  left: 0;
  display: flex;
  justify-content: space-between;
  gap: 18px;
  padding: 12px 16px;
  background: rgba(23, 34, 36, 0.91);
  color: white;
  font-size: 10px;
  line-height: 1.45;
  letter-spacing: 0.035em;
}

.image-credit span:last-child {
  text-align: right;
  white-space: nowrap;
}

.image-credit a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

@media (max-width: 600px) {
  .image-credit {
    flex-direction: column;
    gap: 4px;
  }

  .image-credit span:last-child {
    text-align: left;
    white-space: normal;
  }
}`;
if (!map.sourcesContent[cssIndex].includes(".image-credit {")) {
  if (!map.sourcesContent[cssIndex].includes(sourceCss)) {
    throw new Error("Source detail image CSS not found");
  }
  map.sourcesContent[cssIndex] = map.sourcesContent[cssIndex].replace(
    sourceCss,
    sourceCssWithCredit,
  );
}

const sourceEditorialCss = `.place-card-image.is-editorial::after {
  content: "Editorial atmosphere";
  position: absolute;
  z-index: 2;
  top: 12px;
  left: 12px;
  padding: 7px 9px;
  border: 1px solid rgba(255, 255, 255, 0.5);
  background: rgba(23, 34, 36, 0.91);
  color: white;
  font-size: 8px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

`;
if (!map.sourcesContent[cssIndex].includes(".place-card-image.is-editorial::after")) {
  const sourceCardImageCss = ".place-card-image img {";
  if (!map.sourcesContent[cssIndex].includes(sourceCardImageCss)) {
    throw new Error("Source place card image CSS not found");
  }
  map.sourcesContent[cssIndex] = map.sourcesContent[cssIndex].replace(
    sourceCardImageCss,
    sourceEditorialCss + sourceCardImageCss,
  );
}

fs.writeFileSync(mapPath, JSON.stringify(map));
console.log(`Updated ${photos.length} places across ${htmlFiles.length} HTML files.`);
