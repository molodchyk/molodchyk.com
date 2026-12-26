// Called from test-browser.mjs using the built site and its release CSP.
import assert from 'node:assert/strict';

async function selectLanguageLink(page, code) {
  await page.locator('.language summary').click();
  await page.locator('.language a[hreflang="' + code + '"]').click();
  await page.locator('html[lang="' + code + '"] .language:not([open])').waitFor();
  await page.waitForLoadState('domcontentloaded');
}

async function switchTo(page, code) {
  await selectLanguageLink(page, code);
  // Firefox cannot resolve the FontFaceSet promise with page scripting disabled.
  await page.waitForFunction(() => document.fonts.status === 'loaded');
}

export async function checkPortfolio({ page, visit, checkLayout, requests }) {
  await visit('/?lang=vi');
  await page.waitForURL(/\/vi\/\?lang=vi$/);
  await page.locator('.timer-toggle').waitFor();
  assert.equal(requests(), 0, 'Defer the optional GitHub request until activity is near the viewport');
  const menu = page.locator('.language summary');
  await menu.press('ArrowDown');
  assert.equal(await page.locator('.language a:focus').getAttribute('hreflang'), 'en');
  // A phone has two columns. Move to the adjacent name in that row.
  await page.keyboard.press('ArrowRight');
  assert.equal(await page.locator('.language a:focus').getAttribute('hreflang'), 'de');
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.locator('.language a:focus').getAttribute('hreflang'), 'vi');
  await page.keyboard.press('ArrowLeft');
  assert.equal(await page.locator('.language a:focus').getAttribute('hreflang'), 'uk');
  await page.keyboard.press('End');
  assert.equal(await page.locator('.language a:focus').getAttribute('hreflang'), 'vi');
  await page.keyboard.press('ArrowDown');
  assert.equal(await page.locator('.language a:focus').getAttribute('hreflang'), 'de');
  await page.keyboard.press('Escape');
  assert.equal(await page.locator('.language:not([open]) summary:focus').count(), 1);
  await menu.click();
  await page.locator('.hero .intro').click();
  assert.equal(await page.locator('details[open]').count(), 0);
  await page.locator('.appearance summary').click();
  await page.locator('[data-theme-choice=dark]').click();
  assert.equal(await page.locator('html').getAttribute('data-resolved-theme'), 'dark');
  const toggle = page.locator('.timer-toggle');
  const time = page.locator('.timer-value');
  await toggle.click();
  assert.equal(await toggle.getAttribute('data-i18n'), 'timerPause');
  await page.waitForFunction(() => document.querySelector('.timer-value').textContent.startsWith('00:'));
  await toggle.click();
  assert.equal(await toggle.getAttribute('data-i18n'), 'timerResume');
  const stopped = await time.innerText();
  await switchTo(page, 'de');
  await page.locator('.timer-toggle[data-i18n=timerResume]').waitFor();
  assert.equal(await time.innerText(), stopped, 'Paused time survives a language change');
  assert.equal(await page.locator('html').getAttribute('data-resolved-theme'), 'dark');
  await page.locator('.appearance summary').click();
  await page.locator('[data-theme-choice=system]').click();
  await toggle.click();
  await switchTo(page, 'vi');
  await page.locator('.timer-toggle[data-i18n=timerPause]').waitFor();
  assert.ok(await time.innerText() <= stopped);
  await page.locator('.timer-reset').click();
  assert.equal(await time.innerText(), '01:00');
  assert.equal(await page.locator('.focus-demo a').getAttribute('href'), 'https://clock.molodchyk.com/');
  assert.equal(requests(), 0);

  for (const language of ['vi', 'de', 'uk', 'en']) {
    const before = requests();
    await switchTo(page, language);
    if (language !== 'vi') assert.equal(new URL(page.url()).hash, '#contact');
    const guideBase = '/extensions/' + (language === 'en' ? '' : language + '/');
    const guides = await page.locator('#projects a[href^="/extensions/"]').evaluateAll(links => links.map(a => [a.pathname, a.hreflang]));
    assert.equal(guides.length, 5);
    assert.ok(guides.every(([url, lang]) => url.startsWith(guideBase) && lang === language));
    assert.ok(guides.some(([url]) => url === guideBase + 'youtube-mix/'));
    await page.locator('.hero-actions a[href="#contact"]').press('Enter');
    assert.equal(new URL(page.url()).hash, '#contact');
    const address = page.locator('#contact .contact-address');
    assert.equal(await address.getAttribute('href'), 'mailto:' + (await address.innerText()).trim());
    await page.evaluate(() => { window.denyClipboard = false; window.copiedAddress = null; });
    await page.locator('.copy-email').click();
    assert.equal(await page.evaluate(() => window.copiedAddress), (await address.innerText()).trim());
    const success = await page.locator('.copy-status').innerText();
    await page.evaluate(() => { window.denyClipboard = true; });
    await page.locator('.copy-email').click();
    const fallback = await page.locator('.copy-status').innerText();
    assert.ok(success && fallback && fallback !== success);
    await checkLayout(language + ' contact');
    await page.locator('#repoGrid').scrollIntoViewIfNeeded();
    await page.locator('#repoGrid time').waitFor();
    assert.equal(requests(), before + 1, 'One activity request per document');
    assert.equal(await page.locator('#repoGrid li').count(), 1);
    assert.equal(await page.locator('#repoGrid a').getAttribute('href'), 'https://github.com/molodchyk/YouTubeMixBlocker');
  }

  await page.locator('[data-path=documents]').click();
  await page.locator('.appearance summary').waitFor();
  await page.locator('.hero-actions a[href="#example"]').click();
  await page.waitForURL('**/documents/#example');
  await page.locator('details.letter-reply summary').press('Enter');
  await page.locator('.letter-reply[open] p[lang="de"]').waitFor();
  await switchTo(page, 'uk');
  assert.equal(new URL(page.url()).pathname, '/uk/documents/');
  assert.equal(new URL(page.url()).hash, '#reply');
  await page.locator('.letter-reply[open] [lang=de]').waitFor();
  await page.locator('[data-path=it]').click();
  await page.locator('.hero-actions .button-primary').click();
  const topics = page.locator('.topic summary');
  await topics.nth(1).click();
  assert.equal(await page.locator('.topic[open]').count(), 1);
  assert.ok(await page.locator('.topic').nth(1).locator('p').isVisible());
  await switchTo(page, 'de');
  assert.equal(new URL(page.url()).hash, '#new-website');
  await page.locator('#new-website[open] p').waitFor();
  await page.locator('[data-path=hiring]').click();
  await switchTo(page, 'uk');
  await page.locator('.link-demo summary').click();
  // Reach the examples by scrolling, without first clicking a hero link.
  await switchTo(page, 'de');
  assert.equal(new URL(page.url()).hash, '#mix-link');
  await page.locator('.link-demo[open] code').first().waitFor();
  await page.locator('.link-demo summary').press('Enter');
  await switchTo(page, 'uk');
  assert.equal(new URL(page.url()).hash, '#example');
  assert.equal(await page.locator('.link-demo[open]').count(), 0);
  await page.locator('.link-demo summary').click();
  const example = page.locator('.link-demo code');
  assert.equal(await example.nth(1).innerText(), '/watch?v=VIDEO_ID&t=20s');
  assert.equal(await example.nth(0).innerText(), '/watch?v=VIDEO_ID&list=RDVIDEO_ID&start_radio=1&index=2&t=20s');
  assert.equal(await page.locator('.sample').count(), 3);
  assert.equal(await page.locator('a[data-path=hiring]').getAttribute('aria-current'), 'page');
  await page.locator('.page-feedback summary').click();
  const draft = new URL(await page.locator('.page-feedback a').getAttribute('href'));
  assert.equal(draft.protocol, 'mailto:');
  assert.match(draft.searchParams.get('subject'), / · uk$/);
  assert.deepEqual([...draft.searchParams.keys()], ['subject']);
  await checkLayout('audience paths');

  for (const lang of ['en', 'de', 'uk', 'vi']) {
    await visit('/extensions/' + (lang === 'en' ? '' : lang + '/'));
    const input = page.locator('.finder input');
    const rows = page.locator('.tools li:visible');
    await input.waitFor();
    for (const [browser, count] of [['all', 16], ['chrome', 15], ['firefox', 12]]) {
      const button = page.locator('[data-browser="' + browser + '"]');
      await button.click();
      assert.equal(await button.getAttribute('aria-pressed'), 'true');
      assert.equal(await rows.count(), count);
      assert.ok((await page.locator('.finder [role=status]').innerText()).startsWith(count + ' '));
      if (browser !== 'all') assert.ok(await rows.evaluateAll((items,b) => items.every(row =>
        row.querySelector(b === 'firefox' ? 'a[href^="https://addons.mozilla.org/"]' : 'a[href^="https://chromewebstore.google.com/"]')
      ), browser));
    }
    await input.fill('new tab');
    assert.equal(await rows.count(), 1);
    assert.ok(await rows.locator('a[href*="/new-tab-website-shortcut/"]').isVisible());
    await input.fill('there-is-no-such-product');
    assert.equal(await rows.count(), 0);
    assert.equal(await page.locator('main h2:visible').count(), 0);
    assert.equal(new URL(page.url()).search, '');
    await page.locator('[data-clear]').click();
    assert.equal(await rows.count(), 16);
    assert.equal(await input.inputValue(), '');
    assert.equal(await page.locator('input:focus').count(), 1);
    if (lang === 'vi') {
      await input.fill('KENH youtube');
      assert.equal(await rows.count(), 1);
      assert.equal(await rows.getAttribute('data-product'), 'hide-youtube-channels');
    }
    await checkLayout(lang + ' finder');
  }
  await page.locator('[data-browser=firefox]').click();
  await switchTo(page, 'uk');
  await page.locator('[data-browser=firefox][aria-pressed=true]').waitFor();
  assert.equal(await page.locator('.tools li:visible').count(), 12);
  assert.equal(await page.locator('.finder input').inputValue(), '');
  await visit('/extensions/uk/youtube-mix/');
  await switchTo(page, 'de');
  assert.equal(new URL(page.url()).pathname, '/extensions/de/youtube-mix/');
  await page.goBack();
  assert.equal(new URL(page.url()).pathname, '/extensions/uk/youtube-mix/');
  assert.equal(await page.locator('.picker[open]').count(), 0);
  await checkLayout('guide');
}

