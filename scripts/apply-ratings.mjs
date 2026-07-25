import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const bundlePath = path.join(root, "assets/index-DHAoFk1x.js");
const mapPath = `${bundlePath}.map`;

const ratings = {
  "mercado-do-bolhao": 4.5,
  "mercado-bom-sucesso": 4.0,
  "casa-guedes": 4.5,
  gazela: 4.5,
  conga: 4.0,
  "cafe-santiago": 4.5,
  "manteigaria-bolhao": 4.5,
  "confeitaria-do-bolhao": 4.0,
  "cafe-majestic": 4.0,
  "combi-coffee": 4.5,
  aduela: 4.5,
  "capela-incomum": 4.5,
  "claus-porto": 4.5,
  "a-vida-portuguesa": 4.5,
  "perola-do-bolhao": 4.5,
  "o-galeria": 4.5,
  "matosinhos-market": 4.5,
  "the-royal-cocktail-club": 4.5,
  torto: 5.0,
  "curioso-cocktail-bar": 4.5,
  "espaco-porto-cruz": 4.0,
  "prova-wine-bar": 4.5,
  "mind-the-glass": 4.5,
  mito: 4.5,
  "fava-tonka": 4.5,
  "o-gaveto": 5.0,
  "sala-de-prova": 4.5,
  fiasco: 4.5,
  "oficina-bramica": 4.5,
  "cru-creative-hub": 4.5,
  "louie-louie": 4.0,
  candelabro: 4.5,
  mirajazz: 4.5,
  catraio: 4.5,
  terraplana: 4.5,
  "churchills-1982-bar": 4.0,
  genuino: 4.5,
  "taberna-dos-mercadores": 4.5,
  "adega-sao-nicolau": 4.5,
  gruta: 4.5,
  "euskalduna-studio": 5.0,
  "pedro-lemos": 5.0,
  "yuko-tavern": 4.5,
  "casa-nanda": 4.5,
  "casa-de-cha-da-boa-nova": 5.0,
};

function addRuntimeRating(bundle, slug, rating) {
  const start = bundle.indexOf(`slug:\`${slug}\``);
  if (start === -1) throw new Error(`Runtime place not found: ${slug}`);
  const next = bundle.indexOf("}),h({", start);
  const end = next === -1 ? bundle.indexOf("})],_=", start) : next;
  if (end === -1) throw new Error(`Runtime place end not found: ${slug}`);

  const block = bundle.slice(start, end);
  if (block.includes(",rating:")) return bundle;

  const tags = /tags:\[([^\]]*)\]/;
  if (!tags.test(block)) throw new Error(`Runtime tags not found: ${slug}`);
  const updated = block.replace(tags, `tags:[$1],rating:${rating.toFixed(1)}`);
  return bundle.slice(0, start) + updated + bundle.slice(end);
}

function addSourceRating(source, slug, rating) {
  const start = source.indexOf(`slug: "${slug}"`);
  if (start === -1) throw new Error(`Source place not found: ${slug}`);
  const next = source.indexOf("  place({", start + 1);
  const end = next === -1 ? source.indexOf("\n];", start) : next;
  if (end === -1) throw new Error(`Source place end not found: ${slug}`);

  const block = source.slice(start, end);
  if (block.includes("    rating:")) return source;

  const tags = /    tags: \[([^\]]*)\],/;
  if (!tags.test(block)) throw new Error(`Source tags not found: ${slug}`);
  const updated = block.replace(
    tags,
    `    tags: [$1],\n    rating: ${rating.toFixed(1)},`,
  );
  return source.slice(0, start) + updated + source.slice(end);
}

const runtimeCardMeta =
  "(0,b.jsxs)(`div`,{className:`place-card-meta`,children:[(0,b.jsx)(`span`,{children:e.category}),(0,b.jsx)(`span`,{children:e.duration}),(0,b.jsx)(`span`,{children:e.price})]})";
