import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceDir = path.join(root, "images");
const outputDir = path.join(sourceDir, "responsive");
const manifestPath = path.join(root, "data", "responsive-images.json");
const runtimeManifestPath = path.join(root, "data", "responsive-candidates.json");
const manifestVersion = 2;
const targetWidths = [480, 960, 1440];
const encoderSettings = {
  webp: { quality: 78 },
  jpeg: { quality: 82, mozjpeg: true },
};
const pipelineSettings = {
  version: 1,
  targetWidths,
  resize: { withoutEnlargement: true },
  encoders: encoderSettings,
};
const pipelineHash = crypto
  .createHash("sha256")
  .update(JSON.stringify(pipelineSettings))
  .digest("hex");
const sourcePattern = /\.(webp|jpe?g)$/i;

const hashFile = (filename) =>
  crypto.createHash("sha256").update(fs.readFileSync(filename)).digest("hex");

const sourceFiles = () =>
  fs
    .readdirSync(sourceDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && sourcePattern.test(entry.name))
    .map((entry) => entry.name)
    .sort();

const readManifest = () => {
  try {
    return JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  } catch {
    return { version: 0, pipelineHash: "", images: {} };
  }
};

const readRuntimeManifest = () => {
  try {
    return JSON.parse(fs.readFileSync(runtimeManifestPath, "utf8"));
  } catch {
    return {};
  }
};

const manifestMatchesPipeline = (manifest) =>
  manifest?.version === manifestVersion && manifest?.pipelineHash === pipelineHash;

const runtimeManifestFor = (manifest) =>
  Object.fromEntries(
    Object.entries(manifest.images).map(([filename, entry]) => [filename, entry.candidates]),
  );

const candidatePath = (stem, width, extension) =>
  `/images/responsive/${stem}-${width}${extension}`;

function desiredEntry(filename, metadata, sourceHash) {
  const extension = path.extname(filename).toLowerCase();
  const stem = path.basename(filename, extension);
  const sourceWidth = metadata.width;
  const sourceHeight = metadata.height;
  if (!sourceWidth || !sourceHeight) throw new Error(`Could not read dimensions for ${filename}.`);

  const generatedWidths = targetWidths.filter((width) => width < sourceWidth);
  const candidates = generatedWidths.map((width) => ({
    src: candidatePath(stem, width, extension),
    width,
  }));

  if (sourceWidth <= targetWidths.at(-1) || candidates.length === 0) {
    candidates.push({ src: `/images/${filename}`, width: sourceWidth });
  }

  return {
    source: `/images/${filename}`,
    sourceHash,
    width: sourceWidth,
    height: sourceHeight,
    candidates,
  };
}

const entryMatches = (current, desired) =>
  current?.sourceHash === desired.sourceHash &&
  current?.width === desired.width &&
  current?.height === desired.height &&
  JSON.stringify(current?.candidates) === JSON.stringify(desired.candidates) &&
  desired.candidates.every((candidate) =>
    candidate.src.startsWith("/images/responsive/")
      ? fs.existsSync(path.join(root, candidate.src.replace(/^\/+/, "")))
      : true,
  );

async function candidateFilesMatch(entry) {
  for (const candidate of entry.candidates) {
    if (!candidate.src.startsWith("/images/responsive/")) continue;
    const filename = path.join(root, candidate.src.replace(/^\/+/, ""));
    if (!fs.existsSync(filename)) return false;
    if ((await sharp(filename).metadata()).width !== candidate.width) return false;
  }
  return true;
}

async function writeVariant(input, output, width, extension) {
  const pipeline = sharp(input).resize({ width, ...pipelineSettings.resize });
  if (extension === ".webp") await pipeline.webp(encoderSettings.webp).toFile(output);
  else await pipeline.jpeg(encoderSettings.jpeg).toFile(output);
}

