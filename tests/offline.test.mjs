import assert from 'node:assert/strict';
import { readdir } from 'node:fs/promises';
import { join, relative, sep } from 'node:path';
import { test } from 'node:test';
import { chromium } from 'playwright-core';
import { preview } from 'vite';

test('crew guide survives offline reopening and detects missing or damaged maps', async t => {
  const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } });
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
  assert.equal(await page.locator('.advice li').count(), 3);
  assert.equal(await page.locator('table').count(), 0);
  await click('Home');
  await click('Interactions');
  await page.getByLabel('First substance').selectOption('Alcohol');
  await page.getByLabel('Second substance').selectOption('LSD');
  await page.getByText('No reviewed information for this pair').waitFor();
  await click('Home');
  await click('Aftercare');
  await page.getByText('When to reach out').waitFor();
  await click('Get help now');
  assert.equal(await page.getByRole('link', { name: 'Call 000' }).getAttribute('href'), 'tel:000');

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
