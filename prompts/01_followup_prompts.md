# Follow-up prompts (exchanges 2–6)

The task needs ≥ 6 meaningful exchanges covering planning, implementation, testing, debugging, refactoring and review.
Exchange 0 (planning) = this planning/requirements session with Claude (Anthropic, Claude Opus 5.5), 29 Nov 2026.
Exchange 1 (implementation) = `00_bolt_initial_prompt.md`.
For each exchange save: tool + model (if visible), date, exact prompt, complete response (copy/screenshot), what you used, problems found, what you changed, how you verified.

---
## Exchange 2 — Implementation / translation completeness (Bolt.new)
```
Context: static site from the first prompt (files: *.html, js/i18n.js, js/main.js, js/lang/{en,ru,kk}.js). Requirement FR-09/FR-11/NFR-09.
Task: compare the keys of en.js, ru.js and kk.js. List every key that is missing or still in English in ru.js or kk.js, then add the missing translations. Do not change any English text and do not add new facts. Also make sure page titles and meta descriptions exist for all 7 pages in all 3 languages. Show me the list of changed keys.
```

## Exchange 3 — Testing (Bolt.new or Claude)
```
Context: acceptance criteria AC-01…AC-15 (pasted below) and files contact.html, js/main.js, js/i18n.js.
Task: write a manual test checklist that checks each acceptance criterion, plus a small in-browser test script (tests/selftest.js, plain JS, run from the console) that checks: every [data-i18n] key exists in en/ru/kk; html lang changes on switch; the contact form rejects empty fields and "abc@". Print PASS/FAIL per check. Do not modify site files.
[paste AC-01…AC-15]
```

## Exchange 4 — Debugging (use a real bug you find; example)
```
Bug: on mobile (360px), after switching language the ☰ menu stays open and covers the page / OR: Kazakh text overflows the nav on 768px / OR: <the real bug you saw>.
Steps to reproduce: 1) … 2) … 3) …  Expected: …  Actual: …
Relevant code: <paste the related function from main.js / CSS block>.
Find the root cause and give the smallest fix. Explain why it works. Do not rewrite unrelated code.
```

## Exchange 5 — Refactoring
```
Context: AGENTS.md conventions (pasted). Files: css/style.css, js/main.js.
Task: refactor for maintainability without changing behaviour or appearance: remove unused CSS rules and duplicated declarations, move hard-coded colours into :root variables, split main.js into small named functions (initMenu, initForm, setYear). Keep vanilla JS, no new files or dependencies. List each change and confirm which acceptance criteria to re-test.
```

## Exchange 6 — Agentic code review (Claude or Bolt)
```
You are a code reviewer. Review this repository against:
1) requirements FR-01…FR-12 and NFR-01…NFR-10 (pasted),
2) security (XSS via innerHTML, external links, .htaccess, secrets),
3) accessibility (WCAG 2.1 AA: alt, contrast, keyboard, focus, aria),
4) maintainability (duplication, unused code, conventions in AGENTS.md).
Repository map: <paste AGENTS.md map>. Files: <paste or attach all .html, .js, .css, .htaccess>.
Output a numbered list of findings: ID, file:line, severity (High/Med/Low), requirement violated, evidence, suggested fix. Do not fix anything yet.
```
Then record ≥ 3 accepted, 1 corrected (suggestion was partly wrong — you changed it) and 1 rejected (with reason and evidence) findings in `03_AI_Evidence`.
