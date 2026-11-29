# Project memory

## Product intent & audience

- Personal portfolio website for a KBTU student (owner email: `d_amanbayev@kbtu.kz`).
- Audience: recruiters, academic contacts, peers.

## Brand personality & voice

- Trilingual (EN / RU / KK); English is the default/fallback language in HTML.
- Professional, concise, student-appropriate tone.

## Visual design & UX direction

- Multi-page static site: `index`, `education`, `activities` (Hobbies & achievements), `projects`, `plans`, `contact`, `404`.
- Shared footer on every page with LinkedIn, GitHub, and university email (`mailto:`) links.
- Contact page has a form with a `data-recipient` attribute and inline LinkedIn/GitHub/email links.
- Translations stored in per-language dictionaries: `js/lang/en.js`, `js/lang/ru.js`, `js/lang/kk.js`.
- Known dictionary keys: `act.extraTitle`, `act.extra`, `contact.intro`, projects skills list.

## Decisions, constraints & rationale

- University email is the single contact address (form recipient + footer + contact links).
- Skills list order: Java, SQL, …, Networking basics (appended last).
- Extracurricular section renamed to "Outside the classroom" / "Вне учёбы" / "Сабақтан тыс".
- No `[FILL` placeholders may remain anywhere in the repo after edits.
- When editing dictionaries, update all three language files together to keep parity.

## Open questions & assumptions

- Language switching mechanism and dictionary loader not yet inspected; assumed JS-driven.
- Form backend/action not described; assumed client-side `mailto` behavior via `data-recipient`.
- Assumed KBTU = Kazakh-British Technical University; not confirmed in-repo.