export async function generateResponsiveImages() {
  fs.mkdirSync(outputDir, { recursive: true });
  fs.mkdirSync(path.dirname(manifestPath), { recursive: true });
  const previous = readManifest();
  const manifest = {
    version: manifestVersion,
    pipelineHash,
    pipeline: pipelineSettings,
    images: {},
  };
  let generated = 0;
  let reused = 0;

  for (const filename of sourceFiles()) {
    const extension = path.extname(filename).toLowerCase();
    const stem = path.basename(filename, extension);
    const input = path.join(sourceDir, filename);
    const desired = desiredEntry(filename, await sharp(input).metadata(), hashFile(input));
    manifest.images[filename] = desired;

    if (
      manifestMatchesPipeline(previous) &&
      entryMatches(previous.images?.[filename], desired) &&
      await candidateFilesMatch(desired)
    ) {
      reused += desired.candidates.filter((candidate) =>
        candidate.src.startsWith("/images/responsive/"),
      ).length;
      continue;
    }

    for (const candidate of desired.candidates) {
      if (!candidate.src.startsWith("/images/responsive/")) continue;
      await writeVariant(
        input,
        path.join(root, candidate.src.replace(/^\/+/, "")),
        candidate.width,
        extension,
      );
      generated += 1;
    }
  }

  const referenced = new Set(
    Object.values(manifest.images).flatMap((entry) =>
      entry.candidates
        .filter((candidate) => candidate.src.startsWith("/images/responsive/"))
        .map((candidate) => path.basename(candidate.src)),
    ),
  );
  let removed = 0;
  for (const filename of fs.readdirSync(outputDir)) {
    if (sourcePattern.test(filename) && !referenced.has(filename)) {
      fs.rmSync(path.join(outputDir, filename));
      removed += 1;
    }
  }

  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
  fs.writeFileSync(runtimeManifestPath, `${JSON.stringify(runtimeManifestFor(manifest), null, 2)}\n`);
  console.log(
    `Responsive media ready: ${generated} generated, ${reused} reused, ${removed} stale variants removed.`,
  );
}

export async function validateResponsiveImages() {
  const manifest = readManifest();
  const runtimeManifest = readRuntimeManifest();
  const files = sourceFiles();
  const manifestFiles = Object.keys(manifest.images || {}).sort();
  const errors = [];

  if (!manifestMatchesPipeline(manifest)) {
    errors.push("the manifest version or declared encoder pipeline is stale");
  }

  if (JSON.stringify(files) !== JSON.stringify(manifestFiles)) {
    errors.push("the source-image list does not match the manifest");
  }

  if (JSON.stringify(runtimeManifest) !== JSON.stringify(runtimeManifestFor(manifest))) {
    errors.push("the browser candidate manifest is stale");
  }

  for (const filename of files) {
    const input = path.join(sourceDir, filename);
    const current = manifest.images?.[filename];
    if (!current) continue;
    const metadata = await sharp(input).metadata();
    const desired = desiredEntry(filename, metadata, hashFile(input));
    if (!entryMatches(current, desired)) {
      errors.push(`${filename} has stale or missing responsive candidates`);
      continue;
    }
    for (const candidate of current.candidates) {
      const candidateFile = path.join(root, candidate.src.replace(/^\/+/, ""));
      if (!fs.existsSync(candidateFile)) {
        errors.push(`${candidate.src} is missing`);
        continue;
      }
      const candidateMetadata = await sharp(candidateFile).metadata();
      if (candidateMetadata.width !== candidate.width) {
        errors.push(`${candidate.src} is ${candidateMetadata.width}px but advertised as ${candidate.width}px`);
      }
      if (candidate.width > current.width) {
        errors.push(`${candidate.src} enlarges its ${current.width}px source`);
      }
    }
  }

  if (errors.length) {
    throw new Error(`Responsive image validation failed:\n- ${errors.join("\n- ")}\nRun npm run images:build.`);
  }
  console.log(`Validated ${files.length} responsive image entries without re-encoding media.`);
}

if (import.meta.url === `file://${process.argv[1]}`) await generateResponsiveImages();
