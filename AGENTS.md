# AGENTS.md — instructions for AI coding agents

## Project scope
Personal website of Didar Amanbayev (KBTU student) for the Software Engineering course, TSIS #01.
Static site, three languages (Kazakh `kk`, Russian `ru`, English `en`), hosted on InfinityFree free hosting.
Requirements: `docs/01_requirements.md` (FR-01…FR-12, NFR-01…NFR-10, US-01…US-08, AC-01…AC-15).
Design: `docs/03_design.md`.

## Hard constraints
- Plain HTML5 + CSS3 + vanilla JavaScript (ES2018). **No frameworks, no npm packages, no build step, no CDN scripts.**
- Must run by opening files over HTTPS on Apache; no server-side code, no database, no PHP `mail()`.
- No cookies, analytics, trackers or third-party embeds.
- Never invent personal facts, skills, awards, numbers or testimonials. Use only text from the dictionaries; if content is missing, leave a visible `[FILL]` marker and report it.
- Never publish phone numbers, home address, grades, student ID, documents or photos of other people.
- No secrets, API keys or passwords anywhere in the repository.

## Repository map
```
*.html            7 pages (index, education, activities, projects, plans, contact, 404)
.htaccess         HTTPS redirect, ErrorDocument 404, security headers
css/style.css     the only stylesheet (CSS custom properties, mobile-first)
js/i18n.js        language engine
js/main.js        mobile menu, contact form, footer year
js/lang/{en,ru,kk}.js  dictionaries: window.I18N.<lang> = { "key": "text" }
assets/img/       optimised images
docs/             requirements, privacy, design, testing
diagrams/         PlantUML sources
prompts/          prompts used with AI tools
```

## Conventions
- Semantic HTML: `header`, `nav`, `main#main`, `section`, `footer`; exactly one `h1` per page; skip link first in `body`.
- Every visible string has `data-i18n="section.key"`; attributes via `data-i18n-attr="alt:key;placeholder:key"`. Keys are identical in all three dictionaries.
- Insert translated text with `textContent` only — never `innerHTML` with dictionary or user data.
- Class names in kebab-case; no inline styles; colours only via CSS variables in `:root`.
- External links: `target="_blank" rel="noopener noreferrer"`.
- Animations must be disabled under `@media (prefers-reduced-motion: reduce)`.
- Commit messages: `type: short summary (IDs)` e.g. `feat: contact form validation (FR-08, AC-10)`.

## Commands
- Local preview: `python3 -m http.server 8000` then open http://localhost:8000
- Check missing translation keys: open the browser console — `i18n.js` warns `Missing key …`.
- Find leftovers before release: `grep -rniE "lorem|todo|\[fill\]|example\.com|john doe" --include=*.{html,js,css} .`
- Deploy: upload only *.html, .htaccess, css/, js/, assets/ to htdocs/ (never .bolt/, docs/, diagrams/, prompts/, evidence/).

## Acceptance criteria (definition of done for any change)
- AC-01…AC-15 in `docs/01_requirements.md` still pass.
- Page works at 360 px, 768 px, 1440 px with no horizontal scroll.
- All three languages complete; no `[FILL]` markers and no console errors.
- Lighthouse (mobile): Accessibility ≥ 90, Performance ≥ 85.
