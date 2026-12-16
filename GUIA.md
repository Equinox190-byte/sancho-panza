# Guía de uso / Usage guide

**Español** · [English](#english)

## Elige cómo usarlo
| Quieres… | Usa |
|---|---|
| Reescribir un prompt, SOP o instrucción | Modo **entrada** |
| Que el modelo responda más corto en español | Modo **salida**: `prompts/salida.md` (claro y completo) o `prompts/salida_breve.md` (ahorro máximo) |
| Las dos cosas en un agente o flujo | Skill completo o los dos prompts |

## Por plataforma
| Plataforma | Cómo instalar | Cómo usar |
|---|---|---|
| **Claude** (claude.ai, apps) | Comprime la carpeta `skill/sancho-panza/` en ZIP y súbela como skill personalizado. | "Reescribe esto en español claro: …" o pregunta normal; el skill se activa solo. |
| **Claude Code** | Copia `skill/sancho-panza/` a `~/.claude/skills/` (personal) o `.claude/skills/` (proyecto). | Igual que arriba. |
| **Agentes con skills.sh** | `npx skills add <usuario>/sancho-panza` | Igual que arriba. |
| **ChatGPT** | Pega `prompts/salida.md` o `prompts/entrada.md` en las instrucciones de un GPT personalizado o de un Proyecto. | Conversa normal. |
| **Gemini** | Pega el mismo prompt en las instrucciones de un Gem. | Conversa normal. |
| **n8n / API** | Pega el prompt en el mensaje de sistema del nodo de IA. | Cada ejecución usa menos tokens. |
| **Codex, Cursor, Copilot** | El repo incluye `AGENTS.md`. Cópialo a tu proyecto si quieres que el agente escriba español claro. | Automático en las herramientas que leen AGENTS.md. |

Los nombres de menús cambian con frecuencia; si no encuentras la opción, busca "instrucciones personalizadas", "skills" o "Gems" en la ayuda de cada plataforma.

## Ahorro máximo
- Prompt de sistema en inglés (`prompts/salida_en.md`): 20 % menos en el prompt y 7 % menos en respuestas, pero cubre menos contenido (84 % vs 95 %). Úsalo solo si priorizas costo.
- En JSON, claves cortas en inglés y valores en español.
- No quites las tildes: sube los tokens.
- Detalles y cifras: [POR-QUE.md](POR-QUE.md).

## Comprueba que funciona
1. Pega un párrafo de `benchmark/textos/01_original.md`.
2. Pide: "Reescribe esto en español claro".
3. Listo si: empieza con "Antes de…", tiene pasos numerados y no dice "proceder a".

---

## English

## Pick a use
| You want to… | Use |
|---|---|
| Rewrite a Spanish prompt, SOP or instruction | **Input** mode |
| Get shorter Spanish answers from the model | **Output** mode: `prompts/salida.md` (clear, complete) or `prompts/salida_breve.md` (maximum saving) |
| Both, in an agent or workflow | The full skill or both prompts |

## By platform
| Platform | Install | Use |
|---|---|---|
| **Claude** (claude.ai, apps) | Zip the `skill/sancho-panza/` folder and upload it as a custom skill. | "Reescribe esto en español claro: …" or just ask; the skill triggers on its own. |
| **Claude Code** | Copy `skill/sancho-panza/` to `~/.claude/skills/` (personal) or `.claude/skills/` (project). | Same as above. |
| **Agents with skills.sh** | `npx skills add <user>/sancho-panza` | Same as above. |
| **ChatGPT** | Paste `prompts/salida.md` or `prompts/entrada.md` into a custom GPT's or Project's instructions. | Chat as usual. |
| **Gemini** | Paste the same prompt into a Gem's instructions. | Chat as usual. |
| **n8n / API** | Paste the prompt into the AI node's system message. | Every run uses fewer tokens. |
| **Codex, Cursor, Copilot** | The repo ships `AGENTS.md`. Copy it to your project so the agent writes clear Spanish. | Automatic in tools that read AGENTS.md. |

Menu names change often; if you cannot find the option, search each platform's help for "custom instructions", "skills" or "Gems".

## Maximum savings
- System prompt in English (`prompts/salida_en.md`): 20 % fewer prompt tokens and 7 % fewer answer tokens, but less complete answers (84 % vs 95 %). Use it only when cost comes first.
- In JSON, short English keys with Spanish values.
- Keep accents: removing them raises tokens.
- Details and numbers: [POR-QUE.md](POR-QUE.md#english).

## Check that it works
1. Paste a paragraph from `benchmark/textos/01_original.md`.
2. Ask: "Reescribe esto en español claro".
3. Done if it starts with "Antes de…", has numbered steps and never says "proceder a".
