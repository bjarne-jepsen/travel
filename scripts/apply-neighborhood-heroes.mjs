import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const bundlePath = path.join(root, "assets/index-DHAoFk1x.js");
const mapPath = `${bundlePath}.map`;
const oldBundle = fs.readFileSync(bundlePath, "utf8");

function syncInlineBundles(bundle) {
  let htmlCount = 0;
  for (const file of fs.readdirSync(root, { recursive: true })) {
    if (typeof file !== "string" || !file.endsWith(".html")) continue;
    const absolute = path.join(root, file);
    const html = fs.readFileSync(absolute, "utf8");
    let replaced = false;
    const next = html.replace(/<script>([\s\S]*?)<\/script>/g, (match, body) => {
      if (
        replaced ||
        !body.includes("createElement(`style`)") ||
        !body.includes("Porto Field Notes")
      ) {
        return match;
      }
      replaced = true;
      return `<script>${bundle}</script>`;
    });
    if (!replaced || next === html) continue;
    fs.writeFileSync(absolute, next);
    htmlCount += 1;
  }
  return htmlCount;
}

if (oldBundle.includes("className:`area-image-credit`")) {
  const htmlCount = syncInlineBundles(oldBundle);
  console.log(`Neighborhood heroes are already installed; synchronized ${htmlCount} HTML files.`);
  process.exit(0);
}

