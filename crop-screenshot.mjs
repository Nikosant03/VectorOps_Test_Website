import { createRequire } from 'module';
const require = createRequire('file:///C:/Users/n.antoniou/AppData/Local/Temp/puppeteer-test/');
const puppeteer = require('puppeteer');

const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
await page.evaluate(() => document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible')));
await new Promise(r => setTimeout(r, 800));

const totalH = await page.evaluate(() => document.body.scrollHeight);
const step = Math.floor(totalH / 8);
const dir = 'H:/My Drive/AI PROJECTS/Website/temporary screenshots/my-';

for (let i = 0; i < 8; i++) {
  await page.screenshot({ path: `${dir}${i+1}.png`, clip: { x: 0, y: i * step, width: 1440, height: step + 20 } });
}

await browser.close();
console.log('Done. Total height:', totalH);