const runtimeCardMetaWithRating =
  "(0,b.jsxs)(`div`,{className:`place-card-meta`,children:[(0,b.jsx)(`span`,{children:e.category}),(0,b.jsx)(`span`,{children:e.duration}),(0,b.jsx)(`span`,{children:e.price}),e.rating&&(0,b.jsxs)(`span`,{className:`field-rating`,title:`Subjective Porto Field Notes rating`,children:[e.rating.toFixed(1),` / 5*`]})]})";

const runtimePriceFact =
  "(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`dt`,{children:`Price indication`}),(0,b.jsx)(`dd`,{children:e.price})]}),";
const runtimePriceFactWithRating =
  runtimePriceFact +
  "e.rating&&(0,b.jsxs)(`div`,{children:[(0,b.jsx)(`dt`,{children:`Field Notes rating*`}),(0,b.jsxs)(`dd`,{className:`detail-rating`,children:[e.rating.toFixed(1),` / 5`]})]}),";

const runtimeSelectionSection =
  "(0,b.jsxs)(`section`,{className:`about-section`,children:[(0,b.jsx)(`h2`,{children:`How places are selected`}),(0,b.jsx)(`p`,{children:`The collection holds 77 entries: major landmarks, neighborhood anchors and smaller places that make a day coherent. Selection considers editorial distinctiveness, geographic usefulness, current operation, source quality and whether the place adds something not already covered nearby. There is no paid placement.`})]})";
const runtimeSelectionSectionWithRating =
  "(0,b.jsxs)(`section`,{className:`about-section`,children:[(0,b.jsx)(`h2`,{children:`How places are selected`}),(0,b.jsx)(`p`,{children:`The collection holds 77 entries: major landmarks, neighborhood anchors and smaller places that make a day coherent. Selection considers editorial distinctiveness, geographic usefulness, current operation, source quality and whether the place adds something not already covered nearby. There is no paid placement.`}),(0,b.jsx)(`p`,{className:`rating-method`,children:`Food, Bars and Shopping entries carry a Field Notes rating*. It is a five-point editorial synthesis of distinctiveness, quality, sense of place, consistency across trusted sources and practical value—not an average of customer reviews. 4.0 means worth choosing for the right itinerary, 4.5 is a strong recommendation and 5.0 is exceptional or trip-shaping.`})]})";

const oldEditorialSourceText =
  "For Food, Bars and Shopping, discovery is cross-checked against independent editorial sources including the Michelin Guide, Guia Repsol, Time Out Porto and Boa Cama Boa Mesa, alongside Porto de Tradição, Shop in Porto and Curated Porto. User-generated platforms are treated only as leads.";
const newEditorialSourceText =
  "For Food, Bars and Shopping, discovery is cross-checked against independent editorial sources including the Michelin Guide*, Guia Repsol*, Time Out Porto*, Boa Cama Boa Mesa*, 50 Best Discovery*, Condé Nast Traveler*, Lonely Planet* and Falstaff*, alongside Porto de Tradição, Shop in Porto and Curioso Porto*. TheFork* and other user-generated platforms are treated as community signals or leads, never as the sole basis for inclusion.";
const runtimeSourceLegendAnchor =
  `${newEditorialSourceText}\`]})`;
const runtimeSourceLegend =
  ",(0,b.jsx)(`p`,{className:`source-legend`,children:`* Subjective editorial opinion or aggregated community consensus—not a factual or objective endorsement. Operational details are verified separately with official sources.`})";
