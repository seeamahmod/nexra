// Converts the Figma PNG exports in src/assets/img into WebP (photos at 2x display size).
import sharp from "sharp";
import { readdir, unlink } from "node:fs/promises";
import { join } from "node:path";

import { fileURLToPath } from "node:url";
const dir = fileURLToPath(new URL("../src/assets/img/", import.meta.url));
const files = (await readdir(dir)).filter((f) => f.endsWith(".png"));
for (const f of files) {
  const src = join(dir, f);
  const out = src.replace(/\.png$/, ".webp");
  const isAvatar = f.startsWith("avatar");
  const isCard = f.startsWith("testimonial");
  await sharp(src)
    .resize({ width: isAvatar ? 96 : isCard ? 800 : 1400, withoutEnlargement: true })
    .webp({ quality: isAvatar ? 85 : 78 })
    .toFile(out);
  await unlink(src);
  console.log("optimized", f);
}
