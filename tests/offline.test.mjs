import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { test } from 'node:test';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

test('crew guide survives offline reopening and detects missing or damaged maps', async t => {
  // Cloudflare static assets redirect /index.html to /, so the preview does the same.
  const cloudflare = {
    name: 'cloudflare-html-handling',
    configurePreviewServer(server) {
      server.middlewares.use((request, response, next) => {
        if (request.url !== '/index.html') return next();
        response.writeHead(307, { Location: '/' }).end();
      });
    },
  };
  const server = await preview({ plugins: [cloudflare], preview: { host: '127.0.0.1', port: 0, open: false } });
  t.after(() => server.close());
  const url = server.resolvedUrls.local[0];
  const browser = await chromium.launch({ channel: 'chrome' });
  t.after(() => browser.close());
  const context = await browser.newContext({ viewport: { width: 320, height: 568 } });
  context.setDefaultTimeout(6000);
  const errors = [];
  context.on('page', page => page.on('pageerror', error => errors.push(error.message)));
  const first = await context.newPage();
  await first.goto(url);
  await first.getByText('Ready offline', { exact: true }).waitFor();
  const cached = await first.evaluate(async () => {
    const cache = await caches.open((await caches.keys())[0]);
    return (await cache.keys()).map(key => new URL(key.url).pathname.slice(1));
  });
  const output = await readdir('dist', { recursive: true, withFileTypes: true });
  const expected = output.filter(entry => entry.isFile() && entry.name !== 'sw.js')
    .map(entry => relative('dist', join(entry.parentPath, entry.name)).split(sep).join('/'));
  assert.deepEqual(cached.sort(), expected.sort());
  await first.close();

  await context.setOffline(true);
  const page = await context.newPage();
  const click = name => page.getByRole('button', { name, exact: true }).click();
  const status = label => page.locator('header').getByText(label, { exact: true }).waitFor();
  await page.goto(url);
  await status('Ready offline');
  const main = page.getByRole('main');
  const homeHelp = main.getByRole('button', { name: 'Get help now', exact: true });
  const homeHelpBox = await homeHelp.boundingBox();
  assert.ok(homeHelpBox && homeHelpBox.y + homeHelpBox.height <= 568);
  await homeHelp.click();
  await page.getByRole('heading', { name: 'Get help now', exact: true }).waitFor();
  await click('Home');
  const approachTitle = 'Our approach to drug harm reduction';
  const approachLink = () => page.getByRole('link', { name: approachTitle, exact: true }).click();
  const approachHeading = page.getByRole('heading', { name: approachTitle, exact: true });
  await approachLink();
  await approachHeading.waitFor();
  await click('Home');
  await page.getByRole('link', { name: 'About this guide', exact: true }).click();
  await approachLink();
  assert.equal(new URL(page.url()).hash, '#/our-approach');
  await page.reload();
  await status('Ready offline');
  await approachHeading.waitFor();
  assert.ok(await main.evaluate(element => element.scrollWidth <= element.clientWidth));
  await click('Use night colours');
  assert.equal(await page.locator('.app').getAttribute('data-theme'), 'night');
  await page.getByText('Because looking after each other is what community is all about.', { exact: false }).scrollIntoViewIfNeeded();
  assert.ok(await main.evaluate(element => element.scrollWidth <= element.clientWidth));
  const helpButton = await page.getByRole('button', { name: 'Get help now', exact: true }).boundingBox();
  assert.ok(helpButton && helpButton.y >= 0 && helpButton.y + helpButton.height <= 568);
  await click('Use day colours');
  await click('Home');
  await click('Support a friend');
  await page.locator('.camp-link').click();
  const map = page.locator('.map > img');
  await map.evaluate(image => image.decode());
  await click('Wider map');
  await map.evaluate(image => image.decode());
  const overview = await map.getAttribute('src');
  assert.match(overview, /overview/);
  await click('Home');
  await click('Substances');
  await page.getByRole('searchbox').fill('valium');
  await click('Diazepam (Valium)');
  assert.equal(await page.locator('.advice li').count(), 5);
  assert.deepEqual(await page.locator('table caption').allTextContents(), ['DoseRoute · Swallowed', 'Duration']);
  assert.equal(await page.locator('table').first().locator('tr').count(), 5);
  assert.match(await page.locator('.emergency').innerText(), /At Blazing Swan, get the Medics\. Anywhere else, call 000\./);
  await page.locator('.picker summary').click();
  await page.getByRole('searchbox').fill('cannabis');
  await click('Cannabis');
  assert.deepEqual(await page.locator('table caption').allTextContents(), ['DoseRoute · Smoked', 'Duration']);
  await click('Home');
  await click('Interactions');
  await page.getByLabel('First substance').selectOption('Alcohol');
  await page.getByLabel('Second substance').selectOption('GHB');
  await page.locator('.notice.serious h2', { hasText: 'Dangerous' }).waitFor();
  await page.getByText('Required Notice: Copyright TripSit (https://tripsit.me)', { exact: false }).waitFor();
  await page.getByLabel('Second substance').selectOption('LSD');
  await page.getByRole('heading', { name: 'Low Risk & Decrease' }).waitFor();
  await page.getByText('Low risk is not the same as safe', { exact: false }).waitFor();
  await click('Home');
  await click('Aftercare');
  await page.getByText('When to reach out').waitFor();
  const aftercareCall = page.getByRole('link', { name: '000', exact: true });
  assert.equal(await aftercareCall.getAttribute('href'), 'tel:000');
  await click('Get help now');
  const call = page.getByRole('link', { name: 'Call 000' });
  assert.equal(await call.getAttribute('href'), 'tel:000');
  await page.getByRole('heading', { name: 'At Blazing Swan' }).waitFor();
  await page.getByRole('heading', { name: 'Anywhere else' }).waitFor();
  // Both routes to help must fit the first screen of the smallest supported phone.
  const { y, height } = await call.boundingBox();
  assert.ok(y + height <= 568, `Call 000 ends at ${y + height}px`);

  for (const damage of ['delete', 'corrupt']) {
    await page.evaluate(async ({ overview, damage }) => {
      const cache = await caches.open((await caches.keys())[0]);
      if (damage === 'delete') await cache.delete(overview);
      else await cache.put(overview, new Response('wrong file'));
    }, { overview, damage });
    await page.reload();
    await status('Save incomplete');
    await page.getByRole('button', { name: /Offline settings/ }).click();
    await context.setOffline(false);
    await click('Save again');
    await status('Ready offline');
    await context.setOffline(true);
    await page.reload();
    await status('Ready offline');
  }
  assert.deepEqual(errors, []);
});
