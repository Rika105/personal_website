# T3 — Software Design

## 1. Sitemap

```mermaid
graph TD
  H[Home<br/>index.html] --> E[Education & Subjects<br/>education.html]
  H --> A[Activities<br/>activities.html]
  H --> P[Projects<br/>projects.html]
  H --> F[Plans<br/>plans.html]
  H --> C[Contact & Privacy<br/>contact.html]
  X[404<br/>404.html] -.-> H
  subgraph Every page
    N[Header: logo · nav · KK/RU/EN switcher]
    FT[Footer: links · privacy note · © year]
  end
```

All pages share the same header and footer; every section is one click from any page (NFR-03).

## 2. Low-fidelity wireframes

Desktop (≥ 1024 px):

```
┌──────────────────────────────────────────────────────────────┐
│ [Skip to content]                                            │
│ Didar A.   Home  Education  Activities  Projects  Plans  Contact   [KK|RU|EN] │
├──────────────────────────────────────────────────────────────┤
│  ┌────────┐   H1: Name                                       │
│  │ photo  │   2–3 sentence intro                             │
│  │ (alt)  │   [ Education → ]  [ Projects → ]                │
│  └────────┘                                                  │
├──────────────────────────────────────────────────────────────┤
│  ┌──────────┐  ┌──────────┐  ┌──────────┐   section cards   │
│  │Education │  │Activities│  │ Projects │   (grid, 3 cols)  │
│  └──────────┘  └──────────┘  └──────────┘                   │
├──────────────────────────────────────────────────────────────┤
│ Footer: GitHub · LinkedIn · e-mail | privacy note | © 2026  │
└──────────────────────────────────────────────────────────────┘
```

Mobile (≤ 600 px):

```
┌───────────────────────┐
│ Didar A.  [KK|RU|EN] ☰│
├───────────────────────┤
│      ┌────────┐       │
│      │ photo  │       │
│      └────────┘       │
│   H1: Name            │
│   intro text          │
│ [ Education → ]       │
│ [ Projects  → ]       │
├───────────────────────┤
│ ┌───────────────────┐ │
│ │ Education card    │ │   cards stack
│ └───────────────────┘ │   in one column
│ ┌───────────────────┐ │
│ │ Activities card   │ │
│ └───────────────────┘ │
├───────────────────────┤
│ footer links          │
└───────────────────────┘
☰ opens a full-width vertical menu (aria-expanded toggles)
```

Contact page (both sizes): links list → form (Name, E-mail, Message, [Send]) with error text under each field → privacy statement.

## 3. Architecture

Static client-side website, no server code and no build step (constraints C3, C4).

```
/ (public_html on InfinityFree)
├── index.html  education.html  activities.html  projects.html  plans.html  contact.html  404.html
├── .htaccess            HTTPS redirect, ErrorDocument 404, security headers, UTF-8
├── css/style.css        one stylesheet, CSS custom properties, mobile-first media queries
├── js/i18n.js           language engine (detect, apply, persist, switcher)
├── js/main.js           mobile menu, contact form validation + mailto, footer year
├── js/lang/en.js        dictionary  window.I18N.en = { "nav.home": "Home", ... }
├── js/lang/ru.js        dictionary
├── js/lang/kk.js        dictionary
└── assets/img/          compressed images (WebP/JPEG), favicon
```

- **Pages**: each HTML page is semantic (`header`, `nav`, `main`, `section`, `footer`, one `h1`). Translatable elements carry `data-i18n="key"`; attributes use `data-i18n-attr="placeholder:key"` / `alt:key`.
- **Content vs presentation**: text lives in the three dictionaries; layout in HTML; styling in CSS only (no inline styles). The HTML contains the English text as a baseline so the site is readable if JS fails (NFR-10).
- **Navigation**: same `<nav>` in every page with `aria-current="page"` on the active link; on < 768 px a `<button aria-expanded aria-controls>` toggles the menu.
- **Language-switching mechanism** (see sequence diagram):
  1. On load, `i18n.js` picks the language: `?lang=` URL parameter → `localStorage["lang"]` → browser language (`navigator.language` starting with kk/ru) → default `en`.
  2. It replaces text of every `[data-i18n]` element using `textContent` (never `innerHTML`), sets `<html lang>`, `document.title`, `<meta name="description">`.
  3. The switcher buttons (`<button lang="kk" aria-pressed>`) save the choice in `localStorage` and re-apply without reloading; the visitor stays on the same page.
  4. Internal links get `?lang=xx` appended so a copied link opens in the same language.
- **Storage approach**: no database. Content = static files in the repository. The only client-side storage is one `localStorage` key `lang` (no cookies). Contact form data is not stored anywhere; it is passed to a `mailto:` URL.
- **Error handling**: missing dictionary key → fall back to English string, then to the key itself and `console.warn`; `localStorage` access wrapped in `try/catch` (private mode); `.htaccess` `ErrorDocument 404 /404.html`.

## 4. Design decisions and trade-offs

| ID | Decision | Alternatives | Why chosen | Trade-off accepted |
|---|---|---|---|---|
| D1 | Client-side i18n with JS dictionaries on one set of HTML pages | Separate folders `/kk/ /ru/ /en/` with duplicated HTML; PHP includes | One HTML per page → no triple maintenance; switching without reload; fits Bolt token budget | Search engines mostly index the English baseline; requires JS for KK/RU (mitigated by EN fallback) |
| D2 | Contact form opens `mailto:` after client validation | PHP `mail()`; third-party form service (Formspree etc.) | InfinityFree free plan does not send mail; third-party services collect visitor data and add a dependency | Visitor needs a mail client configured; no delivery confirmation — e-mail link shown as alternative |
| D3 | Plain CSS with custom properties, no CSS framework | Bootstrap / Tailwind via CDN | No external dependency or licence to track, small page weight, full control of design, easier to explain at demo | More CSS written by hand; fewer ready-made components |
| D4 | No authentication | Login area for private photos | Brief makes it optional and cosmetic logins earn nothing; no private content needs hosting | No restricted area; private photos are simply not published |
| D5 | Vanilla JS, no build step | React/Vite (Bolt default) | Upload directly through File Manager; nothing to compile; tiny bundle | Some repetition of header/footer markup across 7 pages |

## 5. Reuse and licensing

| Component | Source | Licence | Where used |
|---|---|---|---|
| Generated code | Bolt.new output, reviewed and edited by the author | MIT (author's licence, see LICENSE) | whole site |
| Fonts | System font stack (`system-ui, …`) — or [fill if a Google Font is used] | — / SIL OFL 1.1 | css/style.css |
| Icons | Inline SVG [fill: own drawing or e.g. Lucide] | — / ISC | header, footer, contact |
| Photos | Author's own | © author | assets/img |

## 6. UML

Editable sources in `/diagrams`:
- `use-case.puml` — visitor and author use cases.
- `sequence-language-switch.puml` — language-switching flow.
- `component.puml` — static component structure.
Render at https://www.plantuml.com/plantuml or with the PlantUML VS Code extension and insert PNGs into the report.
