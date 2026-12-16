# ¿Por qué el español gasta más tokens? / Why does Spanish cost more tokens?

**Español** · [English](#english)

## Dos causas, medidas
Datos: tutorial de Python completo (535 párrafos con traducción humana) y Amazon MASSIVE (2.033 comandos). Script: `benchmark/por-que.mjs`.

| | Python | MASSIVE |
|---|---|---|
| **1. El español es más largo:** caracteres ES / EN | 1,09 | 1,13 |
| **2. El tokenizador favorece el inglés:** caracteres por token EN · ES (`o200k`) | 4,66 · 4,47 | 4,31 · 4,10 |
| Igual, con el tokenizador anterior (`cl100k`) | 4,67 · 3,95 | 4,27 · 3,61 |
| **Resultado:** tokens ES / EN con `o200k` | **1,14** | **1,18** |
| Resultado con `cl100k` | 1,29 | 1,33 |

- **Causa 1:** el español usa más palabras para decir lo mismo (artículos, concordancia, "de la", "que se"). Este repo ataca esta causa.
- **Causa 2:** los tokenizadores se entrenaron sobre todo con inglés, así que parten las palabras en español en más piezas. El tokenizador nuevo de OpenAI redujo la brecha a la mitad: el modelo que eliges importa tanto como tu forma de escribir.
- **¿La IA "traduce por dentro"?** No literalmente. Un estudio con Llama-2 mostró que en las capas intermedias el modelo trabaja en un espacio de conceptos más cercano al inglés (Wendler et al., ACL 2024). Eso no cuesta tokens extra ni más tiempo por token. El costo extra viene solo de que hay más tokens.

## Cómo hacer el español más eficiente, en orden de impacto
| # | Acción | Ahorro medido | Dónde |
|---|---|---|---|
| 1 | Controla la salida con el prompt de salida | **−35 %** en respuestas | `prompts/salida.md` |
| 2 | Escribe prompts y SOPs en español claro | −39 % en texto inflado, −3 a −6 % en texto ya claro | skill, `prompts/entrada.md` |
| 3 | Escribe el prompt de sistema fijo en inglés y pide respuestas en español | −20 % en el prompt de sistema y −7 % en las respuestas, **pero baja la calidad** (cubre 84 % de lo esencial vs 95 %). Úsalo solo si el costo pesa más que la completitud. | `prompts/salida_en.md` |
| 4 | En JSON, usa claves cortas en inglés y valores en español | **−24 %** en 50 registros de ejemplo | tu código o flujo |
| 5 | Elige modelos con tokenizador multilingüe y mídelos | brecha ES/EN de 29 % → 14 % al cambiar de tokenizador | contador oficial de cada proveedor |
| 6 | Usa caché de prompts para prompts de sistema largos que se repiten | descuento del proveedor, sin importar el idioma | Anthropic, OpenAI |
| 7 | **No quites las tildes** | quitarlas **subió** los tokens: +1,7 % (Python), +0,8 % (MASSIVE) | — |

Límites: medido con tokenizadores de OpenAI. Claude y Gemini pueden dar cifras distintas.

---

## English

## Two causes, measured
Data: the full Python tutorial (535 human-translated paragraphs) and Amazon MASSIVE (2,033 commands). Script: `benchmark/por-que.mjs`.

| | Python | MASSIVE |
|---|---|---|
| **1. Spanish is longer:** characters ES / EN | 1.09 | 1.13 |
| **2. Tokenizers favor English:** characters per token EN · ES (`o200k`) | 4.66 · 4.47 | 4.31 · 4.10 |
| Same, older tokenizer (`cl100k`) | 4.67 · 3.95 | 4.27 · 3.61 |
| **Result:** tokens ES / EN with `o200k` | **1.14** | **1.18** |
| Result with `cl100k` | 1.29 | 1.33 |

- **Cause 1:** Spanish needs more words for the same meaning (articles, agreement, "de la", "que se"). This repo attacks this cause.
- **Cause 2:** tokenizers were trained mostly on English, so they split Spanish words into more pieces. OpenAI's newer tokenizer cut the gap in half: the model you pick matters as much as how you write.
- **Does the AI "translate inside"?** Not literally. A Llama-2 study found that middle layers work in a concept space closer to English (Wendler et al., ACL 2024). That costs no extra tokens or time per token. The extra cost comes only from having more tokens.

## How to make Spanish more efficient, by impact
| # | Action | Measured saving | Where |
|---|---|---|---|
| 1 | Control the output with the output prompt | **−35 %** on answers | `prompts/salida.md` |
| 2 | Write prompts and SOPs in clear Spanish | −39 % on bloated text, −3 to −6 % on clear text | skill, `prompts/entrada.md` |
| 3 | Write the fixed system prompt in English, ask for Spanish answers | −20 % on the system prompt and −7 % on answers, **but quality drops** (84 % of essentials covered vs 95 %). Use it only when cost matters more than completeness. | `prompts/salida_en.md` |
| 4 | In JSON, use short English keys and Spanish values | **−24 %** on 50 sample records | your code or workflow |
| 5 | Pick models with multilingual tokenizers, and measure them | ES/EN gap 29 % → 14 % by changing tokenizer | each provider's official counter |
| 6 | Use prompt caching for long, repeated system prompts | provider discount, any language | Anthropic, OpenAI |
| 7 | **Keep accents (tildes)** | removing them **raised** tokens: +1.7 % (Python), +0.8 % (MASSIVE) | — |

Limits: measured with OpenAI tokenizers. Claude and Gemini may differ.

## Sources
- Petrov et al., *Language Model Tokenizers Introduce Unfairness Between Languages*, NeurIPS 2023 — https://arxiv.org/abs/2305.15425
- Wendler et al., *Do Llamas Work in English? On the Latent Language of Multilingual Transformers*, ACL 2024 — https://aclanthology.org/2024.acl-long.820
