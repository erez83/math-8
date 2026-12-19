// Builds the app icons from scripts/icon-source.jpg (the artwork Erez chose, 1024×1024).
// The artwork is a dark rounded square on a white background. We cut out the square
// and fill its rounded corners with the same dark blue, so iOS / Android can apply
// their own corner shape without white edges showing.
import { Resvg } from '@resvg/resvg-js';
import { readFileSync, writeFileSync } from 'node:fs';

// Measured on the source image: square from 135 to 888, corner radius ≈ 140.
const X = 135;
const SIZE = 754;
const RADIUS = 140;
const INSET = 3; // skip the anti-aliased edge
const BG = '#172b45';

const jpg = readFileSync('scripts/icon-source.jpg').toString('base64');
const view = `${X + INSET} ${X + INSET} ${SIZE - 2 * INSET} ${SIZE - 2 * INSET}`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="${view}">
  <defs><clipPath id="c"><rect x="${X}" y="${X}" width="${SIZE}" height="${SIZE}" rx="${RADIUS}"/></clipPath></defs>
  <rect x="0" y="0" width="1024" height="1024" fill="${BG}"/>
  <image x="0" y="0" width="1024" height="1024" clip-path="url(#c)" xlink:href="data:image/jpeg;base64,${jpg}"/>
</svg>`;

const sizes = { 'icon-192.png': 192, 'icon-512.png': 512, 'apple-touch-icon.png': 180, 'favicon-64.png': 64 };
for (const [name, size] of Object.entries(sizes)) {
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
  writeFileSync(`public/icons/${name}`, png);
  console.log('wrote', name);
}
