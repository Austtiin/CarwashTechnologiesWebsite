// Renders the square tab-icon mark and the link preview card. Run by hand after a
// brand change (needs Google Chrome): node scripts/render-brand-images.js
const fs = require('fs');
const path = require('path');
const { chromium } = require('../web/node_modules/playwright');

const web = path.resolve(__dirname, '../web');
const data = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(web, file)).toString('base64')}`;
const font = `@font-face{font-family:friz;src:url(${data('src/app/fonts/Friz Quadrata Bold.ttf', 'font/ttf')})}`;

const mark = `<style>${font}
html,body{margin:0;background:transparent}
.m{width:512px;height:512px;border-radius:96px;background:linear-gradient(180deg,#fff04a,#f0da11 55%,#d9c200);
box-shadow:inset 0 0 0 22px #0f172a;display:flex;align-items:center;justify-content:center}
.t{font:232px/1 friz;color:#0b0b0b;letter-spacing:-10px;margin:14px 10px 0 0}
</style><div class="m"><span class="t">CW</span></div>`;

const card = `<style>${font}
html,body{margin:0}
.c{width:1200px;height:630px;position:relative;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#fff}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:right center;transform:scale(1.14);transform-origin:40% 0}
.s{position:absolute;inset:0;background:linear-gradient(90deg,#020617 0%,rgba(2,6,23,.94) 48%,rgba(2,6,23,.15) 100%)}
.x{position:absolute;left:72px;top:56px;width:760px}
.logo{width:300px;display:block;margin-bottom:34px}
h1{font:700 64px/1.08 Arial,Helvetica,sans-serif;margin:0 0 22px;letter-spacing:-1px}
h1 b{color:#f0da11}
p{font-size:29px;margin:0;color:#e2e8f0}
.bar{position:absolute;left:0;right:0;bottom:0;height:14px;background:#f0da11}
</style><div class="c">
<img class="bg" src="${data('public/imgs/HomeHero.webp', 'image/webp')}"><div class="s"></div>
<div class="x"><img class="logo" src="${data('public/logos/logoCWT.webp', 'image/webp')}">
<h1><b>Car wash</b> equipment,<br>service &amp; chemicals</h1>
<p>Minnesota · Wisconsin · North &amp; South Dakota</p></div><div class="bar"></div></div>`;

(async () => {
  const browser = await chromium.launch({ channel: 'chrome' });
  const render = async (html, width, height, output, options) => {
    const page = await browser.newPage({ viewport: { width, height } });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: path.join(web, 'public', output), ...options });
    await page.close();
  };
  await render(mark, 512, 512, 'logos/icon-mark.png', { omitBackground: true });
  await render(card, 1200, 630, 'share-card.jpg', { type: 'jpeg', quality: 86 });
  await browser.close();
})();