const runtimeSourceLinks =
  ",(0,b.jsxs)(`p`,{className:`source-links`,children:[`Further opinion sources: `,(0,b.jsx)(`a`,{href:`https://www.theworlds50best.com/discovery/`,target:`_blank`,rel:`noreferrer`,children:`50 Best Discovery* ↗`}),` · `,(0,b.jsx)(`a`,{href:`https://www.cntraveler.com/gallery/the-best-restaurants-in-porto-portugals-epicurean-gem`,target:`_blank`,rel:`noreferrer`,children:`Condé Nast Traveler* ↗`}),` · `,(0,b.jsx)(`a`,{href:`https://www.lonelyplanet.com/articles/perfect-weekend-in-porto`,target:`_blank`,rel:`noreferrer`,children:`Lonely Planet* ↗`}),` · `,(0,b.jsx)(`a`,{href:`https://www.falstaff.com/en/news/gourmet-in-porto-the-10-best-restaurants-bars-and-cafes`,target:`_blank`,rel:`noreferrer`,children:`Falstaff* ↗`}),` · `,(0,b.jsx)(`a`,{href:`https://www.thefork.com/restaurants/porto-c434086`,target:`_blank`,rel:`noreferrer`,children:`TheFork* ↗`})]})";

const runtimeRatingCss =
  ".field-rating{color:var(--wine);white-space:nowrap}.detail-rating{color:var(--wine);font-family:var(--display);font-size:22px}.rating-method,.source-legend{border-left:4px solid var(--ochre);background:var(--cream);margin-top:22px;padding:16px 18px}.source-legend{font-size:12px}.source-links{margin-top:16px;font-size:12px}.source-links a{font-weight:800}";

function updateRuntime(input) {
  let output = input;
  for (const [slug, rating] of Object.entries(ratings)) {
    output = addRuntimeRating(output, slug, rating);
  }

  if (!output.includes(runtimeCardMetaWithRating)) {
    const count = output.split(runtimeCardMeta).length - 1;
    if (count !== 2) throw new Error(`Expected 2 card metadata blocks, found ${count}`);
    output = output.replaceAll(runtimeCardMeta, runtimeCardMetaWithRating);
  }

  if (!output.includes("children:`Field Notes rating*`")) {
    if (!output.includes(runtimePriceFact)) throw new Error("Runtime price fact not found");
    output = output.replace(runtimePriceFact, runtimePriceFactWithRating);
  }

  if (!output.includes("className:`rating-method`")) {
    if (!output.includes(runtimeSelectionSection)) {
      throw new Error("Runtime selection methodology section not found");
    }
    output = output.replace(runtimeSelectionSection, runtimeSelectionSectionWithRating);
  }

  if (output.includes(oldEditorialSourceText)) {
    output = output.replace(oldEditorialSourceText, newEditorialSourceText);
  }
  if (!output.includes("className:`source-legend`")) {
    if (!output.includes(runtimeSourceLegendAnchor)) {
      throw new Error("Runtime source legend anchor not found");
    }
    output = output.replace(
      runtimeSourceLegendAnchor,
      runtimeSourceLegendAnchor + runtimeSourceLegend,
    );
  }
  if (!output.includes("className:`source-links`")) {
    const sourceLegend = runtimeSourceLegend.slice(1);
    if (!output.includes(sourceLegend)) throw new Error("Runtime source links anchor not found");
    output = output.replace(sourceLegend, sourceLegend + runtimeSourceLinks);
  }

  if (!output.includes(".field-rating{")) {
    const cssAnchor = ".place-card-title{";
    if (!output.includes(cssAnchor)) throw new Error("Runtime rating CSS anchor not found");
    output = output.replace(cssAnchor, runtimeRatingCss + cssAnchor);
  }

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

const oldBundle = fs.readFileSync(bundlePath, "utf8");
fs.writeFileSync(bundlePath, updateRuntime(oldBundle));

for (const htmlPath of htmlFiles) {
  const html = fs.readFileSync(htmlPath, "utf8");
  let changed = false;
  const updatedHtml = html.replace(/<script>([\s\S]*?)<\/script>/g, (whole, script) => {
    if (!script.includes("slug:`mercado-do-bolhao`")) return whole;
    changed = true;
    return `<script>${updateRuntime(script)}</script>`;
  });
  if (changed) fs.writeFileSync(htmlPath, updatedHtml);
}

const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));
let placesSource = map.sourcesContent[11];
for (const [slug, rating] of Object.entries(ratings)) {
  placesSource = addSourceRating(placesSource, slug, rating);
}
map.sourcesContent[11] = placesSource;

