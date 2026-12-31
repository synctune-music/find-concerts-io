import { readFile } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { SOCIAL_IMAGE } from '../src/lib/site';

const encode = async (path: string) =>
  (await readFile(new URL(`../${path}`, import.meta.url))).toString('base64');

async function main() {
  const font = await encode(
    'node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2'
  );
  const mark = await encode('public/mark.svg');
  const { width, height } = SOCIAL_IMAGE;
  // Berlin shares the mark's yellow, so it stays away from the mark's edge.
  const html = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:Archivo;src:url(data:font/woff2;base64,${font});font-weight:100 900;font-stretch:62% 125%}
*{box-sizing:border-box;margin:0}
body{width:${width}px;height:${height}px;display:flex;background:#121212;color:#f4f4f2;font-family:Archivo}
img{width:540px;height:100%;object-fit:contain;background:#ffd91a}
main{flex:1;display:flex;flex-direction:column;justify-content:space-between}
header{padding:58px 0 0 52px}
h1{font-size:124px;line-height:.88;font-weight:900;font-stretch:88%;letter-spacing:-.03em}
p{margin-top:30px;font-size:38px;line-height:1.2;font-weight:600}
ul{list-style:none;padding:0;display:grid;grid-template-columns:1fr 1fr}
li{height:92px;padding-left:52px;display:flex;align-items:center;color:#111;font-size:38px;font-weight:800;font-stretch:88%}
li:nth-child(even){padding-left:28px}
</style>
<img alt="" src="data:image/svg+xml;base64,${mark}">
<main><header><h1>Find<br>Concerts</h1><p>Rock, metal, punk<br>and hardcore gigs</p></header>
<ul><li style="background:#ff7a4d">Amsterdam<li style="background:#ffd91a">Berlin<li style="background:#7ab8ff">London<li style="background:#4fd98a">Milan</ul></main>`;

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.setContent(html);
    await page.evaluate(() => document.fonts.ready);
    const target = `public${SOCIAL_IMAGE.path}`;
    await sharp(await page.screenshot())
      .png({ palette: true, colours: 128 })
      .toFile(target);
    console.log(`Wrote ${target}`);
  } finally {
    await browser.close();
  }
}

main().catch((error: unknown) => {
  console.error('The share image could not be made:', error);
  process.exitCode = 1;
});
