# T6 — Testing, Security and Quality

## 1. Test cases and traceability

Environment: L = local (`python3 -m http.server`), D = deployed HTTPS site. Result: Pass / Fail → fixed (defect ID).

| Test | Type | Covers | Steps | Expected | Env | Result | Evidence |
|---|---|---|---|---|---|---|---|
| T-01 | Navigation | AC-01, FR-10 | Open Home; click every nav item and back on each page | Each page opens, active item has `aria-current`, no 404 | L, D | | screenshot |
| T-02 | Language switching | AC-02, FR-09 | On each of 6 pages click KK, RU, EN | All text, buttons, title change; same page stays open | L, D | | 3 screenshots |
| T-03 | Language persistence | AC-03 | Choose RU, go to another page, close tab, reopen | Site opens in RU; links contain `?lang=ru` | D | | |
| T-04 | Encoding & lang attr | AC-04, NFR-09 | Open KK version; inspect `<html lang>`; read ә ғ қ ң ө ұ ү һ і | `lang="kk"`, all letters render, `charset=utf-8` header | D | | DevTools screenshot |
| T-05 | Content check | AC-05…AC-09, AC-12 | Read Education, Activities, Projects, Plans, Contact in 3 languages | All required content present, no grades/phone/address, no `[FILL]`/Lorem | D | | |
| T-06 | Form validation | AC-10, FR-08 | Submit empty form; then invalid e-mail `abc@`; in each language | Localized error under each field, focus moves to first error, nothing sent | L | | |
| T-07 | Form success | AC-11 | Fill valid data, press Send | Mail client opens with recipient, subject, body pre-filled | D | | |
| T-08 | Responsive layout | AC-13, NFR-01 | DevTools 360 / 768 / 1440 px; real phone | No horizontal scroll; ☰ opens/closes menu; `aria-expanded` toggles | L, D | | 3 screenshots |
| T-09 | Keyboard & focus | AC-14, NFR-02 | Tab through Home and Contact using keyboard only | Skip link first; all controls reachable; focus visible; Esc closes menu | L | | |
| T-10 | Automated accessibility | NFR-02 | Lighthouse (mobile) Accessibility + WAVE extension on 3 pages | Score ≥ 90; no contrast or missing-alt errors | D | | report screenshot |
| T-11 | Links check | FR-05, AC-08 | Check all external links (W3C Link Checker / manual) | No broken links; `target=_blank` links have `rel="noopener noreferrer"` | D | | |
| T-12 | HTML/CSS validity | NFR-07 | validator.w3.org and jigsaw.w3.org/css-validator on every page | No errors (warnings documented) | D | | |
| T-13 | Browser compatibility | NFR-08 | Open in Chrome, Firefox, Edge, Safari iOS / Chrome Android | Same layout and behaviour | D | | |
| T-14 | Error handling | AC-15, FR-12, NFR-10 | Open `/does-not-exist`; disable JavaScript and reload Home | 404 page with link home; with JS off EN content + nav still readable | D | | |
| T-15 | HTTPS & headers | NFR-05 | Open `http://…` ; check securityheaders.com | Redirects to `https://`; padlock; headers present | D | | |
| T-16 | Performance | NFR-06 | Lighthouse Performance (mobile); Network tab page weight | ≥ 85; each page ≤ 1 MB | D | | |
| T-17 | User test | NFR-03, US-01…US-07 | Another person on a phone completes 5 tasks (below) without help | All tasks completed; comments recorded | D | | notes/photo |

## 2. Manual user test (at least one other person)

Tester: [name/initials, relationship, consent to be mentioned] · Device: [ ] · Date: [ ]

| # | Task | Completed? | Time | Comments |
|---|---|---|---|---|
| 1 | Switch the site to Kazakh (or your language) | | | |
| 2 | Find where Didar studied before KBTU | | | |
| 3 | Find one achievement | | | |
| 4 | Open one project | | | |
| 5 | Send Didar a test message | | | |

## 3. Defect log

| ID | Found by (test) | Description | Severity | Fix (commit) | Retest |
|---|---|---|---|---|---|
| DEF-01 | | | | | |

## 4. Security and dependability review

| Area | Check | Status / evidence |
|---|---|---|
| HTTPS | Free SSL issued in InfinityFree panel; `.htaccess` redirects HTTP→HTTPS | |
| Input validation | Form: `required`, `type=email`, `maxlength`, JS validation; values encoded with `encodeURIComponent` in mailto; never written via `innerHTML` | |
| Secret handling | No keys/passwords in repo (`grep -riE "password|api[_-]?key|secret"`); hosting/FTP credentials not submitted | |
| Authentication | Not implemented (exclusion E1, decision D4) — no threat surface | |
| Graceful failure | EN fallback without JS; missing keys fall back to EN; 404 page; `localStorage` in try/catch | |
| Third parties | No trackers, no CDN scripts → no supply-chain risk | |
| Backup | GitHub repository + tag `v1.0` + release ZIP stored offline | |
