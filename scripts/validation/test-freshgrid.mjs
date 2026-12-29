import assert from 'node:assert/strict';
import { copy, languages, product, routes } from '../../extensions/freshgrid/text.js';

export async function checkFreshGrid(page, origin, visit) {
  const match = n => page.waitForFunction(count =>
    document.querySelectorAll('.sample-grid [data-fg-hidden]').length === count &&
    document.querySelector('.summary .count')?.textContent === String(count), n);
  const fit = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
  const repeat = page.locator('#switch-repeats');
  const picker = page.locator('.demo-picker');
  // A hash change updates the visible tab asynchronously. An element in
  // the outgoing hidden section can accept focus() without gaining focus.
  const toggleRepeats = async (before, after) => {
    await page.locator('#tab-filters[aria-current=page]').waitFor();
    await repeat.waitFor({ state: 'visible' });
    assert.equal(await repeat.isChecked(), before);
    await repeat.focus();
    assert.ok(await repeat.evaluate(el => el === document.activeElement));
    await repeat.press('Space');
    await match(after);
    assert.equal(await repeat.isChecked(), !before);
  };
  await visit(routes.en);
  await match(2);
  assert.equal(await repeat.isChecked(), false);
  assert.equal(await page.locator('.mast .primary').getAttribute('href'), product);
  await toggleRepeats(false, 5);
  await page.locator('button.review').click();
  await page.locator('[data-fg-revealed]').first().waitFor();
  assert.equal(await page.locator('[data-fg-revealed]').count(), 5);
  await page.locator('button.review').click();
  await match(5);
  await page.reload();
  await match(5);
  assert.equal(await repeat.isChecked(), true);
  await page.locator('.sample-title .text-link').click();
  const gallery = page.locator('[data-fg-gallery]');
  await gallery.locator('dialog').waitFor();
  assert.equal(await gallery.locator('.card').count(), 10);
  await page.keyboard.press('Escape');
  await gallery.waitFor({state: 'detached'});
  for (const lang of Object.keys(languages)) {
    if (lang !== 'en') {
      await picker.selectOption(lang);
      await page.waitForURL(origin + routes[lang]);
    }
    await match(5);
    assert.equal(await picker.inputValue(), lang);
    assert.equal(await page.locator('html').getAttribute('lang'), lang);
    assert.equal(await page.title(), copy[lang].title);
    assert.equal(await page.locator('#demo-languages a[aria-current=page]').getAttribute('lang'), lang);
    assert.ok(await fit(), lang);
  }
  await page.locator('#tab-rules').click();
  await page.locator('#rule-words').fill('sample phrase');
  await page.locator('#rule-words').press('Enter');
  await page.locator('#panel-rules .chip').first().waitFor();
  await picker.selectOption('en');
  await page.waitForURL(origin + routes.en + '#rules');
  await page.locator('#panel-rules .chip').first().waitFor();
  assert.ok((await page.locator('#panel-rules .chip').first().innerText()).includes('sample phrase'));
  await page.locator('#panel-rules .chip button').first().click();
  await page.locator('#panel-rules .chip').waitFor({ state: 'detached' });
  await page.locator('#tab-filters').click();
  await toggleRepeats(true, 2);
  assert.ok(await fit());
  console.log('Checked FreshGrid filters, reveal, focus grid, local choices and seven languages.');
}
