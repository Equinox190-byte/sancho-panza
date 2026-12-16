# Reglas de Español Claro para IA

> **EN:** Rules for writing clear Spanish for prompts and SOPs. The rules are in Spanish because they apply to Spanish text. See the [English README](README.md).

Reglas propias para escribir prompts, SOPs e instrucciones en español latinoamericano neutro.
Meta: texto que una persona y un modelo de IA entienden a la primera, con menos tokens.

**Modo 80 %:** las reglas marcadas **[N] Núcleo** siempre aplican. Las marcadas **[F] Flexible** aplican salvo que rompan el sentido.

## A. Frases
1. **[N] Una idea por oración.** Si hay "y además", "asimismo" o "por otra parte", divide.
2. **[N] Máximo 20 palabras por oración** en instrucciones; 25 en texto descriptivo. *(Cifra práctica de este repo, no de una norma.)*
3. **[N] Voz activa con sujeto claro.** "Soporte corrige el error", no "el error será corregido".
4. **[F] Párrafos de máximo 3 oraciones.**

## B. Instrucciones
5. **[N] Imperativo directo y un solo trato en todo el texto (tú, usted o vos).** Por defecto, tú: "Sube el archivo". Si el público espera usted (textos formales, algunos países), usa "Suba el archivo". Nunca "usted deberá proceder a subir".
6. **[N] Un paso, una acción.** Numera los pasos cuando el orden importa.
7. **[N] Condición primero:** "Si X, haz Y".
8. **[F] Advertencia antes del paso**, no después.

## C. Palabras
9. **[N] Verbo directo, no perífrasis.** "Revisa", no "procede a realizar la revisión de". Ver [VOCABULARIO.md](VOCABULARIO.md).
10. **[N] Sin muletillas de relleno:** "es importante que", "cabe señalar", "a efectos de", "con la finalidad de".
11. **[N] Un término, un significado.** Si dices "cliente", no cambies a "usuario" o "consumidor" en el mismo texto.
12. **[F] Palabra común sobre palabra culta:** "usar", no "utilizar"; "pedir", no "solicitar".
13. **[F] Números en cifras:** "día 5", no "día cinco".
14. **[F] Evita regionalismos** (carro/coche/auto → usa el del público o "vehículo" si es mixto).

## D. Formato
15. **[N] Listas para pasos o criterios;** prosa para contexto.
16. **[F] Encabezados cortos** que digan qué hay debajo.
17. **[F] Sin negrita decorativa.** Negrita solo para lo que el lector no puede pasar por alto.

## E. Para modelos de IA
18. **[N] Rol en una línea:** "Eres el asistente de X. Haces Y."
19. **[N] Límites explícitos:** di qué NO hace el modelo y a quién deriva.
20. **[F] Ejemplo de salida** cuando el formato importa.

## F. Ambigüedades típicas del español
21. **[N] "Se" impersonal solo si no importa quién actúa.** "Se revisará el caso" → "Soporte revisa el caso".
22. **[N] Sin gerundio de consecuencia.** "El pago falló, generando un cargo doble" → "El pago falló. Eso generó un cargo doble".
23. **[F] Cuidado con falsos amigos del inglés:** "eventualmente" (no es "al final"), "asumir" (no es "suponer"), "aplicar a un puesto" (mejor "postularse"), "remover" (mejor "quitar").

## G. Fidelidad
24. **[N] Conserva todo lo que cambia el sentido:** condiciones, excepciones, negaciones, cifras, plazos, obligaciones ("debe" vs "puede"), grados de certeza y literales (código, rutas, URL, nombres de botones, variables).

## Qué NO cubre
- **Lectura fácil** (UNE 153101:2018 EX, para personas con dificultades de comprensión): es otro público. Va como módulo aparte.
- **Texto legal o médico** que exige términos exactos: aplica las reglas solo a la estructura, no al vocabulario técnico.

## Obras de consulta
Para dudas de norma (gramática, ortografía, uso), manda la norma panhispánica. Estas reglas buscan claridad y menos tokens; no la reemplazan.
- RAE y ASALE, *Libro de estilo de la lengua española según la norma panhispánica* (2018) — https://www.rae.es/libro-estilo-lengua-española
- RAE y ASALE, *Diccionario panhispánico de dudas* — https://www.rae.es/dpd/
- RAE, *Guía panhispánica de lenguaje claro y accesible* y recursos de la Red Panhispánica de Lenguaje Claro y Accesible (creada en 2022) — https://www.rae.es/la-institucion/red-panhispanica-de-lenguaje-claro
- ISO 24495-1:2023 / UNE-ISO 24495-1:2024, lenguaje claro.
- UNE 153101:2018 EX, lectura fácil (módulo aparte).

Nota: las reglas de este repo no se validaron una por una contra estas obras. Si una regla choca con la norma, abre un *issue*.
