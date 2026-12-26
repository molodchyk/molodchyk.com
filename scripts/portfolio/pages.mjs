import { translations } from '../../pages/home/copy.js';
import { archive, clock, directory, route, wording } from './paths.mjs';
import { installs, products } from './catalog.mjs';
import { email, escape, feedback, github, head, header, icon, origin } from './shared.mjs';

export const styles = [
  'styles/tokens.css?v=20261203', 'styles/base.css?v=20261203', 'styles/portfolio.css?v=20261226',
  'styles/controls.css?v=20261226', 'pages/home/home.css?v=20261226',
  'pages/home/focus.css?v=20261226', 'pages/home/paths.css?v=20261226', 'pages/home/responsive.css?v=20261226'
];
const source = (repo, text) => `<a class="outbound" href="${github}/${repo}">${escape(text)}</a>`;
const link = (url, text, lang) => `<a class="forward" href="${url}"${lang ? ` hreflang="${lang}"` : ''}>${escape(text)}</a>`;
const asset = art => `<img class="print-art" src="/assets/portfolio/${art}.webp" width="1536" height="1024" alt="" fetchpriority="high">`;

function timer(c, w) {
  return `<figure class="focus-demo" data-focus-timer>
        <div class="focus-panel">
          ${asset('computer')}
          <div class="focus-center">
            <span class="timer-value" role="timer" aria-label="${c.timerTitle}">01:00</span>
            <div class="timer-actions" hidden>
              <button type="button" class="timer-toggle" data-i18n="timerStart">${c.timerStart}</button>
              <button type="button" class="timer-reset" data-i18n="timerReset">${c.timerReset}</button>
            </div>
          </div>
        </div>
        <figcaption><span class="demo-description" hidden><span class="focus-caption" role="status" data-i18n="timerCaption">${c.timerCaption}</span></span><a class="outbound" href="${clock}">${w.fullClock}</a></figcaption>
      </figure>`;
}

function hero(c, w, page) {
  const view = w[page];
  const software = page === 'software';
  return `    <section class="hero page-shell" aria-labelledby="hero-title">
      <div class="hero-copy">
        <h1 id="hero-title">
          <span>${escape(software ? c.heroTitleFirst : view.first)}</span>
          <span>${escape(software ? c.heroTitleSecond : view.second)}</span>
        </h1>
        <p class="intro"${software ? ' data-i18n="heroIntro"' : ''}>${escape(software ? c.heroIntro : view.intro)}</p>
        <div class="hero-actions">
          <a class="button button-primary" href="#${software ? 'projects' : 'example'}">${escape(software ? c.heroProjects : view.cta)}${icon('arrow')}</a>
          <a class="text-link" href="#contact"${software ? ' data-i18n="workTogether"' : ''}>${escape(software ? c.workTogether : view.contact)}</a>
          ${software ? `<a class="text-link outbound" href="${github}">GitHub</a>` : ''}
        </div>
      </div>
      ${software ? timer(c, w) : `<div class="illustration">${asset(view.art)}</div>`}
    </section>`;
}

function project(c, key, description, lang) {
  const product = products[key];
  const title = escape(product.name);
  return `        <article class="project-row" id="${key}" data-product="${key}">
          <img class="project-icon" src="${product.icon}" width="56" height="56" alt="" loading="lazy">
          <div>
            <h3 lang="en">${title}</h3>
            <p>${escape(c[description])}</p>
            <div class="project-actions">
              ${installs(key, lang)}
              <a class="forward" href="${directory(lang)}${product.guide}" hreflang="${lang}" aria-label="${c.readGuide} · ${title}">${c.readGuide}</a>
              <a class="outbound" href="${github}/${product.repo}" aria-label="${c.sourceLink} · ${title}">${c.sourceLink}</a>
            </div>
          </div>
        </article>`;
}

