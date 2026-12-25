// Makes public/assets/cards/*.webp from the drawings beside this file: node scripts/card-faces/make.mjs
import { readFileSync, readdirSync } from 'node:fs';
import sharp from 'sharp';
const here = new URL('.', import.meta.url).pathname;
await Promise.all(readdirSync(here).filter(name => name.endsWith('.svg')).map(name =>
  sharp(readFileSync(here + name), { density: 144 }).resize(960).webp({ quality: 90 }).toFile(`${here}../../public/assets/cards/${name.replace('.svg', '.webp')}`)));
