# T2 — Content, Privacy and Ethical Review

## 1. Content inventory (all three languages)

Status: ✅ written & reviewed · ⏳ draft · ❌ missing. Text source is the author unless stated.

| ID | Page | Content item | EN | RU | KK | Source / owner |
|---|---|---|---|---|---|---|
| C-01 | Home | Name, introduction | | | | Author |
| C-02 | Home | Profile photo / avatar | n/a | n/a | n/a | [photo taken by …, owner: author] |
| C-03 | Education | KBTU, major, years | | | | Author |
| C-04 | Education | Previous high school | | | | Author |
| C-05 | Education | Completed subjects + descriptions | | | | Author (course names from KBTU curriculum) |
| C-06 | Activities | Hobbies | | | | Author |
| C-07 | Activities | Achievements | | | | Author (certificate kept offline, not published) |
| C-08 | Activities | Extracurricular activities | | | | Author |
| C-09 | Projects | Projects / skills + links | | | | Author's own repositories |
| C-10 | Plans | Study and career plans | | | | Author |
| C-11 | Contact | Professional links, privacy statement | | | | Author |
| C-12 | All | Navigation, buttons, validation messages, titles, meta descriptions | | | | Author (AI-assisted translation, reviewed) |
| C-13 | All | Icons | n/a | n/a | n/a | Inline SVG drawn for the project / or library + licence (e.g. Lucide, ISC licence) |
| C-14 | All | Fonts | n/a | n/a | n/a | System font stack (no licence needed) or Google Fonts (OFL) |

## 2. Personal data classification

| Detail | Class | Reason |
|---|---|---|
| Full name | Public | Needed for professional identity |
| University (KBTU), faculty/major, year of study | Public | Required content |
| Previous high school name and city | Public | Required content; no class/teacher names |
| Completed subject names | Public | Required content |
| Grades, GPA, transcripts | Omitted | Forbidden by brief |
| Student ID number | Omitted | Private identifier (also not used as subdomain name) |
| Phone number, home address, date of birth | Omitted | Forbidden / unnecessary |
| University or professional e-mail | Public | Contact method; personal e-mail not shown |
| GitHub / LinkedIn profile | Public | Professional links (checked for private content first) |
| Profile photo of the author | Public (author's choice) | Author's own photo; no other people in frame |
| Photos with friends/family/teammates | Omitted (or Public only with written permission) | Third-party consent |
| Names of teammates, teachers, coaches | Omitted unless permission given | Third-party data |
| Certificates (scans) | Omitted | Documents contain IDs/QR codes; achievement described in text only |
| Hobbies, interests | Public | Required content |

Permission log (only if another person appears):

| Person | What is published | Permission form (message/date) |
|---|---|---|
| — | — | — |

## 3. Privacy and ethical risk assessment

| Risk | Description | Mitigation | Residual risk |
|---|---|---|---|
| Oversharing | Personal sites invite too much detail (exact location, schedule, family) that can be combined for social engineering. | Classification table above; final read-through of every page in all three languages before launch; no EXIF location in photos (metadata stripped). | Low |
| Copyright | Icons, fonts, photos or code snippets from the internet may be licensed. | Only own photos; system fonts or OFL fonts; icon set with permissive licence recorded in README; Bolt.new output reviewed and licensed under MIT by the author. | Low |
| False claims | AI tools invent skills, awards or experience ("expert in…", "won hackathons"). | Content supplied by the author only; every claim checked against reality; search for superlatives and invented numbers before release. | Low |
| Bias in generated text | AI text can be stereotyped, overly formal, gendered or culturally inaccurate, and translations into Kazakh can be wrong. | Author rewrites AI text in own voice; KK/RU reviewed by the author and one native speaker; neutral, factual tone. | Medium |
| Account security | Hosting, GitHub and Bolt.new accounts could be taken over and the site defaced. | Unique passwords, 2FA on GitHub and e-mail; InfinityFree/FTP password never committed or submitted; no API keys in code. | Low |
| Contact-form abuse / data collection | Forms can collect personal data or be used for spam. | Form does not store or send data itself; it opens the visitor's own mail client (mailto). | Low |

## 4. Contact method

Contact is provided through (a) a university/professional e-mail shown as a link, (b) GitHub and/or LinkedIn links, and (c) a form that composes an e-mail in the visitor's own mail client. No phone number, messenger number or address is published. The privacy statement on the Contact page says: *"This site does not use cookies, analytics or trackers. The contact form does not store anything — it only opens your e-mail app. Your language choice is saved only in your browser."* (translated to KK/RU).
