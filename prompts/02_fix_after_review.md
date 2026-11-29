# Exchange 6 — Debugging + refactoring after the agentic review (Bolt.new)

Paste between the lines into the same Bolt project.

---
A code review found these defects. Fix exactly these, keep plain HTML/CSS/vanilla JS, do not change any texts in the dictionaries except the new keys in item 7, and do not add dependencies.

1) RV-01 (High): no page loads the stylesheet. Add `<link rel="stylesheet" href="css/style.css">` and `<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">` to the <head> of all 7 HTML pages.

2) RV-02 (High): in js/i18n.js applyLang(), internal links accumulate parameters (education.html?lang=en&lang=ru&lang=kk) and URLSearchParams.get returns the first one, so the wrong language opens. Rewrite the link update using `var u = new URL(href, location.href); u.searchParams.set("lang", lang);` and write back a relative href (pathname file name + search + hash). Store the original href once in `data-base-href` so repeated switches never stack. Also call `history.replaceState(null, "", "?lang=" + lang + location.hash)` when the language changes, so reloading keeps the chosen language.

3) RV-03: content with class .reveal is invisible when JavaScript is off. At the very top of js/i18n.js add `document.documentElement.classList.add("js");` and change CSS so only `.js .reveal` starts at opacity 0 (keep the reduced-motion rule).

4) RV-04: move the inline <script> from projects.html into js/main.js (function renderSkills, run on init and on the "langchange" event, use textContent, no innerHTML). In projects.html put the 12 skills as static <span class="tag"> elements inside #skills-tags so they show without JS.

5) RV-05: fix heading order. index.html cards: h3 → h2. projects.html: add `<h2 data-i18n="proj.listTitle">` before the project cards (EN "Study projects" | RU "Учебные проекты" | KK "Оқу жобалары") and keep card titles as h3.

6) RV-06: in index.html remove the two bolt.new og:image / twitter:image tags. Add on every page `<meta property="og:title">` = page title and `<meta property="og:description">` = the page meta description (update both from i18n.js too).

7) RV-07: translate accessible names. New keys in all three dictionaries and use them via data-i18n-attr:
- ui.home: Home | Главная | Басты бет  → logo aria-label
- ui.language: Language | Язык | Тіл → .lang-switch aria-label
- ui.primaryNav: Main navigation | Основная навигация | Негізгі навигация → nav aria-label
- ui.pages: Site sections | Разделы сайта | Сайт бөлімдері → index.html cards section aria-label

8) RV-08: make the English fallback text in HTML equal to en.js (contact.intro, act.extraTitle and any other differences).

9) RV-09: add to .htaccess inside <IfModule mod_headers.c>:
`Header always set Content-Security-Policy "default-src 'self'; img-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'"`

10) RV-10: delete package-lock.json and .gitkeep.

11) RV-12: create assets/img/favicon.svg — a 32×32 rounded dark square (#0b1210) with green (#4ade80) monospace text ">_".

Do NOT change the menu button text (keep the translated "Menu" label) — that review suggestion was rejected.
Finally list every changed file and confirm: no inline <script> or style="" remains, every page links css/style.css, and switching EN→RU→KK then clicking a nav link opens the page in Kazakh.
---
