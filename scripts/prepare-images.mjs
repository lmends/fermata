// Recorta as imagens provisórias a partir dos prints em docs/refs.
// Substituir pelos originais do dono assim que forem enviados.
import sharp from 'sharp';

const refs = 'docs/refs/';
const out = 'src/assets/';
const crop = (file, left, top, width, height) => sharp(refs + file).extract({ left, top, width, height });

const logoSrc = await crop('instagram-print-2026-12-19.png', 330, 122, 214, 214).toBuffer();
// logo em círculo (alfa) para não depender de máscara CSS
const mask = Buffer.from('<svg width="214" height="214"><circle cx="107" cy="107" r="106" fill="#fff"/></svg>');
await sharp(logoSrc).composite([{ input: mask, blend: 'dest-in' }]).png().toFile(out + 'logo.png');

await crop('brinde-borda-brigadeiro.png', 48, 585, 797, 473).jpeg({ quality: 88 }).toFile(out + 'fatia-brigadeiro.jpg');
await crop('brinde-borda-brigadeiro.png', 48, 15, 797, 330).jpeg({ quality: 88 }).toFile(out + 'brigadeiro-molheira.jpg');
await crop('instagram-print-2026-12-19.png', 86, 790, 340, 321).jpeg({ quality: 88 }).toFile(out + 'massa.jpg');

// imagem de prévia para compartilhamento (1200x630)
const slice = await crop('brinde-borda-brigadeiro.png', 48, 585, 797, 473).resize({ height: 630 }).jpeg({ quality: 90 }).toBuffer();
const logo = await sharp(out + 'logo.png').resize(220, 220).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: '#1f3a2a' } })
  .composite([{ input: slice, left: 1200 - 1062 > 0 ? 138 : 0, top: 0 }, { input: logo, left: 40, top: 40 }])
  .jpeg({ quality: 88 }).toFile('public/og.jpg');
console.log('imagens prontas');
