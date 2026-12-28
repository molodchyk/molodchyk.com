import { translations } from '../../pages/home/copy.js';
import { copy } from '../../extensions/soundcheck/text.js';
import { directory } from './paths.mjs';
import { escape, github, guideHeader, head } from './shared.mjs';

const route = lang => directory(lang) + 'soundcheck/';
const source = github + '/SoundcheckRecorder';

export const soundcheckLink = lang => `<a href="soundcheck/">${escape(copy[lang].link)}</a>`;

export function soundcheckPage(lang, assets) {
  const c = copy[lang];
  const check = id => `<label class="sc-input">
          <span>${escape(c[id])}</span>
          <input type="checkbox" role="switch" id="${id}"${id === 'tab' ? ' checked' : ''}>
          <meter id="${id}-level" value="0" min="0" max="23" aria-hidden="true"></meter>
          <span class="sc-level" id="${id}-status"></span>
        </label>`;
  return `<!doctype html>
<html lang="${lang}" data-theme-mode="system">
<head>
${head(c.title + ' · Soundcheck Recorder', c.description, lang, route)}
${assets}
  <link rel="stylesheet" href="/extensions/soundcheck/test.css">
  <script type="module" src="/extensions/soundcheck/test.js"></script>
</head>
<body>
  <a class="skip-link" href="#check">${translations[lang].skipLink}</a>
  ${guideHeader(lang, 'soundcheck/')}
  <main class="soundcheck" id="check">
    <div class="sc-brand"><img src="/assets/extension-icons/soundcheck-recorder.png" width="32" height="32" alt=""> Soundcheck Recorder <span>${c.demo}</span></div>
    <h1>${c.heading}</h1>
    <p class="sc-lead">${c.lead}</p>
    <noscript>${c.noscript}</noscript>
    <section class="sc-studio" aria-labelledby="sources">
      <div class="sc-panel" id="panel">
        <strong role="status" id="state">${c.ready}</strong>
        <canvas aria-hidden="true" width="1060" height="288" id="wave"></canvas>
        <span id="time" aria-hidden="true">0:00 / 0:05</span>
        <audio id="player" aria-label="${c.listen}" controls controlslist="nodownload" hidden></audio>
      </div>
      <div class="sc-setup">
        <h2 id="sources">${c.sources}</h2>
        ${check('tab')}
        ${check('mic')}
        <p id="hint" aria-live="polite">${c.chooseTab}</p>
        <div class="sc-actions">
          <button type="button" class="sc-primary" id="primary" disabled>${c.choose}</button>
          <button type="button" id="mic-quick" hidden>${c.onlyMic}</button>
          <button type="button" id="secondary" hidden>${c.cancel}</button>
        </div>
      </div>
    </section>
    <p class="sc-private">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 2 3 6v6q0 6 9 10 9-4 9-10V6Z M8 12l3 3 5-6"/></svg>
      ${c.privacy}
    </p>
    <div class="sc-info">
      <section>
        <h2>${c.how}</h2><p>${c.why}</p>
        <h2>${c.faq}</h2><p>${c.fix}</p>
      </section>
      <section>
        <h2>${c.protect}</h2><p>${c.limits}</p>
        <h2>${c.full}</h2><p>${c.about}</p>
        <p class="sc-links"><a href="${source}">${c.code}</a><a href="${source}/blob/main/PRIVACY.md">${c.policy}</a></p>
      </section>
    </div>
  </main>
</body>
</html>`;
}
