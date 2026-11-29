# T7 — Agentic Code Review (Exchange 5: review)

- Reviewer agent: Claude (Anthropic), model Claude Opus 5.5, 29 Nov 2026
- Code reviewed: `Rika105/personal_website` @ commit `8d90893` ("Import current project from Bolt"), Bolt.new version 2
- Review scope given to the agent: requirements FR-01…FR-12, NFR-01…NFR-10, AC-01…AC-15; security; accessibility (WCAG 2.1 AA); maintainability (AGENTS.md conventions)
- Method: static reading of all files; automated key-parity check of `js/lang/{en,ru,kk}.js` against the approved content; headless Chrome (Playwright) run at 1280 px and 360 px, with and without JavaScript; local HTTP server

Automated checks that passed: all `data-i18n` keys exist in all three dictionaries (0 missing); every EN/RU/KK string matches the approved content word for word (0 differences); form shows localized errors and focuses the first invalid field; `.htaccess` contains HTTPS redirect, 404 page, UTF-8 and the three security headers; all external links have `rel="noopener noreferrer"`; no secrets in the code.

## Findings

| ID | Severity | File | Requirement | Finding and evidence | Suggested fix |
|---|---|---|---|---|---|
| RV-01 | High | all 7 `*.html` | NFR-01, NFR-02, AC-13 | **The stylesheet is never loaded.** No page has `<link rel="stylesheet" href="css/style.css">`. Headless Chrome shows an unstyled page (screenshot `before/home_desktop.png`); at 360 px `scrollWidth` = 488 px → horizontal scroll. The dark theme, mobile menu and focus styles are all missing. | Add `<link rel="stylesheet" href="css/style.css">` in `<head>` of every page. |
| RV-02 | High | `js/i18n.js` `applyLang()` | FR-09, AC-03 | **`?lang=` accumulates and the wrong language wins.** Each switch appends another parameter: after EN→RU→KK the link is `education.html?lang=en&lang=ru&lang=kk`. `URLSearchParams.get()` returns the first value, so the next page opens in **English** although KK was chosen (verified in Chrome). Also the current page URL keeps the old `?lang=`, so a reload reverts the choice. | Build links with `new URL(href, location.href)` and `searchParams.set("lang", lang)`; update the current URL with `history.replaceState`. |
| RV-03 | Medium | `css/style.css` `.reveal` | NFR-10 | Elements with `.reveal` start at `opacity: 0` and only appear when `main.js` adds `.in`. If JavaScript fails or is disabled, most of each page is invisible (hidden once RV-01 is fixed). | Only hide `.reveal` when JS is running, e.g. `.js .reveal { opacity:0 }` and add class `js` to `<html>` at the top of `i18n.js`. |
| RV-04 | Medium | `projects.html` (inline `<script>`) | NFR-07, NFR-10 | Skills tags are rendered by an inline script: logic mixed into HTML (against AGENTS.md), blocks a strict Content-Security-Policy, and without JS the Skills section is empty. | Move the logic into `main.js` (listen to the existing `langchange` event) and put the tags as static HTML. |
| RV-05 | Medium | `index.html`, `projects.html` | NFR-02 | Heading levels skip: `h1` → `h3` on Home cards and project cards (`h3` before `h2` on Projects). Lighthouse reports "Heading elements are not in sequentially-descending order". | Use `h2` for Home cards; on Projects add an `h2` section heading before project cards or make cards `h2`. |
| RV-06 | Low | `index.html` | NFR-04, maintainability | Bolt inserted `og:image`/`twitter:image` pointing to `https://bolt.new/static/og_default.png` — shows Bolt's branding in link previews and loads a third-party image. | Remove the two tags. |
| RV-07 | Low | all pages | NFR-02, FR-11 | Some accessible names are not translated: logo `aria-label="Home"`, switcher `aria-label="Language"`, `nav aria-label="Primary"`, cards section `aria-label="Pages"`. A screen reader user in KK/RU hears English. | Add keys (`ui.home`, `ui.language`, `ui.primaryNav`, `ui.pages`) and use `data-i18n-attr="aria-label:…"`. |
| RV-08 | Low | `contact.html`, `activities.html` | NFR-10 | English fallback text in HTML is stale: `contact.intro` still says "The easiest way to reach me is LinkedIn…", `act.extraTitle` still "Extracurricular". Visible when JS is off. | Copy current `en.js` texts into the HTML. |
| RV-09 | Low | `.htaccess` | NFR-05 | No Content-Security-Policy. All scripts and styles are local, so a strict policy is possible (after RV-04). | `Header always set Content-Security-Policy "default-src 'self'; img-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'"` |
| RV-10 | Low | root | NFR-07 | `package-lock.json` is empty and there is no `package.json` → Bolt shows "No preview available"; `.bolt/`, `.gitkeep`, `package-lock.json` are tooling files that must not be uploaded to hosting. | Delete `package-lock.json` and `.gitkeep`; list deploy files in README. |
| RV-11 | Low | `index.html` header | Usability | The menu button has `data-i18n="ui.menu"`, so the ☰ icon is replaced by the text "Menu / Меню / Мәзір". | Remove `data-i18n` from the button, keep only the translated `aria-label`, show ☰. |
| RV-12 | Low | all pages | Dependability | No favicon → every page request logs a 404 for `/favicon.ico` on the server. | Add a small SVG favicon (`>_` in green) and `<link rel="icon">`. |

