# T1 — Requirements Baseline and Agile Plan

Project: Vibe-Coded Personal Website (TSIS #01, Software Engineering, KBTU)
Author: Amanbayev Didar
Vibe-coding platform: Bolt.new (free tier) · Planning/docs assistant: Claude (Anthropic)
Baseline version: v0.1 (written before any code was generated)

## 1. Target audience

| Audience | What they need from the site |
|---|---|
| Course teacher / assessors | Verify required content, three languages, engineering evidence |
| University staff, exchange/master's programme committees | Education, completed subjects, achievements, plans |
| Internship recruiters / IT companies in Kazakhstan | Skills, projects, professional links, a safe contact method |
| Classmates, club members, family | Interests, activities, a link they can share |

## 2. User goals

- G1. Understand who the author is within 10 seconds of opening the home page.
- G2. Read the site in Kazakh, Russian or English and switch at any moment.
- G3. Find education, subjects, activities, projects and plans in at most 2 clicks.
- G4. Contact the author without the author exposing a phone number or address.
- G5. Use the site comfortably on a phone.

## 3. Scope

In scope: static multi-page personal website (Home, Education, Activities, Projects, Plans, Contact, 404), three languages (kk, ru, en), responsive layout, accessible navigation, a contact form that validates input and opens the visitor's mail client, deployment on InfinityFree free hosting with a free subdomain over HTTPS.

## 4. Constraints

- C1. Hosting: InfinityFree free plan only, free subdomain; no purchased host, domain or subscription.
- C2. Vibe coding on Bolt.new free tokens only → prompts must be compact and context-rich.
- C3. Static files uploadable through the InfinityFree File Manager/FTP: plain HTML, CSS, vanilla JavaScript; no build step, no Node server, no database.
- C4. InfinityFree free hosting does not offer PHP `mail()` (to be re-checked during deployment) → no server-side e-mail sending.
- C5. Deadline: 06 Dec 2026 23:59:59. Individual work.
- C6. Only truthful information; nothing private (see T2).

## 5. Exclusions (explicitly out of scope)

- E1. Authentication / private area (optional in the brief; excluded to avoid a cosmetic login — see design decision D4).
- E2. Server-side storage of visitor data, databases, analytics, cookies or trackers.
- E3. Blog/CMS, comments, visitor accounts.
- E4. Publishing grades, transcripts, certificates as files, student ID, phone number, home address, private photos.
- E5. Custom (paid) domain.

## 6. Risks

| ID | Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|---|
| R-01 | Bolt.new free tokens run out before the site is complete | Med | High | One detailed initial prompt; small targeted follow-ups; export code to GitHub after every working state |
| R-02 | AI generates fabricated claims or placeholder text | High | High | Content supplied by the author only; grep for "Lorem", "TODO", "John"; manual review (T4) |
| R-03 | Machine-translated Kazakh/Russian text is wrong or unnatural | Med | Med | Author reviews every string; native-speaker check during user test |
| R-04 | InfinityFree limitations (no mail(), SSL issuance delay, caching, ads/suspension on inactivity) | Med | Med | Static site, mailto form, issue SSL early, test public URL, record limitations |
| R-05 | Oversharing personal data | Low | High | Public/private/omitted classification (T2) before writing content |
| R-06 | Bolt produces React/Vite project instead of static files | Med | Med | Constraint stated explicitly in prompt; if it happens, upload built `dist/` and record it |
| R-07 | Similarity to classmates' sites (plagiarism rule) | Low | High | Own content, own design choices, own colour palette and layout |

## 7. Functional requirements

| ID | Requirement |
|---|---|
| FR-01 | The Home page shall show the author's name, a short introduction and a clearly visible language selector (KK / RU / EN). |
| FR-02 | The Education page shall present KBTU, the author's major at KBTU and the previous high school. |
| FR-03 | The Education page shall list completed subjects (or a selected learning portfolio) with a one-sentence accurate description each. |
| FR-04 | The Activities page shall present hobbies, achievements and extracurricular activities as separate groups. |
| FR-05 | The Projects page shall present projects or evidence of skills; external links shall be shown only for items that are safe to publish and shall open with `rel="noopener noreferrer"`. |
| FR-06 | The Plans page shall present future study and career plans. |
| FR-07 | The Contact page shall provide professional links (e.g. GitHub, LinkedIn, university e-mail) and a short privacy statement. |
| FR-08 | The Contact page shall provide a contact form (name, e-mail, message) that validates input on the client, shows validation messages in the current language and, when valid, opens the visitor's mail client with a pre-filled message; no data is stored. |
| FR-09 | Every page shall provide a language switcher; switching shall keep the visitor on the same page and remember the choice for the next visit. |
| FR-10 | Every page shall provide the same main navigation; on narrow screens it shall collapse into an accessible menu button. |
| FR-11 | Every page shall set `<html lang>`, the page `<title>` and meta description in the selected language. |
| FR-12 | Unknown URLs shall show a friendly 404 page in the three languages with a link back to Home. |

## 8. Non-functional requirements

| ID | Category | Requirement (measurable) |
|---|---|---|
| NFR-01 | Responsiveness | Layout works from 320 px to 1920 px width with no horizontal scrolling; tested at 360, 768 and 1440 px. |
| NFR-02 | Accessibility | WCAG 2.1 AA basics: alt text on all meaningful images, text contrast ≥ 4.5:1, full keyboard operation, visible focus, skip-to-content link, one `<h1>` per page; Lighthouse Accessibility ≥ 90. |
| NFR-03 | Usability | Every section reachable in ≤ 2 clicks from Home; language change in 1 click; a first-time tester completes 5 tasks without help. |
| NFR-04 | Privacy | No phone number, home address, grades, ID numbers, documents or other people's data/photos without permission; no cookies, analytics or third-party trackers. |
| NFR-05 | Security | Site served over HTTPS with HTTP→HTTPS redirect; no secrets/API keys in the repository or bundle; user input never inserted as HTML (no `innerHTML` with input); external links use `noopener`. |
| NFR-06 | Performance | Lighthouse Performance ≥ 85 on mobile; each page ≤ 1 MB transferred; images compressed (WebP/JPEG, ≤ 200 KB each). |
| NFR-07 | Maintainability | All translatable text lives in `js/lang/{kk,ru,en}.js`, separate from HTML/CSS; one shared stylesheet; README and AGENTS.md describe structure and commands; no unused files or dependencies. |
| NFR-08 | Compatibility | Works in current Chrome, Firefox, Edge and Safari (iOS) and Chrome on Android. |
| NFR-09 | Internationalisation | All files UTF-8 (`<meta charset="utf-8">`); Kazakh letters ә ғ қ ң ө ұ ү һ і render correctly on the deployed site. |
| NFR-10 | Dependability | If JavaScript fails, the English baseline content and navigation remain readable; source is backed up in a Git repository and as a release ZIP. |

## 9. User stories and acceptance criteria

**US-01 — First impression.** As a recruiter, I want to see who Didar is on the home page, so that I can decide whether to read further.
- AC-01: Given I open the home URL, When the page loads, Then I see the name, a 2–3 sentence introduction, a photo or avatar with alt text, and links to all sections.

**US-02 — Language choice.** As a Kazakh-, Russian- or English-speaking visitor, I want to choose my language on any page, so that I can read everything comfortably.
- AC-02: Given I am on any main page, When I click KK, RU or EN, Then all navigation, headings, body text, buttons and the page title change to that language and I stay on the same page.
- AC-03: Given I chose a language before, When I open the site again or follow an internal link, Then the site opens in the same language.
- AC-04: Given the Kazakh version is shown, When I read the text, Then special letters (ә, ғ, қ, ң, ө, ұ, ү, һ, і) display correctly and `<html lang="kk">` is set.

**US-03 — Education and subjects.** As an admissions reviewer, I want to see Didar's education and completed subjects, so that I can understand his academic background.
- AC-05: Given I open Education, When the page loads, Then I see KBTU, the major and the previous high school.
- AC-06: Given I open Education, When I look at the subjects list, Then each subject has a name and a short accurate description, and no grades are shown.

**US-04 — Activities and achievements.** As a club organiser, I want to see hobbies, achievements and extracurricular activities, so that I know Didar's interests beyond study.
- AC-07: Given I open Activities, When the page loads, Then hobbies, achievements and extracurricular activities are shown as three labelled groups.

**US-05 — Projects and plans.** As a recruiter, I want to see projects and future plans, so that I can judge skills and direction.
- AC-08: Given I open Projects, When I click a project link, Then it opens a safe public page in a new tab with `rel="noopener noreferrer"`.
- AC-09: Given I open Plans, When the page loads, Then study and career plans are shown.

**US-06 — Safe contact.** As a visitor, I want to contact Didar easily, so that I can send an offer or question without needing his phone number.
- AC-10: Given I am on Contact, When I submit the form with an empty field or an invalid e-mail, Then I see a validation message in the current language next to the field and nothing is sent.
- AC-11: Given I filled the form correctly, When I press Send, Then my mail client opens with the recipient, subject and message pre-filled, and nothing is stored on the server.
- AC-12: Given I am on Contact, When I read the page, Then I see professional links and a short privacy statement, and no phone number or address.

**US-07 — Mobile use.** As a visitor on a phone, I want the site to fit my screen, so that I can read and navigate with one hand.
- AC-13: Given a 360 px wide screen, When I open any page, Then there is no horizontal scrolling and the menu button opens/closes the navigation.
- AC-14: Given I use only the keyboard, When I press Tab through a page, Then every link and control is reachable with a visible focus indicator, and "Skip to content" appears first.

**US-08 — Lost visitor.** As a visitor who followed a broken link, I want a helpful error page, so that I can get back to the site.
- AC-15: Given I open a non-existent URL on the deployed site, When the server responds, Then a 404 page with a "Back to home" link is shown.

### Traceability FR/NFR → US/AC

| Requirement | Stories / criteria |
|---|---|
| FR-01 | US-01 / AC-01 |
| FR-02, FR-03 | US-03 / AC-05, AC-06 |
| FR-04 | US-04 / AC-07 |
| FR-05, FR-06 | US-05 / AC-08, AC-09 |
| FR-07, FR-08 | US-06 / AC-10, AC-11, AC-12 |
| FR-09, FR-11, NFR-09 | US-02 / AC-02, AC-03, AC-04 |
| FR-10, NFR-01, NFR-02 | US-07 / AC-13, AC-14 |
| FR-12, NFR-10 | US-08 / AC-15 |
| NFR-04 | AC-06, AC-12 + T2 review |
| NFR-05, NFR-06, NFR-07, NFR-08 | Tests T-11…T-14 (see 06_testing.md) |

## 10. Prioritised product backlog

Priority: M = Must, S = Should, C = Could (MoSCoW).

| # | Item | Links | Priority | Estimate | Iteration |
|---|---|---|---|---|---|
| B-01 | Page skeleton, shared header/nav/footer, CSS variables | FR-10, NFR-07 | M | 2 h | 1 |
| B-02 | i18n engine + EN dictionary, switcher, persistence | FR-09, FR-11 | M | 2 h | 1 |
| B-03 | Home, Education, Activities, Projects, Plans content (EN) | FR-01…FR-06 | M | 3 h | 1 |
| B-04 | Contact page, links, privacy statement | FR-07 | M | 1 h | 1 |
| B-05 | KK and RU dictionaries, reviewed by author | FR-09, NFR-09 | M | 3 h | 2 |
| B-06 | Contact form with validation + mailto | FR-08 | M | 1.5 h | 2 |
| B-07 | Mobile menu, responsive fixes | NFR-01 | M | 1.5 h | 2 |
| B-08 | Accessibility pass (alt, contrast, focus, skip link) | NFR-02 | M | 1.5 h | 2 |
| B-09 | 404 page + `.htaccess` (HTTPS redirect, ErrorDocument, headers) | FR-12, NFR-05 | S | 1 h | 2 |
| B-10 | Image optimisation, performance check | NFR-06 | S | 1 h | 2 |
| B-11 | Agentic review + corrections | T7 | M | 2 h | 2 |
| B-12 | InfinityFree deployment, SSL, public tests | T8 | M | 2 h | 3 |
| B-13 | Subtle scroll/entrance animations respecting `prefers-reduced-motion` | — | C | 1 h | 3 |
| B-14 | Additional language (e.g. Turkish) | — | C | 2 h | backlog |

## 11. Iterations and supervision checkpoints

| Iteration | Dates (2026) | Goal | Backlog items |
|---|---|---|---|
| Iteration 1 — MVP | 29 Nov – 1 Dec | Working EN site with all sections and language engine | B-01…B-04 |
| Iteration 2 — Quality | 2 Dec – 4 Dec | Full KK/RU, form, mobile, accessibility, review fixes | B-05…B-11 |
| Iteration 3 — Launch | 5 Dec – 6 Dec | Deployed HTTPS site, launch evidence, report | B-12, B-13 |

Checkpoint change log (fill in after each supervision meeting):

| Checkpoint | Date | Teacher feedback | What changed in requirements/plan |
|---|---|---|---|
| CP-01 Requirements approval | | | |
| CP-02 Design approval | | | |
| CP-03 Prototype review | | | |
| CP-04 Quality review | | | |
| CP-05 Launch review | | | |