function softwareContent(c, lang) {
  const more = [
    ['discord-gif-blocker', 'discordGifDescription'], ['discord-search-blocker', 'discordSearchDescription'],
    ['storepilot', 'storePilotDescription'], ['lockscreen-audio-guard', 'lockscreenDescription']
  ];
  return `    <section class="projects page-shell" id="projects" aria-labelledby="projects-title">
      <div class="projects-heading">
        <h2 id="projects-title">${c.projectsTitle}</h2>
        <a class="text-link forward" href="${directory(lang)}" hreflang="${lang}">${c.guidesLink}</a>
      </div>
      <div class="project-list">
${project(c, 'defense-against-distractions', 'dadDescription', lang)}
${project(c, 'youtube-mix-blocker', 'youtubeMixDescription', lang)}
${project(c, 'motionblock', 'motionBlockDescription', lang)}
        <article class="project-row">
          <span class="project-icon mail-icon" aria-hidden="true"></span>
          <div>
            <h3 lang="en">Molodchyk Mail Archive</h3>
            <p>${c.mailArchiveDescription}</p>
            <div class="project-actions">${link(archive(lang), c.archivePage)}</div>
          </div>
        </article>
        <details class="more-projects" id="more-projects">
          <summary>${c.moreProjects}</summary>
          <div class="more-list">
            ${more.map(([key, description]) => `<article data-product="${key}">
              <h3 lang="en">${source(products[key].repo, products[key].name)}</h3>
              <p>${c[description]}</p>
              <div class="project-actions">${installs(key, lang)}</div>
            </article>`).join('\n            ')}
          </div>
          ${link(directory(lang), c.guidesLink, lang)}
        </details>
      </div>
    </section>
    <div class="activity-band">
      <div class="activity-inner page-shell">
        <section id="now" aria-labelledby="now-title">
          <h2 id="now-title">${c.nowTitle}</h2>
          <div class="now-items">
            <article><h3>${link('#defense-against-distractions', c.nowFocusTitle)}</h3><p>${c.nowFocusText}</p></article>
            <article><h3>${link(archive(lang), c.nowArchiveTitle)}</h3><p>${c.nowArchiveText}</p></article>
          </div>
        </section>
        <section class="github-section" aria-labelledby="github-title">
          <h2 id="github-title">${c.githubTitle}</h2>
          <p class="github-caption" id="repo-caption" data-i18n="githubSelected">${c.githubSelected}</p>
          <ul class="repo-list" id="repoGrid" data-public-repos="${[...new Set(Object.values(products).map(p => p.repo)), 'molodchyk.com'].join(' ')}">
            ${['defense-against-distractions', 'youtube-mix-blocker', 'motionblock'].map(k => `<li>${source(products[k].repo, products[k].name)}</li>`).join('\n            ')}
            <li>${source('molodchyk.com', 'molodchyk.com')}</li>
          </ul>
          <a class="text-link outbound github-profile" href="${github}">${c.githubProfile}</a>
        </section>
      </div>
    </div>`;
}

function example(c, view, page, lang) {
  let body;
  if (page === 'documents') {
    body = `<blockquote lang="de">${view.quote}</blockquote>
        <p class="meaning">${view.meaning}</p>
        <p>${view.context}</p>
        <details class="letter-reply" id="reply">
          <summary>${view.reveal}</summary>
          <p lang="de">${view.reply}</p>
          <p>${view.replyMeaning}</p>
        </details>`;
  } else if (page === 'it') {
    const topics = ['mobile', 'new-website', 'windows', 'automation'];
    body = view.items.map(([label, hint], i) => `<details name="topic" class="topic" id="${topics[i]}"${i === 0 ? ' open data-initial-open' : ''}>
          <summary>${escape(label)}</summary>
          <p>${escape(hint)}</p>
          ${link('#contact', view.contact)}
        </details>`).join('\n        ');
  } else {
    const links = [
      [link(directory(lang) + 'youtube-mix/', c.readGuide, lang), source('YouTubeMixBlocker', c.sourceLink)],
      [link(directory(lang), c.guidesLink, lang), source('molodchyk.com', c.footerSource)],
      [link(archive(lang), c.archivePage)]
    ];
    const compare = `<details id="mix-link" class="link-demo">
            <summary>${escape(view.compare)}</summary>
            <dl>
              <dt>${escape(view.before)}</dt>
              <dd><code dir="ltr">/watch?v=VIDEO_ID<del>&amp;list=RDVIDEO_ID&amp;start_radio=1&amp;index=2</del>&amp;t=20s</code></dd>
              <dt>${escape(view.after)}</dt>
              <dd><code dir="ltr">/watch?v=VIDEO_ID&amp;t=20s</code></dd>
            </dl>
          </details>`;
    body = view.items.map(([title, detail], i) => `<article class="sample">
          <h3 lang="en">${escape(title)}</h3>
          <p>${escape(detail)}</p>${i === 0 ? '\n          ' + compare : ''}
          <div class="project-actions">${links[i].join(' ')}</div>
        </article>`).join('\n        ');
  }
  return `    <section class="projects example page-shell" id="example" aria-labelledby="example-title">
      <div class="projects-heading"><h2 id="example-title">${escape(view.example)}</h2></div>
      <div class="example-body">
        ${body}
      </div>
    </section>`;
}

