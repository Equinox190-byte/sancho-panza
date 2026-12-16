# Sancho Panza — Clear Spanish for AI (LATAM)

<p align="center"><img src="assets/sancho-panza.png" width="220" alt="Sancho Panza"></p>

> Make Spanish cost-effective for AI. Open rules for clear Latin American Spanish, for **what you send the model** and **what the model answers**.

**English** | [Español](README.es.md)

Spanish uses more tokens than English for the same content. Sancho Panza is a skill and a set of ready-to-paste prompts that cut filler, so your prompts, SOPs and model answers in Spanish cost less and read better.

Inspired by Simplified Technical English (ASD-STE100) and plain language (ISO 24495-1). **Not a translation or an official version of either.** The rules are original.

## The benefit

![Clear Spanish vs English](benchmark/tokens_en.svg)

- **Model answers (output): about −45 %** with the Sancho Panza prompt (range −24 % to −55 % across models and runs), keeping 95–96 % of the essential content.
- **Honest control:** a one-line "Responde breve y directo" saves even more (−58 % to −70 %) but drops examples and details (87 % of essential content in Gemini). Most of the saving comes from asking for brevity. So the repo offers **two output modes**: maximum saving ([prompts/salida_breve.md](prompts/salida_breve.md)) and clear and complete ([prompts/salida.md](prompts/salida.md)).
- Output tokens usually cost several times more than input tokens.

![Brevity vs Sancho Panza by model](benchmark/control_en.svg)
- **Bloated corporate prompts and SOPs (input): −39 %.** They end up 23 % shorter than normal English.
- **Text that is already well written (official docs and translations): −3 % to −6 %.** The saving comes from removing filler, not from the language. Here Spanish still costs more than English.

### English vs Spanish, normal vs simplified (input)

![English vs Spanish token comparison](benchmark/tokens4_en.svg)

Across 6 sources, normal Spanish uses 15 % more tokens than normal English. Clear Spanish cuts that gap to 10 %. English STE at 80 % only saves tokens on bloated text; on official text it adds 1–5 %, because STE splits sentences and explains names.

### How we measured
- Sources: Amazon MASSIVE (voice-assistant commands, CC BY 4.0), the Python tutorial (python-docs-es), Kubernetes docs (CC BY 4.0), the UN Universal Declaration of Human Rights, Microsoft's Generative AI for Beginners, and 3 author texts. Files in [benchmark/oficial](benchmark/oficial/).
- Clear Spanish and English STE versions were written by fresh model sessions that only had the skill. Model answers came from fresh sessions with only the output prompt. A separate session graded coverage of essential points ([benchmark/salida/calidad.md](benchmark/salida/calidad.md)).
- Tokenizer: OpenAI `o200k_base`. **Limits:** Claude and Gemini tokenizers were not measured; the grader is also a Claude model; the output test has 10 questions; the Microsoft Spanish text is machine-translated.

## Limitations
- Tokens counted only with OpenAI's `o200k_base` tokenizer, including for Claude and Gemini answers. Their own tokenizers were not measured.
- Small samples: 10 questions for output tests; single runs vary (the same prompt gave −24 % and −45 % in two ChatGPT runs).
- Quality grading: one blind grader for Claude (also a Claude model); Gemini and ChatGPT checked by the maintainer.
- The −39 % input figure comes from 3 bloated texts written by the author. On real official texts the saving is −3 % to −6 %.
- The long-text rule (v0.3.0) was re-tested once per model on a 5,400-word lesson: Gemini −19 % tokens with 0 long sentences; ChatGPT −4 % with 1 long sentence. Savings depend on the model.
- The rules were not validated one by one against RAE/ASALE works.

## Glossary
- **Token:** the unit of text a model reads and bills; a word can be one token or several.
- **Input / output:** what you send the model / what it answers. Output tokens usually cost more.
- **SOP:** standard operating procedure, a step-by-step guide for a repeated task.
- **STE / ASD-STE100:** Simplified Technical English, an aerospace standard for clear English.
- **80 % mode / strict mode:** 80 % applies the core rules always and the flexible ones when they keep the meaning; strict applies all.
- **Skill:** a folder of instructions an AI assistant (e.g. Claude) loads for a task.
- **o200k_base:** the tokenizer of OpenAI's current models, used here to count tokens.

## Quick start
| You want to… | Use |
|---|---|
| Shorter Spanish answers from any model | Paste [prompts/salida.md](prompts/salida.md) as the system instruction |
| Rewrite a Spanish prompt or SOP | Paste [prompts/entrada.md](prompts/entrada.md), or use the skill |
| Both, in Claude or an agent | Install [skill/sancho-panza](skill/sancho-panza/) |

Step-by-step for Claude, Claude Code, ChatGPT, Gemini, n8n, Codex, Cursor and Copilot: **[GUIA.md](GUIA.md)**.

## Contents
| File | What it is |
|---|---|
| [skill/sancho-panza/](skill/sancho-panza/) | The skill (Agent Skills format): input and output modes, 80 % and strict |
| [prompts/](prompts/) | Paste-ready system prompts for ChatGPT, Gemini, n8n, APIs |
| [AGENTS.md](AGENTS.md) | Instructions for coding agents that read AGENTS.md |
| [POR-QUE.md](POR-QUE.md) | Why Spanish costs more tokens, and 7 measured ways to cut it |
| [REGLAS.md](REGLAS.md) · [VOCABULARIO.md](VOCABULARIO.md) | The 24 rules and the vocabulary list, in Spanish |
| [benchmark/](benchmark/) | All texts, results and the measuring script |
| [tests/](tests/) | 10 acceptance cases and QA results |
| [ejemplos/](ejemplos/) | Before/after by text type |

## How it compares
| | Sancho Panza | ESTE | espanol-tecnico-claro | ASD-STE100 skills |
|---|---|---|---|---|
| Language | Spanish (LATAM neutral) | Spanish | Spanish (es-ES default) | English |
| Main use | Prompts, SOPs, model answers | Technical docs, UI | Technical text | Technical docs |
| Output mode (shorter answers) | **Yes** | — | — | — |
| Token savings measured | **Yes** | No | No | No |
| English + Spanish README | **Yes** | No | No | — |
| Prompt-injection guard | Yes | — | Yes | — |

Based on each repo's public README as of Dec 2026. "—" = not stated.

## Related work
- Spanish language authority: RAE and ASALE, *Libro de estilo de la lengua española* (2018), *Diccionario panhispánico de dudas*, and the RAE-led Pan-Hispanic Clear and Accessible Language Network's guide. See [REGLAS.md](REGLAS.md#obras-de-consulta).
- Petrov et al., *Language Model Tokenizers Introduce Unfairness Between Languages*, NeurIPS 2023 — https://arxiv.org/abs/2305.15425
- Yennie Jun, *All languages are NOT created (tokenized) equal* — https://github.com/yenniejun/tokenizers-languages
- [esadrian/este-skill](https://github.com/esadrian/este-skill), [guigra/espanol-tecnico-claro](https://github.com/guigra/espanol-tecnico-claro), [nuelcyoung/asd-ste100](https://github.com/nuelcyoung/asd-ste100)

## Contributing
See [CONTRIBUTING.md](CONTRIBUTING.md). Add your own texts to the benchmark; more data makes the numbers stronger.

## License
Content CC BY 4.0. Code MIT. Benchmark texts keep their original licenses (see [benchmark/oficial/README.md](benchmark/oficial/README.md)).
