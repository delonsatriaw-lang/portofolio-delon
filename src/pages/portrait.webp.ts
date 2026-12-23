import { createRequire } from "node:module";
import path from "node:path";
import type { APIRoute } from "astro";

// Builds /portrait.webp from the ID photo, with its red backdrop removed.
const SOURCE = path.resolve("public/Delon pic.jpg");
const BACKDROP = [219, 0, 8];

// sharp ships with Astro, so load it from there
const fromProject = createRequire(path.resolve("package.json"));
const fromAstro = createRequire(fromProject.resolve("astro/package.json"));
const sharp = fromAstro("sharp");

const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value));

export const GET: APIRoute = async () => {
  const { data, info } = await sharp(SOURCE)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height } = info;

  const redness = (i: number) =>
    data[i * 4] - Math.max(data[i * 4 + 1], data[i * 4 + 2]);

  // Blur a rough mask to tell the edges from the inside of the figure
  const rough = Buffer.alloc(width * height);
  for (let i = 0; i < rough.length; i++) rough[i] = redness(i) < 100 ? 255 : 0;
  const inside = await sharp(rough, { raw: { width, height, channels: 1 } })
    .blur(7)
    .extractChannel(0)
    .raw()
    .toBuffer();

  for (let i = 0; i < rough.length; i++) {
    if (inside[i] > 251) continue;
    const p = i * 4;
    const share = clamp((205 - redness(i)) / 190, 1);
    // Subtract the backdrop's share of the colour from edge pixels
    for (let c = 0; c < 3; c++) {
      const colour = data[p + c] - (1 - share) * BACKDROP[c];
      data[p + c] = clamp(colour / Math.max(share, 0.05), 255);
    }
    // Skin keeps more warmth than the white shirt and dark hair
    const strongest = Math.max(data[p + 1], data[p + 2]);
    const isSkin = strongest > 85 && strongest < 185 && i < 880 * width;
    data[p] = Math.min(data[p], strongest + (isSkin ? 38 : 10));
    data[p + 3] = 255 * clamp((share - 0.45) / 0.45, 1);
  }

  const image = await sharp(data, { raw: info })
    .extract({ left: 0, top: 260, width: 960, height: 1020 })
    .webp({ quality: 88 })
    .toBuffer();

  return new Response(image, { headers: { "Content-Type": "image/webp" } });
};
