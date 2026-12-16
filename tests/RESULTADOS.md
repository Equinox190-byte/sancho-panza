# QA results / Resultados de QA

Method: a fresh model session with **only `SKILL.md`** (no other context) rewrote the 10 cases and the 3 benchmark texts. Criteria checked by the maintainer.
Método: una sesión nueva del modelo, **solo con `SKILL.md`**, reescribió los 10 casos y los 3 textos del benchmark.

| Round | Pass | Partial | Fail / skipped |
|---|---|---|---|
| 1 | 7/10 | 2 (#4 changed "podría"→"puede"; #10 made a fact into a step) | 1 (#9 skipped) |
| 2 (after fixing SKILL.md) | **10/10** | 0 | 0 |

Tokens (o200k) — benchmark rewritten by the skill, not by the author:
| Text | Original | Skill | Change |
|---|---|---|---|
| 01 | 89 | 47 | -47% |
| 02 | 99 | 77 | -22% |
| 03 | 89 | 46 | -48% |
| **Total** | **277** | **170** | **-39%** |

Note: text 02 keeps "usted" because the original uses it (rule: keep the same form of address), so it saves less.
Model: Claude (Anthropic). Not yet tested on Gemini or ChatGPT.

## Output mode / Modo salida (2026-12-16)
Same 10 business questions answered by fresh sessions: normal Spanish, clear Spanish (one-line prompt), clear Spanish (full output prompt `prompts/salida.md`), normal English.

| Version | Tokens (o200k) | vs normal Spanish |
|---|---|---|
| Normal English | 4,031 | +3 % |
| Normal Spanish | 3,904 | — |
| Clear Spanish, one-line prompt | 3,866 | −1 % |
| **Clear Spanish, full output prompt** | **2,539** | **−35 %** |
| Clear Spanish, same prompt written in English | 2,367 | −39 % |

Blind grading (separate session): essential points covered — normal 125/138 (91 %), clear 131/138 (95 %); usefulness 4.6 vs 4.9 out of 5. Lesson: a one-line instruction is not enough; the full prompt (no intro, no repetition, no closing) does the work.

English-written system prompt (answers still in Spanish): coverage 116.5/138 (84 %), usefulness 4.3/5. Cheaper but less complete; default stays `prompts/salida.md`.

## Grading rubric / Rúbrica de calificación
- Grader: a separate fresh model session (Claude) that saw only the questions and the answer files, not how they were made.
- Per question it listed the essential points an owner needs to act (facts, steps, warnings), ignoring style, illustrative examples and repetition; then marked which points each answer covers, scored usefulness 1–5, and listed factual errors.
- Full per-question tables: `benchmark/salida/calidad.md`. Output prompt used: `prompts/salida.md`.
- Limit: one grader, same model family as the writer. Cross-model runs (ChatGPT, Gemini) are pending.

## Mechanical checks / Chequeos mecánicos (`npm run check`)
Run 2026-12-16. Vocabulary tables in sync: OK. Sentences over 25 words and banned phrases in clear-Spanish files:

| File | Sentences | Over 25 words | Banned phrases |
|---|---|---|---|
| benchmark/textos (3 files) | 19 | 0 | none |
| massive_claro | 109 | 0 | none |
| resp_es_claro2 (output) | 280 | 0 | none |
| k8s_labels_claro | 113 | 3 | none |
| py_sample_claro | 166 | 2 | none |
| udhr_claro | 111 | 9 | none |
| gen04_claro | 411 | 28 | "visualizar" (as "visualizarlos") |

Long official texts keep some long sentences: the skill loses discipline on long inputs (fixed in v0.3.0, see below).

*Correction (2026-12-16):* the first version of the checker matched substrings, so "reutilizar" counted as "utilizar" and "es fundamentales" as "es fundamental". The checker now matches whole words (plus enclitic pronouns such as "visualizarlos"); the table above shows the corrected counts.

## Cross-model: Gemini (2026-12-16)
Same 10 questions in a fresh generic Gemini chat (no Gem, no skill installed). Round A: normal answers. Round B: with the `prompts/salida.md` instruction pasted in the prompt. Raw file: `benchmark/salida/gemini_A_normal_B_claro.txt`.

| Version | Tokens (o200k) | Change |
|---|---|---|
| Gemini, normal | 3,361 | — |
| **Gemini, Sancho Panza output prompt** | **1,520** | **−55 %** |

Quality (checked by the maintainer, not a blind grader): all core facts and steps kept. Lost useful but non-critical details in 5 answers (mobile steps in Q4, early-payment discount in Q5, "takes under 5 minutes" in Q6, promoting slow items in Q7, sharing and updating the SOP in Q2). One word error in Q5 ("appena" instead of "apenas"). Model version not recorded by the Gemini app.

## Cross-model: ChatGPT (2026-12-16)
Same protocol as Gemini. Raw file: `benchmark/salida/chatgpt_A_normal_B_claro.txt` (a pasted chart widget in Q1 was removed before counting; it appeared in both rounds).

| Version | Tokens (o200k) | Change |
|---|---|---|
| ChatGPT, normal | 3,449 | — |
| **ChatGPT, Sancho Panza output prompt** | **2,636** | **−24 %** |

Quality (checked by the maintainer): no essential point lost; some answers even added steps (mobile steps in Q4, a 5-step test in Q8). Lost: the subject-line example in Q4, the tools row in the Q8 table. ChatGPT kept tables and examples, so it saved less. Both rounds used Costa Rican colones, which suggests the app's memory was on; it affects both rounds equally.

## Summary by model
| Model | Normal | Sancho Panza | Saving |
|---|---|---|---|
| Gemini | 3,361 | 1,520 | −55 % |
| Claude | 3,904 | 2,539 | −35 % |
| ChatGPT | 3,449 | 2,636 | −24 % |
Chart: `benchmark/modelos_en.svg` / `benchmark/modelos_es.svg`.

## Control test: plain brevity vs Sancho Panza (2026-12-16)
Recommended by the project's review: compare the output prompt against a one-line "Responde breve y directo, en español." Same 10 questions, one fresh chat per model, rounds in order A (normal), C (brief), B (Sancho Panza). Raw files: `benchmark/salida/gemini_control_A_C_B.txt`, `benchmark/salida/chatgpt_control_A_C_B.txt`.

| Model | Normal | C: brief | B: Sancho Panza |
|---|---|---|---|
| Gemini | 2,383 | 721 (−70 %) | 1,316 (−45 %) |
| ChatGPT | 2,977 | 1,249 (−58 %) | 1,636 (−45 %) |

Essential content kept, Gemini (maintainer's check, 52-point list): normal 51 (98 %), brief 45 (87 %), Sancho Panza 50 (96 %). Brief lost the worked example in Q1, the sample prompt in Q9, the 3-2-1 rule in Q10, the sample collection message in Q5 and SOP details. ChatGPT's brief round kept most essentials; Sancho Panza kept a little more (cost breakdown, escalation table, SMS warning).

**Conclusion:** most of the saving comes from asking for brevity, not from the 24 rules. A one-line brevity instruction saves more tokens. Sancho Panza keeps nearly all useful content at about half the cost. Hence two output modes: `prompts/salida_breve.md` (maximum saving) and `prompts/salida.md` (clear, complete).

**Run-to-run variance:** the same Sancho Panza prompt gave Gemini −55 % in run 1 and −45 % in run 2, and ChatGPT −24 % in run 1 and −45 % in run 2. Treat single-run numbers as approximate.

## Long-text rule re-test (v0.3.0, 2026-12-16)
Microsoft GenAI lesson 04 in Spanish (5,393 words), rewritten in a fresh Gemini chat with `SKILL.md` v0.3.0 attached and the vocabulary pasted in the prompt. File: `benchmark/oficial/gen04_claro_gemini_v030.md`.

| Version | Tokens (o200k) | Headings kept | Sentences > 25 words (outside tables) | Banned phrases |
|---|---|---|---|---|
| Spanish original | 7,609 | 33 | 47 | visualizar, de manera |
| Claude, skill v0.2 | 7,385 (−3 %) | 33 | 13 | visualizar |
| **Gemini, skill v0.3** | **6,126 (−19 %)** | **33** | **0** | **none** |
| ChatGPT, skill v0.3 | 7,331 (−4 %) | 33 | 1 | "por parte del" |

The 13 long sentences left inside tables are quoted example content (e.g. the Jupiter paragraph), kept on purpose. ChatGPT (file `benchmark/oficial/gen04_claro_chatgpt_v030.md`) followed the sentence-length rule but kept almost all wording, so it saved little; part of its token count is Markdown table padding (−5 % with padding removed). It also turned an empty video link into a labelled link with a `utm_source=chatgpt.com` tracking parameter, which the original did not have.

Caveat: the model changed between runs (Claude → Gemini/ChatGPT), so part of the difference comes from the model, not the rule. The rule reliably removes long sentences; how much it saves depends on the model.