const areas = [
  {
    accent: "#9d3c35",
    image: "/images/porto-ribeira.webp",
    alt: "Dom Luís I Bridge, Ribeira and the Douro seen from Vila Nova de Gaia",
    credit: "Dale Cruse",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Ponte_de_Dom_Lu%C3%ADs_I_and_Ribeira,_Porto_(54795128175).jpg",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
  {
    accent: "#d17a49",
    image: "/images/bolhao.webp",
    alt: "The restored galleries and market floor inside Mercado do Bolhão",
    credit: "Vitor Oliveira",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Mercado_do_Bolh%C3%A3o_-_Porto_-_Portugal_%F0%9F%87%B5%F0%9F%87%B9_(53680000763).jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    accent: "#3f6f68",
    image: "/images/neighborhood-cedofeita.jpg",
    alt: "Traditional wooden shopfronts and pavement cafés on Rua de Cedofeita",
    credit: "-wuppertaler",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:POR_Porto_Rua_de_Cedofeita_04.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    accent: "#b99a56",
    image: "/images/neighborhood-bonfim.jpg",
    alt: "Tiled chapel and residential street near Heroísmo in Bonfim",
    credit: "Aleksandr Zykov",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Porto_(11814214246).jpg",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    accent: "#315b78",
    image: "/images/serralves.webp",
    alt: "A tree-lined path through the gardens of Serralves",
    credit: "Rafael Ojea",
    creditUrl: "https://www.flickr.com/photos/41550103@N02/21016749441",
    license: "CC BY-SA 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
  },
  {
    accent: "#24506d",
    image: "/images/foz-lighthouse.webp",
    alt: "Felgueiras Lighthouse silhouetted against the Atlantic sunset",
    credit: "Islander61",
    creditUrl:
      "https://commons.wikimedia.org/wiki/File:Felgueiras_Lighthouse_near_Porto,_Portugal.jpg",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  {
    accent: "#7c3046",
    image: "/images/jardim-do-morro.webp",
    alt: "Sunset gathering at Jardim do Morro with Porto across the Douro",
    credit: "Ridiculopathy",
    creditUrl: "https://commons.wikimedia.org/?curid=162897274",
    license: "CC0 1.0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
  },
];

function runtimeFields(area) {
  return [
    `accent:\`${area.accent}\``,
    `image:\`${area.image}\``,
    `imageAlt:\`${area.alt}\``,
    `imageCredit:\`${area.credit}\``,
    `imageCreditUrl:\`${area.creditUrl}\``,
    `imageLicense:\`${area.license}\``,
    `imageLicenseUrl:\`${area.licenseUrl}\``,
  ].join(",");
}

function sourceFields(area) {
  return [
    `    accent: "${area.accent}",`,
    `    image: "${area.image}",`,
    `    imageAlt: "${area.alt}",`,
    `    imageCredit: "${area.credit}",`,
    `    imageCreditUrl: "${area.creditUrl}",`,
    `    imageLicense: "${area.license}",`,
    `    imageLicenseUrl: "${area.licenseUrl}",`,
  ].join("\n");
}

function replaceOnce(text, before, after, label) {
  const index = text.indexOf(before);
  if (index === -1) throw new Error(`Could not find ${label}`);
  if (text.indexOf(before, index + before.length) !== -1) {
    throw new Error(`Expected one match for ${label}`);
  }
  return text.slice(0, index) + after + text.slice(index + before.length);
}

let bundle = oldBundle;

bundle = replaceOnce(
  bundle,
  ".site{min-height:100vh;overflow:hidden}",
  ".site{min-height:100vh;overflow-x:clip}",
  "sticky-safe site overflow",
);

const oldAreaCss =
  ".area-layout{border-top:1px solid var(--ink);border-left:1px solid var(--ink);grid-template-columns:minmax(250px,.32fr) minmax(0,1fr);display:grid}.area-index{flex-direction:column;display:flex}.area-index button{appearance:none;border:0;border-right:1px solid var(--ink);border-bottom:1px solid var(--ink);background:var(--paper-light);cursor:pointer;text-align:left;grid-template-columns:40px 1fr;align-items:center;min-height:76px;padding:0 20px;display:grid}.area-index button span{font-size:9px;font-weight:800}.area-index button strong{font-family:var(--display);font-size:22px;font-weight:400}.area-index button.active{background:var(--ink);color:#fff}.area-detail{border-right:1px solid var(--ink);border-bottom:1px solid var(--ink);background:var(--paper-light);min-width:0}.area-title-block{border-bottom:1px solid var(--ink);box-shadow:inset 12px 0 0 var(--area-accent);padding:54px}.area-title-block p{color:var(--wine);letter-spacing:.14em;text-transform:uppercase;margin:0 0 12px;font-size:10px;font-weight:800}.area-title-block h2{font-family:var(--display);letter-spacing:-.065em;margin:0;font-size:clamp(56px,7vw,110px);font-weight:400;line-height:.82}.area-character{max-width:870px;font-family:var(--display);margin:0;padding:52px 54px;font-size:clamp(24px,3vw,38px);line-height:1.35}";

const newAreaCss =
  ".area-layout{border-top:1px solid var(--ink);border-left:1px solid var(--ink);grid-template-columns:minmax(250px,.32fr) minmax(0,1fr);align-items:start;display:grid}.area-index{scrollbar-color:var(--wine) transparent;overscroll-behavior:contain;flex-direction:column;align-self:start;max-height:calc(100vh - 76px);display:flex;position:sticky;top:76px;overflow-y:auto}.area-index button{appearance:none;border:0;border-right:1px solid var(--ink);border-bottom:1px solid var(--ink);background:var(--paper-light);cursor:pointer;text-align:left;grid-template-columns:40px 1fr;align-items:center;min-height:76px;padding:0 20px;display:grid}.area-index button span{font-size:9px;font-weight:800}.area-index button strong{font-family:var(--display);font-size:22px;font-weight:400}.area-index button.active{background:var(--ink);color:#fff}.area-detail{border-right:1px solid var(--ink);border-bottom:1px solid var(--ink);background:var(--paper-light);min-width:0}.area-title-block{background:var(--blue-deep);border-bottom:1px solid var(--ink);box-shadow:inset 12px 0 0 var(--area-accent);isolation:isolate;min-height:clamp(460px,58vw,690px);margin:0;position:relative;overflow:hidden;animation:.5s cubic-bezier(.2,.7,.2,1) area-hero-in}.area-title-block:after{z-index:-1;content:\"\";background:linear-gradient(180deg,#071b2629 8%,#071b2670 48%,#071b26ed 100%),linear-gradient(90deg,#071b268f 0%,transparent 70%);position:absolute;inset:0}.area-title-block>img{z-index:-2;object-fit:cover;filter:saturate(.84) contrast(1.05);width:100%;height:100%;position:absolute;inset:0}.area-title-copy{color:#fff;flex-direction:column;justify-content:flex-end;min-height:inherit;padding:clamp(42px,6vw,76px) clamp(34px,5vw,64px) clamp(76px,8vw,104px);display:flex}.area-title-copy>p:first-child{color:#f0c879;letter-spacing:.14em;text-transform:uppercase;margin:0 0 16px;font-size:10px;font-weight:800}.area-title-block h2{font-family:var(--display);letter-spacing:-.065em;text-wrap:balance;max-width:900px;margin:0;font-size:clamp(56px,7vw,110px);font-weight:400;line-height:.82;text-shadow:0 2px 20px #0006}.area-title-block .area-character{color:#fff;text-wrap:balance;max-width:820px;font-family:var(--display);margin:24px 0 0;padding:0;font-size:clamp(20px,2.2vw,31px);line-height:1.28;text-shadow:0 1px 12px #0008}.area-image-credit{z-index:2;background:#f2eadbe8;color:var(--ink);letter-spacing:.06em;text-transform:uppercase;-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);padding:10px 14px;font-size:8px;font-weight:800;line-height:1.4;position:absolute;right:0;bottom:0}.area-image-credit a{text-underline-offset:3px;text-decoration:underline}@keyframes area-hero-in{0%{opacity:.72;transform:translateY(8px)}to{opacity:1;transform:none}}";

bundle = replaceOnce(bundle, oldAreaCss, newAreaCss, "neighborhood CSS");

const oldMobileCss =
  ".area-layout{grid-template-columns:1fr}.area-index{scrollbar-width:none;flex-direction:row;overflow-x:auto}.area-index button{min-width:180px;min-height:64px}.area-title-block,.area-character{padding:34px 26px}.area-title-block h2{font-size:62px}";
const newMobileCss =
  ".area-layout{grid-template-columns:1fr}.area-index{scrollbar-width:none;flex-direction:row;max-height:none;position:static;overflow-x:auto;overflow-y:hidden}.area-index button{min-width:180px;min-height:64px}.area-title-block{min-height:520px;padding:0}.area-title-copy{padding:34px 26px 76px}.area-title-block h2{font-size:clamp(46px,14vw,62px)}.area-title-block .area-character{font-size:20px}.area-image-credit{max-width:100%;font-size:7px}";
bundle = replaceOnce(bundle, oldMobileCss, newMobileCss, "mobile neighborhood CSS");

for (const area of areas) {
  bundle = replaceOnce(
    bundle,
    `accent:\`${area.accent}\``,
    runtimeFields(area),
    `runtime neighborhood ${area.accent}`,
  );
}

const oldRuntimeMarkup =
  "(0,b.jsxs)(`div`,{className:`area-title-block`,children:[(0,b.jsx)(`p`,{children:n.kicker}),(0,b.jsx)(`h2`,{children:n.name})]}),(0,b.jsx)(`p`,{className:`area-character`,children:n.character})";
const newRuntimeMarkup =
  "(0,b.jsxs)(`figure`,{className:`area-title-block`,children:[(0,b.jsx)(`img`,{src:ne(n.image),alt:n.imageAlt||``,loading:`eager`}),(0,b.jsxs)(`div`,{className:`area-title-copy`,children:[(0,b.jsx)(`p`,{children:n.kicker}),(0,b.jsx)(`h2`,{children:n.name}),(0,b.jsx)(`p`,{className:`area-character`,children:n.character})]}),(0,b.jsxs)(`figcaption`,{className:`area-image-credit`,children:[`Photo: `,(0,b.jsx)(`a`,{href:n.imageCreditUrl,target:`_blank`,rel:`noreferrer`,children:n.imageCredit}),` · `,(0,b.jsx)(`a`,{href:n.imageLicenseUrl,target:`_blank`,rel:`noreferrer`,children:n.imageLicense})]})]},n.slug)";
bundle = replaceOnce(bundle, oldRuntimeMarkup, newRuntimeMarkup, "runtime hero markup");

const map = JSON.parse(fs.readFileSync(mapPath, "utf8"));

map.sourcesContent[8] = replaceOnce(
  map.sourcesContent[8],
  ".site {\n  min-height: 100vh;\n  overflow: hidden;\n}",
  ".site {\n  min-height: 100vh;\n  overflow-x: clip;\n}",
  "source sticky-safe site overflow",
);

const sourceAreaStart = map.sourcesContent[8].indexOf(".area-layout {");
const sourceAreaEnd = map.sourcesContent[8].indexOf(".area-facts {", sourceAreaStart);
if (sourceAreaStart === -1 || sourceAreaEnd === -1) {
  throw new Error("Could not locate source neighborhood CSS");
}
const sourceAreaCss = `.area-layout {
  display: grid;
  grid-template-columns: minmax(250px, 0.32fr) minmax(0, 1fr);
  align-items: start;
  border-top: 1px solid var(--ink);
  border-left: 1px solid var(--ink);
}

.area-index {
  position: sticky;
  top: 76px;
  display: flex;
  max-height: calc(100vh - 76px);
  align-self: start;
  overflow-y: auto;
  overscroll-behavior: contain;
  flex-direction: column;
  scrollbar-color: var(--wine) transparent;
}

.area-index button {
  appearance: none;
  display: grid;
  min-height: 76px;
  padding: 0 20px;
  grid-template-columns: 40px 1fr;
  align-items: center;
  border: 0;
  border-right: 1px solid var(--ink);
  border-bottom: 1px solid var(--ink);
  background: var(--paper-light);
  cursor: pointer;
  text-align: left;
}

.area-index button span {
  font-size: 9px;
  font-weight: 800;
}

.area-index button strong {
  font-family: var(--display);
  font-size: 22px;
  font-weight: 400;
}

.area-index button.active {
  background: var(--ink);
  color: white;
}

.area-detail {
  min-width: 0;
  border-right: 1px solid var(--ink);
  border-bottom: 1px solid var(--ink);
  background: var(--paper-light);
}

.area-title-block {
  position: relative;
  isolation: isolate;
  min-height: clamp(460px, 58vw, 690px);
  margin: 0;
  overflow: hidden;
  border-bottom: 1px solid var(--ink);
  background: var(--blue-deep);
  box-shadow: inset 12px 0 0 var(--area-accent);
  animation: area-hero-in 0.5s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.area-title-block::after {
  position: absolute;
  z-index: -1;
  inset: 0;
  content: "";
  background:
    linear-gradient(180deg, rgba(7, 27, 38, 0.16) 8%, rgba(7, 27, 38, 0.44) 48%, rgba(7, 27, 38, 0.93) 100%),
    linear-gradient(90deg, rgba(7, 27, 38, 0.56) 0%, transparent 70%);
}

.area-title-block > img {
  position: absolute;
  z-index: -2;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: saturate(0.84) contrast(1.05);
}

.area-title-copy {
  display: flex;
  min-height: inherit;
  padding: clamp(42px, 6vw, 76px) clamp(34px, 5vw, 64px) clamp(76px, 8vw, 104px);
  flex-direction: column;
  justify-content: flex-end;
  color: white;
}

.area-title-copy > p:first-child {
  margin: 0 0 16px;
  color: #f0c879;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.area-title-block h2 {
  max-width: 900px;
  margin: 0;
  font-family: var(--display);
  font-size: clamp(56px, 7vw, 110px);
  font-weight: 400;
  letter-spacing: -0.065em;
  line-height: 0.82;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.4);
  text-wrap: balance;
}

.area-title-block .area-character {
  max-width: 820px;
  margin: 24px 0 0;
  padding: 0;
  color: white;
  font-family: var(--display);
  font-size: clamp(20px, 2.2vw, 31px);
  line-height: 1.28;
  text-shadow: 0 1px 12px rgba(0, 0, 0, 0.53);
  text-wrap: balance;
}

.area-image-credit {
  position: absolute;
  z-index: 2;
  right: 0;
  bottom: 0;
  padding: 10px 14px;
  background: rgba(242, 234, 219, 0.91);
  color: var(--ink);
  font-size: 8px;
  font-weight: 800;
  letter-spacing: 0.06em;
  line-height: 1.4;
  text-transform: uppercase;
  backdrop-filter: blur(10px);
}

.area-image-credit a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

@keyframes area-hero-in {
  from {
    opacity: 0.72;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
}

`;
map.sourcesContent[8] =
  map.sourcesContent[8].slice(0, sourceAreaStart) +
  sourceAreaCss +
  map.sourcesContent[8].slice(sourceAreaEnd);

const oldSourceMobile = `  .area-layout {
    grid-template-columns: 1fr;
  }

  .area-index {
    overflow-x: auto;
    flex-direction: row;
    scrollbar-width: none;
  }

  .area-index button {
    min-width: 180px;
    min-height: 64px;
  }

  .area-title-block,
  .area-character {
    padding: 34px 26px;
  }

  .area-title-block h2 {
    font-size: 62px;
  }`;
const newSourceMobile = `  .area-layout {
    grid-template-columns: 1fr;
  }

  .area-index {
    position: static;
    max-height: none;
    overflow-x: auto;
    overflow-y: hidden;
    flex-direction: row;
    scrollbar-width: none;
  }

  .area-index button {
    min-width: 180px;
    min-height: 64px;
  }

  .area-title-block {
    min-height: 520px;
    padding: 0;
  }

  .area-title-copy {
    padding: 34px 26px 76px;
  }

  .area-title-block h2 {
    font-size: clamp(46px, 14vw, 62px);
  }

  .area-title-block .area-character {
    font-size: 20px;
  }

  .area-image-credit {
    max-width: 100%;
    font-size: 7px;
  }`;
map.sourcesContent[8] = replaceOnce(
  map.sourcesContent[8],
  oldSourceMobile,
  newSourceMobile,
  "source mobile neighborhood CSS",
);

for (const area of areas) {
  map.sourcesContent[10] = replaceOnce(
    map.sourcesContent[10],
    `    accent: "${area.accent}",`,
    sourceFields(area),
    `source neighborhood ${area.accent}`,
  );
}

const oldSourceMarkup = `          <div className="area-title-block">
            <p>{area.kicker}</p>
            <h2>{area.name}</h2>
          </div>
          <p className="area-character">{area.character}</p>`;
const newSourceMarkup = `          <figure className="area-title-block" key={area.slug}>
            <img src={assetUrl(area.image)} alt={area.imageAlt || ""} loading="eager" />
            <div className="area-title-copy">
              <p>{area.kicker}</p>
              <h2>{area.name}</h2>
              <p className="area-character">{area.character}</p>
            </div>
            <figcaption className="area-image-credit">
              Photo: <a href={area.imageCreditUrl} target="_blank" rel="noreferrer">{area.imageCredit}</a>
              {" · "}
              <a href={area.imageLicenseUrl} target="_blank" rel="noreferrer">{area.imageLicense}</a>
            </figcaption>
          </figure>`;
map.sourcesContent[16] = replaceOnce(
  map.sourcesContent[16],
  oldSourceMarkup,
  newSourceMarkup,
  "source hero markup",
);

fs.writeFileSync(bundlePath, bundle);
fs.writeFileSync(mapPath, `${JSON.stringify(map)}\n`);

const htmlCount = syncInlineBundles(bundle);

console.log(`Installed seven neighborhood heroes and updated ${htmlCount} HTML files.`);