// The survey headers still use the old homepage anchors. Follow them with
// a different start page selected and make sure no survey data reaches home.
async function checkSurveyNavigation(page, origin) {
  async function follow(selector, id) {
    await page.locator(selector).click();
    await page.locator('main section#' + id).waitFor();
    await page.waitForFunction(() => document.fonts.status === 'loaded');
    const url = new URL(page.url());
    assert.equal(url.hash, '#' + id);
    assert.equal(url.origin, origin);
    assert.deepEqual([...url.searchParams.keys()].filter(k => k !== 'lang'), []);
    if (id === 'contact') {
      const address = page.locator('#contact .contact-address');
      assert.equal(await address.getAttribute('href'), 'mailto:' + (await address.innerText()).trim());
    }
  }
  for (const product of ['motionblock', 'youtube-mix-blocker']) {
    for (const id of ['projects', 'now', 'about', 'contact']) {
      await page.goto(origin + '/' + product + '/uninstall/?source=chrome&version=1.2.3&lang=de');
      await page.locator('html[data-localization-state=ready]').waitFor({ state: 'attached' });
      await follow('header a[href="/#' + id + '"]', id);
    }
  }
  for (const code of ['de', 'vi', 'uk', 'en']) {
    await page.goto(origin + '/extensions/uninstall/#product=browsevault&source=firefox&version=1.0.0&lang=' + code);
    await page.locator('html[lang="' + code + '"] #feedback-form[action]').waitFor();
    await follow('header .feedback-contact', 'contact');
    assert.equal(await page.locator('html').getAttribute('lang'), code);
  }
}