function contact(c, view, page, lang) {
  const software = page === 'software';
  return `    <div class="about-contact page-shell">
      <section id="about" aria-labelledby="about-title">
        <h2 id="about-title">${escape(software ? c.aboutTitle : view.about)}</h2>
        <p>${escape(software ? c.aboutTextOne : view.notes)}</p>
        ${software ? `<p>${c.aboutTextTwo}</p>` : ''}
        ${page === 'it' ? link(directory(lang), c.guidesLink, lang) : ''}
        ${page === 'hiring' ? `<a class="outbound" href="${github}">${c.githubProfile}</a>` : ''}
      </section>
      <section class="contact-panel" id="contact" aria-labelledby="contact-title">
        <h2 id="contact-title">${escape(c.contactTitle)}</h2>
        <p${software ? ' data-i18n="contactIntro"' : ''}>${escape(software ? c.contactIntro : view.invitation)}</p>
        <a class="contact-address" href="mailto:${email}" dir="ltr">${email}</a>
        <div class="contact-links">
          <button type="button" class="button copy-email" data-i18n="copyEmail" hidden>${c.copyEmail}</button>
          ${software ? `<a class="text-link outbound" href="${github}">GitHub</a>` : ''}
        </div>
        <span class="copy-status" role="status"></span>
      </section>
    </div>`;
}

export function portfolio(page, lang) {
  const c = translations[lang];
  const w = wording(lang);
  const view = w[page];
  const software = page === 'software';
  const title = software ? c.pageTitle : view.first + ' ' + view.second.replace(/\.$/, '') + ' · Oleksandr Molodchyk';
  const art = software ? 'computer' : view.art;
  return `<!doctype html>
<html lang="${lang}" data-theme-mode="system" data-page="${page}">
<head>
${head(title, software ? c.pageDescription : view.intro, lang, code => route(page, code))}
  <meta property="og:image" content="${origin}/assets/portfolio/${art}.webp">
  <meta property="og:image:width" content="1536">
  <meta property="og:image:height" content="1024">
  <meta name="twitter:card" content="summary_large_image">
${styles.map(style => `  <link rel="stylesheet" href="/${style}">`).join('\n')}
  <link rel="modulepreload" href="/pages/home/index.js?v=20261226">
  <script type="module" src="/site.js?v=20261226"></script>
</head>
<body>
  <a class="skip-link" href="#top">${c.skipLink}</a>
  ${header(page, lang)}
  <main id="top" tabindex="-1">
${hero(c, w, page)}
${software ? softwareContent(c, lang) : example(c, view, page, lang)}
${contact(c, view, page, lang)}
  </main>
  <footer class="site-footer page-shell">
    <span>&copy; <span id="year">2023–2026</span> Oleksandr Molodchyk</span>
    <div class="start-choice" hidden>
      <label><input type="checkbox" autocomplete="off" data-start-page> ${w.home}</label>
      <span role="status" data-error="${escape(w.homeError)}"></span>
    </div>
    ${feedback(lang, w.tabs[page])}
    ${source('molodchyk.com', c.footerSource)}
  </footer>
</body>
</html>
`;
}
