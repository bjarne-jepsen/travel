import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceDir = path.join(root, "images");
const outputDir = path.join(sourceDir, "responsive");
const widths = [480, 960, 1440];

export async function generateResponsiveImages() {
  fs.mkdirSync(outputDir, { recursive: true });
  const sources = fs
    .readdirSync(sourceDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(webp|jpe?g)$/i.test(entry.name))
    .map((entry) => entry.name);

  for (const filename of sources) {
    const extension = path.extname(filename).toLowerCase();
    const stem = path.basename(filename, extension);
    const input = path.join(sourceDir, filename);
    for (const width of widths) {
      const output = path.join(outputDir, `${stem}-${width}${extension}`);
      const pipeline = sharp(input).resize({ width, withoutEnlargement: false });
      if (extension === ".webp") await pipeline.webp({ quality: 78 }).toFile(output);
      else await pipeline.jpeg({ quality: 82, mozjpeg: true }).toFile(output);
    }
  }

  console.log(`Generated ${sources.length * widths.length} responsive image variants.`);
}

if (import.meta.url === `file://${process.argv[1]}`) await generateResponsiveImages();