const mainIndex = 16;
const routeIndex = 17;
const cssIndex = 8;

const sourceMainMeta = `          <span>{item.price}</span>
        </div>`;
const sourceMainMetaWithRating = `          <span>{item.price}</span>
          {item.rating && (
            <span className="field-rating" title="Subjective Porto Field Notes rating">
              {item.rating.toFixed(1)} / 5*
            </span>
          )}
        </div>`;
if (!map.sourcesContent[mainIndex].includes('className="field-rating"')) {
  if (!map.sourcesContent[mainIndex].includes(sourceMainMeta)) {
    throw new Error("Source main card metadata not found");
  }
  map.sourcesContent[mainIndex] = map.sourcesContent[mainIndex].replace(
    sourceMainMeta,
    sourceMainMetaWithRating,
  );
}

const sourceRelatedMeta =
  "                  <span>{candidate.category}</span><span>{candidate.duration}</span><span>{candidate.price}</span>\n";
const sourceRelatedMetaWithRating =
  '                  <span>{candidate.category}</span><span>{candidate.duration}</span><span>{candidate.price}</span>\n' +
  '                  {candidate.rating && <span className="field-rating" title="Subjective Porto Field Notes rating">{candidate.rating.toFixed(1)} / 5*</span>}\n';
if (!map.sourcesContent[routeIndex].includes("candidate.rating.toFixed(1)")) {
  if (!map.sourcesContent[routeIndex].includes(sourceRelatedMeta)) {
    throw new Error("Source related card metadata not found");
  }
  map.sourcesContent[routeIndex] = map.sourcesContent[routeIndex].replace(
    sourceRelatedMeta,
    sourceRelatedMetaWithRating,
  );
}

const sourcePriceFact =
  "            <div><dt>Price indication</dt><dd>{item.price}</dd></div>\n";
const sourcePriceFactWithRating =
  sourcePriceFact +
  '            {item.rating && <div><dt>Field Notes rating*</dt><dd className="detail-rating">{item.rating.toFixed(1)} / 5</dd></div>}\n';
if (!map.sourcesContent[routeIndex].includes("Field Notes rating*</dt>")) {
  if (!map.sourcesContent[routeIndex].includes(sourcePriceFact)) {
    throw new Error("Source detail price fact not found");
  }
  map.sourcesContent[routeIndex] = map.sourcesContent[routeIndex].replace(
    sourcePriceFact,
    sourcePriceFactWithRating,
  );
}

const sourceSelectionParagraph =
  `        <p>
          The collection holds 77 entries: major landmarks, neighborhood anchors and smaller
          places that make a day coherent. Selection considers editorial distinctiveness,
          geographic usefulness, current operation, source quality and whether the place adds
          something not already covered nearby. There is no paid placement.
        </p>`;
const sourceSelectionParagraphWithRating =
  `${sourceSelectionParagraph}
        <p className="rating-method">
          Food, Bars and Shopping entries carry a Field Notes rating*. It is a five-point
          editorial synthesis of distinctiveness, quality, sense of place, consistency across
          trusted sources and practical value—not an average of customer reviews. 4.0 means
          worth choosing for the right itinerary, 4.5 is a strong recommendation and 5.0 is
          exceptional or trip-shaping.
        </p>`;
if (!map.sourcesContent[routeIndex].includes('className="rating-method"')) {
  if (!map.sourcesContent[routeIndex].includes(sourceSelectionParagraph)) {
    throw new Error("Source selection methodology paragraph not found");
  }
  map.sourcesContent[routeIndex] = map.sourcesContent[routeIndex].replace(
    sourceSelectionParagraph,
    sourceSelectionParagraphWithRating,
  );
}

