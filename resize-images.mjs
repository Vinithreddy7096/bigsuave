// Creates the smaller versions of public/images/session/*.webp used by
// components/photo.tsx. Run after adding or replacing a session photo.
import { readdirSync } from 'node:fs';
import sharp from 'sharp';

const dir = 'public/images/session/';
const originals = readdirSync(dir).filter((f) => /^[a-z-]+\.webp$/.test(f));
await Promise.all(
  originals.flatMap((file) =>
    [640, 1080].map((width) =>
      sharp(dir + file)
        .resize({ width })
        .webp({ quality: 80 })
        .toFile(dir + file.replace('.webp', `-${width}.webp`)),
    ),
  ),
);
