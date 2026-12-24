const playwrightPath = process.env.PLAYWRIGHT_CORE_PATH || 'playwright-core';
const { chromium } = await import(playwrightPath);
import { execSync } from 'node:child_process';
const exe = process.env.CHROME_PATH || execSync("find ~/.cache/hyperframes/chrome -type f -name chrome-headless-shell | head -1", {encoding:'utf8'}).trim();
const browser = await chromium.launch({ executablePath: exe, args: ['--no-sandbox','--enable-unsafe-webgpu','--use-vulkan=swiftshader','--enable-features=Vulkan'] });
const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
page.on('console', m => console.log('console', m.type(), m.text()));
page.on('pageerror', e => console.log('pageerror', e.message));
await page.goto(new URL('./dist/index.html?qa=1', import.meta.url).href);
await page.waitForFunction(() => window.__qaStats, null, { timeout: 60000 }).catch(() => {}); console.log('qa', await page.evaluate(()=>({qa:window.__qaStats, errors:window.__gpuErrors})));
console.log('debug', await page.evaluate(() => window.__kepiDebug));
console.log('stats', await page.evaluate(() => [...document.querySelectorAll('.stat')].map(e=>e.textContent)));
await page.keyboard.down('ArrowUp');
await page.waitForTimeout(1200);
await page.keyboard.up('ArrowUp');
console.log('after move', await page.evaluate(() => ({pos:[window.__kepiDebug.state[6],window.__kepiDebug.state[7]], score:window.__kepiDebug.state[3], collected:window.__kepiDebug.state[15]})));

console.log('canvas capture', await page.evaluate(async () => {
  const c=document.querySelector('#game');
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const url=c.toDataURL('image/png');
  window.__capture=url; return {len:url.length, head:url.slice(0,40), w:c.width,h:c.height};
}));

const capture=await page.evaluate(()=>window.__capture);
await import('node:fs').then(fs=>fs.writeFileSync('canvas-capture.png', Buffer.from(capture.split(',')[1],'base64')));
await page.screenshot({ path: 'screenshot.png' });
await browser.close();
