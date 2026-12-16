# AGENTS.md — Sancho Panza

Instructions for coding agents that read AGENTS.md (for example Codex, Cursor, Copilot and others that support it).

- When you write or edit Spanish text in this project (prompts, docs, UI copy, comments), follow `skill/sancho-panza/SKILL.md`.
- Load `skill/sancho-panza/references/vocabulario.md` only in strict mode or when you doubt a word choice.
- Setup: `npm install`. Measure tokens: `npm run bench` (done when the table prints with no missing cells). Explain the ES/EN gap: `npm run why`.
- Before you commit, run `npm run check`. Done when it prints `OK   vocabulary tables in sync` and exits 0.
- Keep README.md (English) and README.es.md (Spanish) in sync when you change results.
