# Changelog

## 0.4.1 — 2026-12-16
- Checker matches whole words (and enclitic forms); earlier banned-word counts corrected.
- Vocabulary: added "por parte del".
- Long-text rule re-tested in ChatGPT.

## 0.4.0 — 2026-12-16
- Control test vs a one-line brevity prompt (Gemini, ChatGPT). Brevity alone saves more; Sancho Panza keeps more content.
- New `prompts/salida_breve.md` (maximum saving mode). README leads with the honest comparison.
- References to RAE/ASALE works.

## 0.3.0 — 2026-12-16
- Long-text rule: work section by section and check sentence length and banned words before delivering.
- Cross-model output results: Gemini −55 %, Claude −35 %, ChatGPT −24 %.

## 0.2.1 — 2026-12-16
- package.json with pinned tokenizer and scripts: bench, why, check.
- tests/check.mjs: vocabulary sync, long sentences and banned phrases, no AI needed.
- Result JSON files now say which tokenizer, columns and date they use.
- Grading rubric documented in tests/RESULTADOS.md.

## 0.2.0 — 2026-12-16
- Name: Sancho Panza. Skill renamed to `sancho-panza`.
- Output mode: shorter model answers (−35 % tokens in tests).
- Paste-ready prompts, AGENTS.md, bilingual usage guide (GUIA.md).
- Benchmark: 6 sources, 4 variants (EN, EN STE 80 %, ES, ES clear), benefit chart.

## 0.1.0 — 2026-12
- Primera versión: 24 reglas, vocabulario, skill con modos estricto/80 %, casos de prueba, ejemplos, benchmark de tokens ES/EN.
- First release: 24 rules, vocabulary, skill with strict/80 % modes, acceptance cases, examples, ES/EN token benchmark.