## Author verification and decision

*(fill in after you check each finding yourself — open the file, reproduce, then decide)*

| ID | Verified by author (how) | Decision | Reason / evidence |
|---|---|---|---|
| RV-01 | | Accepted | |
| RV-02 | | Accepted | |
| RV-03 | | Accepted | |
| RV-04 | | Accepted | |
| RV-05 | | Accepted | |
| RV-06 | | **Corrected** | Removing the tags loses link previews entirely. Corrected: replace them with own `og:title`, `og:description` and `og:image` = own photo with the absolute HTTPS URL after deployment. |
| RV-07 | | Accepted | |
| RV-08 | | Accepted | |
| RV-09 | | Accepted (test after deploy) | |
| RV-10 | | Accepted | |
| RV-11 | | **Rejected** | A visible text label ("Меню") is clearer for first-time and less technical visitors than an icon alone, and WCAG recommends visible labels. Keeping the text; the ☰ can be added before it as decoration. |
| RV-12 | | Accepted | |

The task requires ≥ 3 accepted, 1 corrected, 1 rejected — the proposed decisions above satisfy it, but each must be confirmed by your own check.

## Re-check after fixes (Bolt exchange 3, commit after `8d90893`)

Same headless-Chrome script re-run on the fixed code (`evidence/review_after/`):

| ID | Result after fix |
|---|---|
| RV-01 | 7/7 pages link `css/style.css`; dark theme renders; 360 px `scrollWidth` = 360 (no horizontal scroll) ✅ |
| RV-02 | After EN→RU→KK the nav link is `education.html?lang=kk`; next page opens with `lang="kk"`, title "Білім — Дидар Аманбаев" ✅ |
| RV-03 | JavaScript disabled: hero opacity = 1, content visible ✅ |
| RV-04 | No inline `<script>`; skills are static tags + `renderSkills()` in `main.js` ✅ |
| RV-05 | Home cards `h2`; Projects `h1 → h2 → h3` ✅ |
| RV-06 | bolt.new image tags removed; `og:title`/`og:description` added ✅ (own og:image after deployment) |
| RV-07 | Logo, switcher, nav and cards section aria-labels translated ✅ |
| RV-08 | English HTML fallback equals `en.js` ✅ |
| RV-09 | CSP header present in `.htaccess` — verify on deployed site (T-15) |
| RV-10 | `package-lock.json`, `.gitkeep` deleted ✅ |
| RV-11 | Rejected — menu label kept ("Мәзір" / "Меню" / "Menu") |
| RV-12 | `assets/img/favicon.svg` added; no favicon 404 ✅ |
| Extra | DEF: `assets/img/didar.webp` was missing in the repository (photo 404) → added in release commit |
