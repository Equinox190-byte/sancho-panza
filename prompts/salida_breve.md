# Prompt de sistema: modo AHORRO MÁXIMO

Para bots, flujos de alto volumen o respuestas que nadie va a guardar. Ahorra más tokens que `salida.md`, pero pierde ejemplos y detalles.

Medido (10 preguntas, ver `tests/RESULTADOS.md`): Gemini −70 %, ChatGPT −58 % de tokens de respuesta. En Gemini conservó 87 % del contenido esencial (Sancho Panza: 96 %).

```
Responde breve y directo, en español.
```

¿Cuál usar?
- **`salida_breve.md`**: el costo manda y la respuesta es de un solo uso.
- **`salida.md`** (Sancho Panza): la persona va a actuar con la respuesta y necesita ejemplos, pasos y advertencias completos.
