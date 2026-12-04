import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { basename, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = resolve(fileURLToPath(new URL('..', import.meta.url)));
const publicDir = join(root, 'public');
const mediaDir = join(publicDir, 'media');
const outputDir = join(mediaDir, 'optimized');
const manifestPath = join(root, 'src', 'data', 'mediaDimensions.generated.json');

mkdirSync(outputDir, { recursive: true });

const inputs = [
  ...readdirSync(mediaDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(jpe?g)$/i.test(entry.name))
    .map((entry) => ({
      file: join(mediaDir, entry.name),
      publicUrl: `/media/${entry.name}`,
      name: basename(entry.name, extname(entry.name)),
    })),
  ...readdirSync(publicDir, { withFileTypes: true })
    .filter((entry) => entry.isFile() && /\.(jpe?g)$/i.test(entry.name))
    .map((entry) => ({
      file: join(publicDir, entry.name),
      publicUrl: `/${entry.name}`,
      name: `${basename(entry.name, extname(entry.name))}-site`,
    })),
];

const manifest = {};
const targetWidths = [96, 160, 192, 400, 500, 600, 640, 660, 800, 1200];

for (const input of inputs) {
  const buffer = readFileSync(input.file);
  const metadata = await sharp(buffer).metadata();
  const swapDimensions = metadata.orientation >= 5 && metadata.orientation <= 8;
  const width = swapDimensions ? metadata.height : metadata.width;
  const height = swapDimensions ? metadata.width : metadata.height;
  const maxWidth = Math.min(width, 1200);
  const widths = [...targetWidths.filter((candidate) => candidate < maxWidth), maxWidth];
  const fingerprint = createHash('sha256').update(buffer).digest('hex').slice(0, 10);
  const variants = [];

  for (const variantWidth of [...new Set(widths)]) {
    const filename = `${input.name}-${fingerprint}-${variantWidth}.webp`;
    await sharp(buffer)
      .rotate()
      .resize({ width: variantWidth, withoutEnlargement: true })
      .webp({ quality: 75, effort: 5 })
      .toFile(join(outputDir, filename));
    variants.push({
      width: variantWidth,
      url: `/media/optimized/${filename}`,
    });
  }

  manifest[input.publicUrl] = { width, height, variants };
}

writeFileSync(manifestPath, `${JSON.stringify(manifest)}\n`);
console.log(`Generated responsive WebP variants for ${inputs.length} JPEG images.`);
