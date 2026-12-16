# Sancho Panza — Español claro para IA (LATAM)

<p align="center"><img src="assets/sancho-panza.png" width="220" alt="Sancho Panza"></p>

> Haz que el español sea rentable para la IA. Reglas abiertas de español latinoamericano claro para **lo que le envías al modelo** y **lo que el modelo responde**.

[English](README.md) | **Español**

El español gasta más tokens que el inglés para decir lo mismo. Sancho Panza es un skill y un juego de prompts listos para pegar que quitan el relleno: tus prompts, SOPs y respuestas en español cuestan menos y se leen mejor.

Inspirado en Simplified Technical English (ASD-STE100) y en el lenguaje claro (ISO 24495-1). **No es una traducción ni una versión oficial de ninguno.** Las reglas son propias.

## El beneficio

![Español claro frente al inglés](benchmark/tokens_es.svg)

- **Respuestas del modelo (salida): cerca de −45 %** con el prompt de Sancho Panza (rango −24 % a −55 % entre modelos y corridas), conservando 95–96 % del contenido esencial.
- **Control honesto:** una sola línea, "Responde breve y directo", ahorra todavía más (−58 % a −70 %), pero pierde ejemplos y detalles (87 % del contenido esencial en Gemini). La mayor parte del ahorro viene de pedir brevedad. Por eso el repo ofrece **dos modos de salida**: ahorro máximo ([prompts/salida_breve.md](prompts/salida_breve.md)) y claro y completo ([prompts/salida.md](prompts/salida.md)).
- Los tokens de salida suelen costar varias veces más que los de entrada.

![Brevedad simple vs Sancho Panza por modelo](benchmark/control_es.svg)
- **Prompts y SOPs corporativos inflados (entrada): −39 %.** Quedan 23 % más cortos que el inglés normal.
- **Texto que ya está bien escrito (documentación y traducciones oficiales): −3 % a −6 %.** El ahorro viene de quitar relleno, no del idioma. Aquí el español sigue costando más que el inglés.

### Inglés vs español, normal vs simplificado (entrada)

![Comparación de tokens inglés vs español](benchmark/tokens4_es.svg)

En 6 fuentes, el español normal usa 15 % más tokens que el inglés normal. El español claro baja esa diferencia a 10 %. El inglés STE al 80 % solo ahorra en texto inflado; en texto oficial suma 1–5 %, porque STE divide oraciones y explica nombres.

### Cómo medimos
- Fuentes: Amazon MASSIVE (comandos a asistentes de voz, CC BY 4.0), el tutorial de Python (python-docs-es), la documentación de Kubernetes (CC BY 4.0), la Declaración Universal de Derechos Humanos, el curso Generative AI for Beginners de Microsoft y 3 textos del autor. Archivos en [benchmark/oficial](benchmark/oficial/).
- Las versiones en español claro e inglés STE las escribieron sesiones nuevas del modelo que solo tenían el skill. Las respuestas salieron de sesiones nuevas con solo el prompt de salida. Otra sesión calificó la cobertura de puntos esenciales ([benchmark/salida/calidad.md](benchmark/salida/calidad.md)).
- Tokenizador: `o200k_base` de OpenAI. **Límites:** no se midieron los tokenizadores de Claude ni Gemini; el calificador también es un modelo Claude; la prueba de salida tiene 10 preguntas; el español del curso de Microsoft es traducción automática.

## Límites
- Los tokens se contaron solo con el tokenizador `o200k_base` de OpenAI, también para las respuestas de Claude y Gemini. Sus tokenizadores propios no se midieron.
- Muestras pequeñas: 10 preguntas en las pruebas de salida; cada corrida varía (el mismo prompt dio −24 % y −45 % en dos corridas de ChatGPT).
- Calidad: un calificador a ciegas para Claude (también un modelo Claude); Gemini y ChatGPT los revisó el autor.
- El −39 % de entrada sale de 3 textos inflados escritos por el autor. En textos oficiales reales el ahorro es −3 % a −6 %.
- La regla de textos largos (v0.3.0) se probó una vez por modelo en una lección de 5.400 palabras: Gemini −19 % de tokens y 0 oraciones largas; ChatGPT −4 % y 1 oración larga. El ahorro depende del modelo.
- Las reglas no se validaron una por una contra las obras de la RAE y la ASALE.

