# molodchyk.com

Public personal website for Oleksandr Molodchyk.

The portfolio has four starting points for people looking for software, help with German documents, local IT and website work in Bavaria, or a developer to hire. Each has a direct address, a working example and a contact section.

Live site: https://molodchyk.com

## Public Source

This repository is the public source for `molodchyk.com`. It may host small project-specific pages, but it is not the source tree for every project linked from the site.

Browser extension code is kept in separate repositories, for example:

- MotionBlock: https://github.com/molodchyk/MotionBlock
- YouTube Mix Blocker: https://github.com/molodchyk/YouTubeMixBlocker

The website and browser extensions are separate projects with separate release surfaces.

## What This Contains

- A software page with a one-minute countdown, selected projects and public GitHub activity. The standalone [focus timer](https://clock.molodchyk.com/) is a separate application. The demo has no access to browser blocking or device controls.
- A [document example](documents/index.html), [IT topics](it/index.html) and [work samples](hiring/index.html) in every portfolio language.
- [Browser extensions and guides](https://molodchyk.com/extensions/) with direct store links. The directory and seven guides work without JavaScript in English, German, Ukrainian and Vietnamese.
- A Molodchyk Mail Archive homepage and privacy policy at `/mail-archive/`.
- A MotionBlock uninstall feedback page at `/motionblock/uninstall/`.
- A YouTube Mix Blocker uninstall feedback page at `/youtube-mix-blocker/uninstall/`.
- A shared uninstall feedback page at `/extensions/uninstall/` for the other browser extensions.
- Static HTML, native JavaScript modules, local fonts and illustrations. Manrope and VT323 ship with their licenses under `assets/fonts/`.
- Public architecture and maintenance notes in `docs/`.

## Architecture

This is a static website. Edit the shared source files, run `npm run render`, and review the resulting HTML and sitemap. Commit the sources and generated pages together. The release build checks for drift and copies published files without running a compiler or rewriting the site.

| Content | Edit here |
| --- | --- |
| Audience pages and examples | [Pages](scripts/portfolio/pages.mjs) and [routes and translations](scripts/portfolio/paths.mjs) |
| Header, language chooser, feedback links and metadata | [Shared elements](scripts/portfolio/shared.mjs) |
| Directory copy, filters and store links | [Products](scripts/portfolio/products.json), [labels](scripts/portfolio/directory.json), [published identifiers](scripts/portfolio/listings.json) and [renderer](scripts/portfolio/catalog.mjs) |
| Guide prose and support instructions | Individual guide HTML between the opening `main` and the installation `aside` |

For each release, verify the official published listing against the product and stable store ID. Enter just the reviewed public route in the inventory. Chrome and Firefox can have different names for the same product. The directory, featured projects and installation sections share these identifiers. Exclude draft or internal destinations. Test the actual destination and update browser fixture counts only for a reviewed addition or removal.

The [renderer](scripts/portfolio/render.mjs) checks the guide body before replacing shared navigation, installation choices and footer. It checks every generated file again without writing during `npm run check`. To add a guide, use a current guide as the template in each language, link it from the product record and add the canonical URLs to the sitemap.

- `index.html` is the public homepage entry.
- `site.js` is a thin ES module entry for the homepage.
- The homepage requests its shared and page-specific styles in parallel. The legacy `styles.css` entry retains the same order, checked at build time.
- `pages/home/` owns homepage copy, initialization, and page-specific styles.
- `scripts/app/` owns shared page behavior such as language and theme switching.
- `scripts/features/github-repos/` shows public pushes for repositories in the product catalog and this site. The homepage contains static repository links for when GitHub is unavailable.
- `scripts/platform/` owns small browser/platform helpers.
- `motionblock/uninstall/` and `youtube-mix-blocker/uninstall/` own their product-specific feedback pages.
- `extensions/uninstall/` owns the shared survey, product registry, and metadata handling.
- `extensions/index.html` lists public tools. Keep English guides at `extensions/<topic>/` and translations in `extensions/{de,uk,vi}/<topic>/`. Include each page in its local directory and the sitemap. Keep alternate language links reciprocal. Checks compare the external links with the English originals. Keep surveys and the error page out of the sitemap.
- `404.html` provides links to the homepage, guides and contact section, retaining the requested language when available.
- `extensions/guides.css` builds on `styles/article.css`, the typography shared with the Mail Archive.
- `styles/uninstall-feedback.css` uses `styles/layout.css` for the established feedback masthead, buttons and theme controls. The portfolio loads `styles/portfolio.css` separately. Keep the two headers isolated and check both when editing the shared base styles.
- `docs/website-modularization-playbook.md` defines the target structure, file-size budgets, folder-density budgets, and migration rules.

The public URL structure is part of the contract. Keep both deployment targets in sync and verify the live routes when changing paths.

## Soundcheck Recorder

The [free audio check](https://molodchyk.com/extensions/soundcheck/) has four localized versions. Edit the copy in `extensions/soundcheck/text.js` and markup in `scripts/portfolio/soundcheck.mjs`, then run `npm run render`. The mixer, level processor and signal checks in `extensions/soundcheck/engine/` match [Soundcheck Recorder](https://github.com/molodchyk/SoundcheckRecorder/tree/main/src). Keep these modules aligned when making changes. No capture starts on page load. Test microphone-only mode without a screen prompt, tab audio with Chrome’s picker, silence and cancellation. The site stores no audio. Only the four exact test pages allow microphone access and blob playback. Their content policy blocks outgoing connections and form submissions.

## FreshGrid

The [Pinterest sample](https://molodchyk.com/extensions/freshgrid/) uses fictional Pins. It needs no account, capture permission or server. The filters run inside the page. Local sample settings and unfinished rules use `freshgrid.trial.v1.preferences` on this origin when browser storage is available. The extension stores its own settings separately. The sample falls back to temporary choices when local storage is unavailable.

The four directory pages link to localized previews. Spanish, French and Brazilian Portuguese are also available from the language picker. Edit the site copy and product destination in `extensions/freshgrid/text.js` and the page in `scripts/portfolio/freshgrid.mjs`, then run `npm run render`. Keep the public release link until a live store listing is verified.

The engine, strings, styles and artwork come from [FreshGrid v1.0.0](https://github.com/molodchyk/FreshGrid/tree/v1.0.0) under [GPL-3.0-only](https://github.com/molodchyk/FreshGrid/blob/v1.0.0/LICENSE). Inter and Lucide credits and license terms are in `extensions/freshgrid/fonts.css`. To regenerate assets, use a clean checkout of that tag. Run `npm ci --ignore-scripts` and `npm run package` there. From this site run `node scripts/portfolio/bundle-freshgrid.mjs <path-to-checkout>`. The helper checks the source revision and ZIP hash before bundling the sample. Normal builds use the checked-in assets.

Test a new browser session. The initial counter should go from two to five when Repeat Pins is enabled. Show reveals the reasons. Reloading should restore the saved choice. Check the focus grid, narrow screens and temporary storage. The page restricts network connections and form submission with its own content policy.

## Feedback Form Provider

The uninstall feedback forms are sent to Formspree:

```text
MotionBlock: https://formspree.io/f/mdaryvjp
YouTube Mix Blocker: https://formspree.io/f/xykqwgqe
```

The shared page accepts the product slug, browser source, extension version, and UI language in the URL fragment. The source identifies the package's browser target. Each product has its own Formspree inbox in the Browser Extensions project. The shared page selects the endpoint from the product registry in `extensions/uninstall/metadata.js` and includes the validated metadata with the voluntary submission. When adding a product, create its inbox, add its Formspree ID to the registry, place its icon at `assets/extension-icons/<product-slug>.png`, and use the same product slug in the extension's background script. Deploy the website before distributing extension builds that point to the shared page.

## Privacy Boundaries

The main site:

- Requests public GitHub activity when that section nears the viewport. The bundled public links work offline.
- Uses no database, account, analytics, ads, session replay or remote executable scripts.
- Keeps explicit language, theme and start-page preferences in local storage. The optional start page is reversible. No location lookup or service inference is used.
- Keeps a short-lived countdown in the current tab’s session storage when available. It expires after five minutes. Search text stays on the page. Only the chosen browser can carry over in a translated directory link.
- Offers a page-specific email link with a subject containing the page name and language. The visitor chooses whether to send in their mail app.

MotionBlock and YouTube Mix Blocker send voluntary feedback to separate Formspree destinations. The pages read only the generic `source`, `version` and `lang` query parameters. They store sanitized values in `sessionStorage` so that reloading a clean URL keeps the same metadata for that tab. The extension supplies no user or install IDs, browsing history, page URLs, settings, counters, diagnostics or page content.

YouTube Mix Blocker distinguishes `youtube_layout` from `youtube_language`. Earlier `layout_or_language` reports remain ambiguous. The submitted `language` records the browser language. It cannot establish the language selected on YouTube. When a visitor selects a page issue, an optional `affected_page` choice offers `search`, `home`, `watch` or `other`. The form never reads a YouTube URL. Changing reasons clears and disables this choice. Without JavaScript, the two reasons still work and the page choice stays disabled.

The shared page adds `product` to the common fields for filtering submissions and exports. The browser keeps the fragment out of the page request, so the survey metadata is sent with the form submission.

Submitted feedback is user data and should be treated as private even though the Formspree endpoint is visible in the public source.

## Localization

The software page lives at `/`, `/de/`, `/uk/` and `/vi/`. Append `documents/`, `it/` or `hiring/` for the other three paths. The directory keeps its existing `/extensions/{locale}/` pattern. All content and language links work without JavaScript.

Only a bare visit to `/` uses the chosen start page, the visitor’s manual language or the first supported browser language. An explicit link or legacy `?lang=vi` takes precedence. Selecting a translation preserves the current audience, named section or guide. To test a clean English visit regardless of preferences, use `/?lang=en`.

The Mail Archive has English pages under `/mail-archive/` and Vietnamese pages under `/mail-archive/vi/`.

The uninstall feedback pages support the same 66 Chrome Web Store visible locales as the Chrome extensions. English regional variants use the English base copy, and compatible browser language tags such as `es_419`, `pt`, and Chinese script or region variants are mapped through locale aliases. Right-to-left layout is enabled for Arabic, Persian, Hebrew, and Urdu.

The shared form uses the MotionBlock catalogue for all common fields, the general uninstall reason, the metadata notice and the invalid link message. English and 61 translated locales are included. Keep the product name in the introduction so the form can display the selected extension.

The browser uses English immediately or requests a single translation group. The two `translations.js` files map language codes to static imports. Keep these maps in sync with their groups. The build validates every translation. A missing or slow group falls back to English without changing the submitted browser language. The shared form disables submission and clears the old destination during a product change.

Keep machine field names, endpoint URLs, and hidden form semantics stable across locales so feedback remains analyzable.

## Local Checks

Run the local checks before publishing.

```powershell
npm run check
git diff --check
rg -n -i "password|secret|token|api[_-]?key|client[_-]?secret|private[_-]?key|bearer |authorization|REPLACE_WITH|TODO|FIXME" .
```

The check covers these items.

- inline script syntax and hashes for the Cloudflare content security policy;
- local module, stylesheet, and deployed asset references;
- homepage and uninstall locale key parity;
- sitemap, guide navigation, internal targets and deployment paths;
- the Cloudflare static asset configuration and packaged references;
- Formspree field-name stability;
- uninstall URL normalization and shared form fields;
- file-size budgets;
- folder-density budgets.

After `npm run build`, use `npm run test:browser` with `PW_MODULE` pointing to an installed Playwright or playwright-core package and a matching Chromium installation. Set `PW_CHANNEL=chrome` to use installed Chrome. The workflow tests a fresh browser without deployment secrets before either host can publish. It serves the release files locally and intercepts all outbound requests, including every registered feedback route. This checks fields and routing without submitting feedback. It cannot verify delivery to the mailbox. For additional local runs set `PW_ENGINE` to `firefox` or `webkit` with the matching Playwright binaries.

## Deployment

### Cloudflare Workers Static Assets

`molodchyk.com` is published by the Cloudflare job in [Publish website](.github/workflows/pages.yml). A push to `main` validates the site, tests the release in Chrome, runs a Wrangler dry run, publishes, then verifies production. The isolated deploy job installs the locked Wrangler dependencies in [tools](scripts/deployment/tools/) with install scripts disabled. The workflow also allows a manual run on `main`. GitHub Pages receives the same public files as a fallback.

`wrangler.jsonc` configures a static site with no server script. Wrangler runs `npm run build` to validate the site and copy tracked public files to `dist/`. The publication list lives in [scripts/deployment/files.mjs](scripts/deployment/files.mjs). Stage new assets in Git before testing. Keep repository metadata, local settings, tests and build tools outside the published directory.

Run these checks in a Git checkout with Node.js 22 or later. Wrangler development mode listens on the loopback address.

```sh
npm run build
npx wrangler@4.173.1 deploy --dry-run
npx wrangler@4.173.1 dev --local --ip 127.0.0.1
```

Production uses an [exact hostname route](https://developers.cloudflare.com/workers/configuration/routing/routes/) for `molodchyk.com/*`. A Cloudflare redirect sends HTTP and www requests to the HTTPS root domain with the original path and query. Manage the route and redirect in the dashboard. Keep `route` and `routes` out of Wrangler configuration. Public workers.dev and branch preview URLs are disabled.

The `cloudflare-production` GitHub environment allows deployments from `main` only. Its encrypted `CLOUDFLARE_API_TOKEN` needs the [individual Worker Editor role](https://developers.cloudflare.com/workers/authorization/workers/) for `molodchyk-com`. Store the matching `CLOUDFLARE_ACCOUNT_ID` in the same environment. The workflow passes both to the publish step only. [Release preparation](scripts/deployment/release.mjs) copies the checked files outside the checkout and omits the build hook, server code, routes and bindings. The homepage returns the first 12 characters of the deployed commit in `X-Site-Revision`.

Keep public pages available independently of metered services. [Cloudflare serves static asset requests for free](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/). Missing files return 404. Any future API should be deployed separately, with bounded usage and a tested response when its quota runs out. The hosting check flags new top-level configuration keys and changes to asset routing. It cannot inspect account settings or third-party billing.

### GitHub Pages

The fallback job in the same workflow builds from the validated `dist/` directory and adds `CNAME` and `.nojekyll`. Its GitHub Pages permissions stay separate from the Cloudflare job.

The workflow prepares `_site/` manually. If a new public top-level folder is added, include it in both the workflow and the Cloudflare publication list.

### Verification

The publishing workflow runs `node scripts/deployment/verify-live.mjs` once per release. It compares the public files, including binary assets, against the build and checks the deployed commit, recovery page, crawler policy, sitemap, redirects and response headers. For a manual recheck, build the matching revision first. Compare `X-Site-Revision` with the expected commit before retrying or rolling back in Workers deployments.

Run repeat browser tests against the local build. The production check makes one GET per public file plus three redirect checks on a successful first attempt. Each attempt logs cumulative request counts by hostname, including retries, and uses the `MolodchykReleaseCheck` user agent with the revision. Compare these counts and the run time with the Cloudflare request graph. Requests include assets and checks and cannot measure individual visitors.

After pushing a site change, also open these links in a browser.

- `https://molodchyk.com/`
- `https://molodchyk.com/?lang=vi`
- The localizations of `/documents/`, `/it/` and `/hiring/`, including the example links and a return visit with a saved preference.
- `https://molodchyk.com/extensions/`, the linked guides, `/robots.txt` and `/sitemap.xml`
- `https://molodchyk.com/mail-archive/` and its English and Vietnamese privacy pages
- `https://molodchyk.com/motionblock/uninstall/?source=chrome&version=1.0.1&lang=en`
- `https://molodchyk.com/youtube-mix-blocker/uninstall/?source=chrome&version=1.5.4&lang=en`
- `https://molodchyk.com/extensions/uninstall/#product=storepilot&source=firefox&version=1.3.3&lang=en`

## Public Repo Hygiene

Everything in this repository is public, including files that are not deployed.

Do not commit secrets, private planning notes, raw exports, personal schedules, screenshots with sensitive browser chrome, local machine paths, or image metadata that exposes private context.
