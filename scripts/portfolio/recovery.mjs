import { translations } from '../../pages/home/copy.js';
import { directory, route } from './paths.mjs';
import { styles } from './pages.mjs';
import { escape, header, langKeys } from './shared.mjs';

// A host returns one 404 for every missing URL. Keep a working English fallback
// and generate the other languages from the same header and routes as the site.
const messages = {
  en: ['Page', 'not found', 'This link may be out of date. Try the guides or tell me which link brought you here.', 'Home', 'Extension guides', 'Contact me'],
  de: ['Seite', 'nicht gefunden', 'Der Link ist vielleicht veraltet. Schau in den Anleitungen nach oder schreib mir, welcher Link dich hierher geführt hat.', 'Startseite', 'Anleitungen', 'Kontakt'],
  uk: ['Сторінку', 'не знайдено', 'Можливо, посилання застаріло. Перегляньте інструкції або напишіть мені, за яким посиланням ви перейшли.', 'Головна', 'Інструкції', 'Написати мені'],
  vi: ['Không tìm', 'thấy trang', 'Có thể liên kết đã cũ. Hãy xem hướng dẫn hoặc cho tôi biết bạn đã nhấp vào liên kết nào.', 'Trang chủ', 'Hướng dẫn', 'Liên hệ']
};

function recoveryContent(lang) {
  const [first, second, intro, home, guides, contact] = messages[lang].map(escape);
  const root = route('software', lang) + '?lang=' + lang;
  return `  <a class="skip-link" href="#top">${translations[lang].skipLink}</a>
  ${header(null, lang, code => route('software', code) + '#top')}
  <main class="hero page-shell" id="top" tabindex="-1">
    <div class="hero-copy">
      <h1><span>${first}</span> <span>${second}</span></h1>
      <p class="intro">${intro}</p>
      <div class="hero-actions">
        <a class="button button-primary" href="${root}">${home}</a>
        <a class="text-link" href="${directory(lang)}">${guides}</a>
        <a class="text-link" href="${root}#contact">${contact}</a>
      </div>
    </div>
    <div class="illustration missing-screen">
      <img class="print-art" src="/assets/portfolio/computer.webp" width="1536" height="1024" alt="">
      <span class="missing-code">404</span>
    </div>
  </main>`;
}

export function recoveryPage() {
  const [first, second] = messages.en;
  return `<!doctype html>
<html lang="en" data-theme-mode="system">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <meta name="theme-color" content="#f8f7f3" id="theme-color-meta">
  <title>${first} ${second} · Oleksandr Molodchyk</title>
  <link rel="icon" type="image/png" href="/assets/site-icon.png">
  <script src="/scripts/app/start.js?v=20261226"></script>
${styles.map(style => `  <link rel="stylesheet" href="/${style}">`).join('\n')}
  <link rel="stylesheet" href="/pages/error/recovery.css?v=20261226">
  <script type="module" src="/pages/error/index.js?v=20261226"></script>
  <script type="module" src="/scripts/app/controls.js?v=20261226"></script>
</head>
<body class="recovery">
  <div id="recovery">
${recoveryContent('en')}
  </div>
${langKeys.filter(lang => lang !== 'en').map(lang => `  <template lang="${lang}">
${recoveryContent(lang)}
  </template>`).join('\n')}
</body>
</html>
`;
}
