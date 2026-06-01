import { chromium } from '@playwright/test';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

await page.goto('http://localhost:3000', { waitUntil: 'networkidle', timeout: 30000 });

// Wait for loader to finish (it has a delay of ~2.8s)
await page.waitForTimeout(4000);

// Screenshot hero
await page.screenshot({ path: 'verify-hero.png', fullPage: false });

// Scroll to About section
await page.evaluate(() => {
  document.querySelector('#about')?.scrollIntoView({ behavior: 'instant' });
});
await page.waitForTimeout(1500);

// Screenshot about
await page.screenshot({ path: 'verify-about.png', fullPage: false });

// Check if carousel track exists and has children
const trackInfo = await page.evaluate(() => {
  const section = document.querySelector('#about');
  const track = section?.querySelector('.flex');
  const cards = track?.children;
  const trackEl = track;
  const computed = trackEl ? window.getComputedStyle(trackEl) : null;
  return {
    sectionExists: !!section,
    sectionOpacity: section ? window.getComputedStyle(section).opacity : 'N/A',
    sectionTransform: section ? window.getComputedStyle(section).transform : 'N/A',
    trackExists: !!track,
    cardCount: cards?.length ?? 0,
    trackTransform: computed?.transform ?? 'N/A',
    firstCardWidth: cards?.[0] ? cards[0].offsetWidth : 0,
    overflow: section ? window.getComputedStyle(section).overflow : 'N/A',
  };
});

console.log('Track info:', JSON.stringify(trackInfo, null, 2));

// Also scroll more to trigger the entry animation
await page.evaluate(() => window.scrollBy(0, 300));
await page.waitForTimeout(1500);
await page.screenshot({ path: 'verify-about-scrolled.png', fullPage: false });

await browser.close();
console.log('Done');