## Glosario
- **Token:** la unidad de texto que un modelo lee y cobra; una palabra puede ser uno o varios tokens.
- **Entrada / salida:** lo que le envías al modelo / lo que responde. Los tokens de salida suelen costar más.
- **SOP:** procedimiento operativo estándar, una guía paso a paso para una tarea repetida.
- **STE / ASD-STE100:** Simplified Technical English, un estándar aeroespacial de inglés claro.
- **Modo 80 % / estricto:** el 80 % aplica siempre las reglas núcleo y las flexibles cuando conservan el sentido; el estricto aplica todas.
- **Skill:** una carpeta de instrucciones que un asistente de IA (por ejemplo, Claude) carga para una tarea.
- **o200k_base:** el tokenizador de los modelos actuales de OpenAI, usado aquí para contar tokens.

## Inicio rápido
| Quieres… | Usa |
|---|---|
| Respuestas más cortas en español en cualquier modelo | Pega [prompts/salida.md](prompts/salida.md) como instrucción de sistema |
| Reescribir un prompt o SOP en español | Pega [prompts/entrada.md](prompts/entrada.md), o usa el skill |
| Las dos cosas en Claude o un agente | Instala [skill/sancho-panza](skill/sancho-panza/) |

Paso a paso para Claude, Claude Code, ChatGPT, Gemini, n8n, Codex, Cursor y Copilot: **[GUIA.md](GUIA.md)**.

## Contenido
| Archivo | Qué es |
|---|---|
| [skill/sancho-panza/](skill/sancho-panza/) | El skill (formato Agent Skills): modos entrada y salida, 80 % y estricto |
| [prompts/](prompts/) | Prompts de sistema listos para ChatGPT, Gemini, n8n y APIs |
| [AGENTS.md](AGENTS.md) | Instrucciones para agentes de código que leen AGENTS.md |
| [POR-QUE.md](POR-QUE.md) | Por qué el español gasta más tokens y 7 formas medidas de reducirlo |
| [REGLAS.md](REGLAS.md) · [VOCABULARIO.md](VOCABULARIO.md) | Las 24 reglas y el vocabulario |
| [benchmark/](benchmark/) | Todos los textos, resultados y el script de medición |
| [tests/](tests/) | 10 casos de prueba y resultados de QA |
| [ejemplos/](ejemplos/) | Antes/después por tipo de texto |

## Comparación
| | Sancho Panza | ESTE | espanol-tecnico-claro | Skills ASD-STE100 |
|---|---|---|---|---|
| Idioma | Español (LATAM neutro) | Español | Español (es-ES por defecto) | Inglés |
| Uso principal | Prompts, SOPs, respuestas del modelo | Docs técnicos, UI | Texto técnico | Docs técnicos |
| Modo salida (respuestas más cortas) | **Sí** | — | — | — |
| Ahorro de tokens medido | **Sí** | No | No | No |
| README en inglés y español | **Sí** | No | No | — |
| Protección contra inyección de prompts | Sí | — | Sí | — |

Según el README público de cada repo, dic. 2026. "—" = no lo dice.

## Proyectos relacionados
- Norma del español: RAE y ASALE, *Libro de estilo de la lengua española* (2018), *Diccionario panhispánico de dudas* y *Guía panhispánica de lenguaje claro y accesible* de la Red Panhispánica de Lenguaje Claro y Accesible. Ver [REGLAS.md](REGLAS.md#obras-de-consulta).
- Petrov et al., *Language Model Tokenizers Introduce Unfairness Between Languages*, NeurIPS 2023 — https://arxiv.org/abs/2305.15425
- Yennie Jun, *All languages are NOT created (tokenized) equal* — https://github.com/yenniejun/tokenizers-languages
- [esadrian/este-skill](https://github.com/esadrian/este-skill), [guigra/espanol-tecnico-claro](https://github.com/guigra/espanol-tecnico-claro), [nuelcyoung/asd-ste100](https://github.com/nuelcyoung/asd-ste100)

## Contribuir
Ver [CONTRIBUTING.md](CONTRIBUTING.md). Agrega tus textos al benchmark: más datos hacen más sólidas las cifras.

## Licencia
Contenido CC BY 4.0. Código MIT. Los textos del benchmark mantienen su licencia original (ver [benchmark/oficial/README.md](benchmark/oficial/README.md)).
