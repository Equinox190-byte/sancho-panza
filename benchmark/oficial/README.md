# Official parallel texts / Textos oficiales paralelos

| Source | EN | ES (official) | ES clear (skill) | License |
|---|---|---|---|---|
| UN Universal Declaration of Human Rights, Preamble + Art. 1–25 (via NLTK `udhr` corpus) | `udhr_en.md` | `udhr_es.md` | `udhr_claro.md` | UN text, free to reproduce |
| Kubernetes docs, "Labels and Selectors" (sections present in both languages; code blocks removed) | `k8s_labels_en.md` | `k8s_labels_es.md` | `k8s_labels_claro.md` | CC BY 4.0, © The Kubernetes Authors |
| Python tutorial (python/python-docs-es, branch 3.12), 42 paragraphs sampled every 13th of 535 prose paragraphs | `py_sample_en.md` | `py_sample_es.md` | `py_sample_claro.md` | © 2001-2020 Python Software Foundation, distributed under the PSF License (same as Python); volunteer translations are contributed under CC0 (python-docs-es README) |
| Microsoft Generative AI for Beginners, lesson 04 (code removed) | `gen04_en.md` | `gen04_es.md` | `gen04_claro.md` | MIT; Spanish is machine-translated (Co-op Translator) |
| Amazon MASSIVE dev split via yenniejun/tokenizers-languages, 102 commands (every 20th of 2,033; es-ES) | `massive_en.md` | `massive_es.md` | `massive_claro.md` | CC BY 4.0 |

English STE 80 % versions: `*_en_ste.md` (written with the ste-explain skill). Four-way token counts: `resultados_4vias.json`. Full MASSIVE set (2,033 pairs): Spanish uses 21 % more tokens than English.

The "clear" versions were written by a fresh model session that only had `SKILL.md`. Token counts are in `resultados.json` (o200k_base, cl100k_base).
Note: the Kubernetes Spanish page is a community translation and may differ slightly from the current English page.
