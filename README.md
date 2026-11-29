# Didar Amanbayev — Personal Website (TSIS #01)

Trilingual (Қазақша / Русский / English) personal website built through a documented vibe-coding workflow
for the AI-Driven Software Engineering course at KBTU.

- **Live site:** https://[FILL-subdomain].freedev.app  (HTTPS)
- **Vibe-coding platform:** Bolt.new (free tier) — project link: [FILL]
- **Release:** tag `v1.0` · final commit `[FILL]` · launch date `[FILL]`

## Features
- Pages: Home, Education & Subjects, Activities, Projects, Plans, Contact, 404
- Language switcher on every page (KK/RU/EN), remembered in `localStorage`, `?lang=` links
- Responsive mobile-first layout with accessible menu button
- Contact form with localized validation that opens the visitor's mail client (no data stored)
- No cookies, analytics or trackers; HTTPS redirect and security headers via `.htaccess`

## Structure
See `AGENTS.md` → *Repository map*. Requirements, design, testing and privacy documents are in `docs/`,
UML sources in `diagrams/` (PlantUML), AI prompts in `prompts/`.

## Run locally
```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy (InfinityFree)
1. Create a free InfinityFree account → *Create Account* → choose a free subdomain.
2. Control panel → *SSL/TLS* → issue a free certificate for the subdomain and wait until it is active.
3. *File Manager* → `htdocs/` → upload all site files (not `docs/ diagrams/ prompts/ evidence/`).
4. Open `https://…` and run tests T-12…T-14 from `docs/06_testing.md`.

## Adding / editing content
Edit the dictionaries `js/lang/en.js`, `ru.js`, `kk.js` — the same key must exist in all three.

## Licence
Code: MIT © 2026 Didar Amanbayev (see `LICENSE`). Photos: © Didar Amanbayev, all rights reserved.
Third-party components: see `docs/03_design.md` §5.
