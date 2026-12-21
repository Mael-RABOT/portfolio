/**
 * Generates the favicons and the LinkedIn banner from the site's own fonts and colours.
 *
 *   npm run brand
 *
 * Renders in headless Chrome (see chrome.mjs) with Major Mono Display and JetBrains Mono
 * loaded from node_modules, so the glyphs are exactly the site's.
 *   public/favicon.png           64x64, browser tab
 *   public/apple-touch-icon.png  180x180, phone home screen
 *   public/icon-512.png          512x512, large uses
 *   brand/linkedin-banner.png    3168x792 (LinkedIn's 1584x396 at 2x, sharper once uploaded)
 *
 * Favicon: "MR", both letters in their stylised form (lab favicon f6, weight w1).
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { launchChrome } from './chrome.mjs';

const COLORS = { ink: '#0A0A0A', bone: '#EDEDEA', muted: '#8E8E8A' };

const font = async (file) =>
  `data:font/woff2;base64,${(await readFile(new URL(`../node_modules/@fontsource/${file}`, import.meta.url))).toString('base64')}`;

const FONTS_CSS = `
  @font-face { font-family: 'Major Mono Display'; src: url(${await font('major-mono-display/files/major-mono-display-latin-400-normal.woff2')}) format('woff2'); }
  @font-face { font-family: 'JetBrains Mono'; src: url(${await font('jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2')}) format('woff2'); }
`;

/** Same rule as src/theme/glyphs.ts: lowercase, then only "argvwxm" take the stylised (uppercase) form. */
const mm = (text) => text.toLowerCase().replace(/[argvwxm]/g, (c) => c.toUpperCase());

const browser = await launchChrome();
try {
  const page = await browser.newPage();

  // ------------------------------------------------------------ favicons
  await page.setContent(`<style>${FONTS_CSS}</style><span style="font-family:'Major Mono Display'">MR</span>`);
  await page.evaluate(() => document.fonts.ready);
  const icons = await page.evaluate(({ ink, bone }) => {
    // Drawn at 512px, then shrunk in halving steps (keeps the thin strokes, like the lab preview)
    const big = document.createElement('canvas');
    big.width = big.height = 512;
    const x = big.getContext('2d');
    x.fillStyle = ink;
    x.fillRect(0, 0, 512, 512);
    x.font = "250px 'Major Mono Display'";
    x.textAlign = 'center';
    const m = x.measureText('MR');
    const y = 256 + (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent) / 2 - m.actualBoundingBoxDescent;
    x.fillStyle = bone;
    x.strokeStyle = bone;
    x.lineWidth = 14; // w1: thickens the hairline glyph so it survives 16px
    x.fillText('MR', 256, y);
    x.strokeText('MR', 256, y);

    const shrink = (size) => {
      let cur = big;
      while (cur.width / 2 >= size) {
        const n = document.createElement('canvas');
        n.width = n.height = cur.width / 2;
        const g = n.getContext('2d');
        g.imageSmoothingQuality = 'high';
        g.drawImage(cur, 0, 0, n.width, n.height);
        cur = n;
      }
      const out = document.createElement('canvas');
      out.width = out.height = size;
      const g = out.getContext('2d');
      g.imageSmoothingQuality = 'high';
      g.drawImage(cur, 0, 0, size, size);
      return out.toDataURL('image/png');
    };
    return { 64: shrink(64), 180: shrink(180), 512: shrink(512) };
  }, COLORS);

  const save = (file, dataUrl) => writeFile(file, Buffer.from(dataUrl.split(',')[1], 'base64'));
  await save('public/favicon.png', icons[64]);
  await save('public/apple-touch-icon.png', icons[180]);
  await save('public/icon-512.png', icons[512]);
  console.log('Favicons: public/favicon.png, public/apple-touch-icon.png, public/icon-512.png');

  // ------------------------------------------------------------ LinkedIn banner
  // 1584x396. LinkedIn puts the profile photo over the bottom-left, so everything sits on the right.
  // Same composition as the home hero: name with a vertical dimension line on its left and a
  // horizontal one under it, carrying the position.
  await page.setViewport({ width: 1584, height: 396, deviceScaleFactor: 2 });
  await page.setContent(`<!doctype html><html><head><style>
    ${FONTS_CSS}
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { width: 1584px; height: 396px; background: ${COLORS.ink}; color: ${COLORS.bone}; position: relative; overflow: hidden; }
    .dims { position: absolute; right: 96px; top: 108px; will-change: transform; /* own layer: grey anti-aliasing, no ClearType colour fringes */ display: grid; grid-template-columns: auto auto; column-gap: 26px; }
    .v { grid-row: 1; grid-column: 1; width: 13px; border-left: 1px solid ${COLORS.muted}; position: relative; }
    .v::before, .v::after { content: ''; position: absolute; left: -7px; width: 13px; border-top: 1px solid ${COLORS.muted}; }
    .v::before { top: 0; } .v::after { bottom: 0; }
    .name { grid-row: 1; grid-column: 2; font: 400 128px/0.95 'Major Mono Display'; white-space: nowrap; }
    .h { grid-row: 2; grid-column: 1 / 3; margin-top: 30px; display: flex; align-items: center; gap: 18px;
         font: 400 20px 'Major Mono Display'; color: ${COLORS.muted}; letter-spacing: 0.04em; }
    .h::before, .h::after { content: ''; flex: 1; height: 13px; border-top: 1px solid ${COLORS.muted}; margin-top: 13px; }
    .h::before { border-left: 1px solid ${COLORS.muted}; }
    .h::after { border-right: 1px solid ${COLORS.muted}; }
  </style></head><body>
    <div class="dims">
      <span class="v"></span>
      <div class="name">${mm('Maël Rabot')}</div>
      <div class="h">${mm('Software engineer')}</div>
    </div>
  </body></html>`);
  await page.evaluate(() => document.fonts.ready);
  await mkdir('brand', { recursive: true });
  await page.screenshot({ path: 'brand/linkedin-banner.png' });
  console.log('LinkedIn banner: brand/linkedin-banner.png');
} finally {
  await browser.close();
}