if (map.sourcesContent[routeIndex].includes(oldEditorialSourceText)) {
  map.sourcesContent[routeIndex] = map.sourcesContent[routeIndex].replace(
    oldEditorialSourceText,
    newEditorialSourceText,
  );
}
if (!map.sourcesContent[routeIndex].includes('className="source-legend"')) {
  const sourceLegendAnchor = `        </p>
        <ul>`;
  const sourceLegendWithText = `        </p>
        <p className="source-legend">
          * Subjective editorial opinion or aggregated community consensus—not a factual or
          objective endorsement. Operational details are verified separately with official sources.
        </p>
        <ul>`;
  const sourcesStart = map.sourcesContent[routeIndex].indexOf(
    '<section className="about-section" id="sources">',
  );
  const before = map.sourcesContent[routeIndex].slice(0, sourcesStart);
  const after = map.sourcesContent[routeIndex].slice(sourcesStart);
  if (!after.includes(sourceLegendAnchor)) throw new Error("Source legend insertion point not found");
  map.sourcesContent[routeIndex] =
    before + after.replace(sourceLegendAnchor, sourceLegendWithText);
}
if (!map.sourcesContent[routeIndex].includes('className="source-links"')) {
  const sourceLinksAnchor = `        </p>
        <ul>`;
  const sourceLinksWithText = `        </p>
        <p className="source-links">
          Further opinion sources:{" "}
          <a href="https://www.theworlds50best.com/discovery/" target="_blank" rel="noreferrer">50 Best Discovery* ↗</a>
          {" · "}
          <a href="https://www.cntraveler.com/gallery/the-best-restaurants-in-porto-portugals-epicurean-gem" target="_blank" rel="noreferrer">Condé Nast Traveler* ↗</a>
          {" · "}
          <a href="https://www.lonelyplanet.com/articles/perfect-weekend-in-porto" target="_blank" rel="noreferrer">Lonely Planet* ↗</a>
          {" · "}
          <a href="https://www.falstaff.com/en/news/gourmet-in-porto-the-10-best-restaurants-bars-and-cafes" target="_blank" rel="noreferrer">Falstaff* ↗</a>
          {" · "}
          <a href="https://www.thefork.com/restaurants/porto-c434086" target="_blank" rel="noreferrer">TheFork* ↗</a>
        </p>
        <ul>`;
  const sourcesStart = map.sourcesContent[routeIndex].indexOf(
    '<section className="about-section" id="sources">',
  );
  const before = map.sourcesContent[routeIndex].slice(0, sourcesStart);
  const after = map.sourcesContent[routeIndex].slice(sourcesStart);
  if (!after.includes(sourceLinksAnchor)) throw new Error("Source links insertion point not found");
  map.sourcesContent[routeIndex] =
    before + after.replace(sourceLinksAnchor, sourceLinksWithText);
}

const sourceRatingCss = `.field-rating {
  color: var(--wine);
  white-space: nowrap;
}

.detail-rating {
  color: var(--wine);
  font-family: var(--display);
  font-size: 22px;
}

.rating-method,
.source-legend {
  margin-top: 22px;
  padding: 16px 18px;
  border-left: 4px solid var(--ochre);
  background: var(--cream);
}

.source-legend {
  font-size: 12px;
}

.source-links {
  margin-top: 16px;
  font-size: 12px;
}

.source-links a {
  font-weight: 800;
}

`;
if (!map.sourcesContent[cssIndex].includes(".field-rating {")) {
  const sourceCssAnchor = ".place-card-title {";
  if (!map.sourcesContent[cssIndex].includes(sourceCssAnchor)) {
    throw new Error("Source rating CSS anchor not found");
  }
  map.sourcesContent[cssIndex] = map.sourcesContent[cssIndex].replace(
    sourceCssAnchor,
    sourceRatingCss + sourceCssAnchor,
  );
}

fs.writeFileSync(mapPath, JSON.stringify(map));
console.log(`Added ${Object.keys(ratings).length} ratings across ${htmlFiles.length} HTML files.`);