export async function checkPreferences({ browser, origin, intercept }) {
  const options = { locale: 'de-DE', serviceWorkers: 'block', reducedMotion: 'reduce' };
  const ctx = await browser.newContext(options);
  await ctx.route('**/*', intercept);
  const a = await ctx.newPage();
  const b = await ctx.newPage();
  for (const page of [a, b]) page.setDefaultTimeout(7500);
  await a.goto(origin + '/');
  await a.waitForURL(origin + '/de/');
  await a.locator('[data-path=it]').click();
  await switchTo(a, 'vi');
  assert.equal(new URL(a.url()).hash, '', 'The default topic does not move a visitor away from the top');
  await b.goto(origin + '/vi/it/');
  await b.locator('#windows summary').click();
  await switchTo(b, 'uk');
  assert.equal(new URL(b.url()).hash, '#windows');
  await b.locator('#windows[open] p').waitFor();
  await b.locator('#windows a[href="#contact"]').click();
  await switchTo(b, 'vi');
  assert.equal(new URL(b.url()).hash, '#contact', 'Following a link takes precedence over an earlier example');
  await a.locator('[data-start-page]').check();
  await b.locator('[data-start-page]:checked').waitFor();
  await b.goto(origin + '/');
  await b.waitForURL(origin + '/vi/it/');
  await b.goto(origin + '/documents/#example');
  assert.equal(new URL(b.url()).pathname, '/documents/');
  assert.equal(await b.locator('html').getAttribute('lang'), 'en');
  await b.goto(origin + '/#projects');
  assert.equal(new URL(b.url()).pathname, '/');
  await b.goto(origin + '/?lang=uk#contact');
  await b.waitForURL(origin + '/uk/?lang=uk#contact');
  await checkSurveyNavigation(b, origin);
  // A native disclosure is available before the rest of the site has loaded.
  // Pause only the controls module and exercise that exact ordering.
  const early = await ctx.newPage();
  early.setDefaultTimeout(7500);
  let release;
  const gate = new Promise(resolve => { release = resolve; });
  await early.route('**/scripts/app/controls.js*', async route => {
    await gate;
    await route.fallback();
  });
  await early.goto(origin + '/documents/', { waitUntil: 'commit' });
  try {
    await early.locator('.letter-reply summary').press('Enter');
    await early.locator('.letter-reply[open] [lang=de]').waitFor();
    assert.equal(await early.locator('.appearance[hidden]').count(), 1);
  } finally { release(); }
  await early.locator('.appearance summary').waitFor();
  await early.locator('.language summary').press('ArrowDown');
  await early.keyboard.press('ArrowDown');
  assert.equal(await early.locator('.language a:focus').getAttribute('hreflang'), 'de');
  await early.keyboard.press('Enter');
  await early.waitForURL(origin + '/de/documents/#reply');
  await early.locator('.letter-reply[open] [lang=de]').waitFor();
  await early.close();
  await switchTo(b, 'vi');
  const saved = await ctx.storageState();
  await ctx.close();

  const reopened = await browser.newContext({ ...options, storageState: saved });
  await reopened.route('**/*', intercept);
  const c = await reopened.newPage();
  c.setDefaultTimeout(7500);
  await c.goto(origin + '/');
  await c.waitForURL(origin + '/vi/it/');
  await c.locator('[data-start-page]').uncheck();
  await c.goto(origin + '/');
  await c.waitForURL(origin + '/vi/');
  await switchTo(c, 'en');
  await c.goto(origin + '/');
  assert.equal(await c.locator('html').getAttribute('lang'), 'en');
  await c.clock.install();
  await c.locator('.timer-toggle').click();
  await c.clock.fastForward(61000);
  assert.equal(await c.locator('.timer-value').innerText(), '00:00');
  assert.equal(await c.locator('.timer-toggle').getAttribute('data-i18n'), 'timerRestart');
  await c.locator('.timer-toggle').click();
  assert.equal(await c.locator('.timer-value').innerText(), '01:00');
  await reopened.close();

  const strict = await browser.newContext(options);
  await strict.route('**/*', intercept);
  await strict.addInitScript(() => {
    for (const key of ['localStorage', 'sessionStorage']) Object.defineProperty(window, key, {
      get() { throw new Error('Storage disabled'); }
    });
  });
  const denied = await strict.newPage();
  denied.setDefaultTimeout(7500);
  await denied.goto(origin + '/uk/documents/');
  await denied.locator('[data-start-page]').click();
  assert.ok(!(await denied.locator('[data-start-page]').isChecked()));
  assert.ok(await denied.locator('.start-choice [role=status]').innerText());
  await switchTo(denied, 'en');
  await denied.locator('[data-path=software]').click();
  await denied.locator('.timer-toggle').click();
  assert.equal(await denied.locator('.timer-toggle').getAttribute('data-i18n'), 'timerPause');
  await strict.close();
}

export async function checkPlainPages(page, origin) {
  page.setDefaultTimeout(7500);
  await page.goto(origin + '/#contact');
  assert.ok(await page.locator('.contact-address').isVisible());
  assert.equal(await page.locator('.copy-email').isVisible(), false);
  assert.equal(await page.locator('.timer-actions').isVisible(), false);
  await page.locator('[data-path=documents]').click();
  await page.locator('.letter-reply summary').press('Enter');
  await page.locator('.letter-reply[open] [lang=de]').waitFor();
  await selectLanguageLink(page, 'uk');
  assert.equal(new URL(page.url()).pathname, '/uk/documents/');
  await page.goto(origin + '/extensions/vi/');
  assert.equal(await page.locator('.tools li:visible').count(), 16);
  assert.equal(await page.locator('.finder').isVisible(), false);
  await page.locator('h3 a[href="youtube-mix/"]').press('Enter');
  await page.waitForURL(origin + '/extensions/vi/youtube-mix/');
  await selectLanguageLink(page, 'de');
  await page.waitForURL(origin + '/extensions/de/youtube-mix/');
  assert.equal(await page.locator('html').getAttribute('lang'), 'de');
  assert.ok(await page.locator('a[href="/de/#contact"]').isVisible());
}
