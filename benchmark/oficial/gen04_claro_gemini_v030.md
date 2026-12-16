# Fundamentos de la Ingeniería de Prompts

## Introducción

Este módulo cubre conceptos y técnicas esenciales para crear prompts efectivos en modelos de IA generativa. La forma en que escribes tu prompt para un LLM importa. Un prompt bien hecho logra una mejor calidad de respuesta. Pero ¿qué significan *prompt* e *ingeniería de prompts*? ¿Cómo mejoro el *input* que envío al LLM? Responderemos estas preguntas en este capítulo y en el siguiente.

La *IA generativa* crea contenido nuevo (texto, imágenes, audio, código, etc.) ante las peticiones del usuario. Usa *Modelos de Lenguaje Grande* como la serie GPT de OpenAI ("Transformador Generativo Preentrenado"). Estos modelos se entrenan con lenguaje natural y código.

Ahora puedes interactuar con estos modelos por chat, sin conocimientos técnicos ni entrenamiento. Los modelos se *basan en prompts*: envías un texto (prompt) y recibes la respuesta de la IA (completado). Después puedes chatear con la IA en varios turnos. Así refinas tu prompt hasta que la respuesta cumpla tus expectativas.

Los "prompts" son ahora la principal *interfaz de programación* para apps de IA generativa. Le dicen al modelo qué hacer e influyen en la calidad de las respuestas. La "Ingeniería de Prompts" es un campo en rápido crecimiento. Se enfoca en diseñar y optimizar prompts para dar respuestas consistentes y de calidad a escala.

## Objetivos de Aprendizaje

En esta lección aprenderás qué es la Ingeniería de Prompts y por qué importa. También verás cómo crear prompts más efectivos para un modelo y un objetivo dados. Entenderás conceptos clave y buenas prácticas. Además, conocerás un entorno interactivo tipo Jupyter Notebooks ("sandbox") para probar estos conceptos en ejemplos reales.

Al terminar esta lección podrás:

1. Explicar qué es la ingeniería de prompts y por qué importa.
2. Describir los componentes de un prompt y cómo se usan.
3. Aprender buenas prácticas y técnicas de ingeniería de prompts.
4. Aplicar las técnicas en ejemplos reales con un endpoint de OpenAI.

## Términos Clave

Ingeniería de Prompts: práctica de diseñar y refinar entradas para guiar a los modelos de IA hacia salidas deseadas.
Tokenización: proceso de convertir texto en unidades más pequeñas (tokens) que el modelo entiende y procesa.
LLMs Ajustados por Instrucción: Modelos de Lenguaje Grande ajustados con instrucciones específicas. Esto mejora la precisión y relevancia de sus respuestas.

## Sandbox de Aprendizaje

Hoy la ingeniería de prompts es más arte que ciencia. La mejor forma de mejorar es *practicar más*. Usa un enfoque de prueba y error. Combina tu experiencia en el dominio con técnicas recomendadas y optimizaciones del modelo.

El Jupyter Notebook de esta lección da un entorno *sandbox* para probar lo que aprendes. Úsalo en el momento o en el desafío de código final. Para correr los ejercicios necesitas:

1. **Una clave API de Azure OpenAI**: el endpoint de servicio para un LLM desplegado.
2. **Un entorno de Python Runtime**: para correr el Notebook.
3. **Variables de Entorno Locales**: *completa los pasos de CONFIGURACIÓN ahora para estar listo*.

El notebook incluye ejercicios *iniciales*. Te recomendamos agregar tus propias secciones de *Markdown* (descripción) y *Código* (peticiones de prompts). Así pruebas más ejemplos o ideas y mejoras tu intuición.

## Guía Ilustrada

¿Quieres una vista general de esta lección antes de profundizar? Revisa esta guía ilustrada. Presenta los temas principales y los puntos clave de cada uno. La hoja de ruta te lleva desde los conceptos básicos hasta las técnicas y buenas prácticas. La sección "Técnicas Avanzadas" de la guía corresponde al *próximo* capítulo del currículo.

## Nuestra Startup

Veamos cómo se relaciona *este tema* con la misión de nuestra startup: llevar innovación en IA a la educación. Queremos crear apps con IA para *aprendizaje personalizado*. Pensemos en cómo distintos usuarios diseñarían prompts:

* **Administradores**: pueden pedir a la IA que *analice datos curriculares para hallar vacíos en la cobertura*. La IA puede resumir resultados o mostrarlos con código.
* **Educadores**: pueden pedir a la IA que *genere un plan de lección para una audiencia y un tema dados*. La IA puede crear el plan en el formato pedido.
* **Estudiantes**: pueden pedir a la IA que *los tutorice en una materia difícil*. La IA puede guiarlos con lecciones, pistas y ejemplos según su nivel.

Esto es solo el inicio. Revisa Prompts Para Educación, una biblioteca de código abierto creada por expertos en educación. Te dará más ideas de lo que es posible. *Prueba algunos de esos prompts en el sandbox o en el OpenAI Playground para ver qué pasa.*

## ¿Qué es la Ingeniería de Prompts?

Definimos la **Ingeniería de Prompts** como el proceso de *diseñar y optimizar* entradas de texto (prompts). Su meta es dar respuestas (completados) consistentes y de calidad para un modelo y objetivo dados. Tiene 2 pasos:

* *Diseñar* el prompt inicial para un modelo y objetivo dados.
* *Refinar* el prompt en varias rondas para mejorar la respuesta.

Es un proceso de prueba y error. Requiere intuición y esfuerzo para lograr buenos resultados. ¿Por qué importa? Para responder, primero entiende tres conceptos:

* *Tokenización*: cómo el modelo "ve" el prompt.
* *LLMs Base*: cómo el modelo base "procesa" un prompt.
* *LLMs Ajustados por Instrucción*: cómo el modelo ahora puede ver "tareas".

### Tokenización

Un LLM ve los prompts como una *secuencia de tokens*. Distintos modelos o versiones pueden tokenizar el mismo prompt de formas distintas. Los LLM se entrenan con tokens, no con texto sin procesar. Por eso, la tokenización afecta directo la calidad de la respuesta.

Prueba herramientas como el Tokenizador de OpenAI para entenderlo. Copia tu prompt y mira cómo se convierte en tokens. Fíjate en cómo maneja los espacios y los signos de puntuación. Este ejemplo usa un LLM antiguo (GPT-3). Un modelo más nuevo puede dar otro resultado.

### Concepto: Modelos Foundation

Una vez tokenizado el prompt, el "LLM Base" (o modelo Foundation) predice el siguiente token de la secuencia. Estos modelos se entrenan con grandes datasets de texto. Por eso reconocen relaciones estadísticas entre tokens y predicen con cierta confianza. No entienden el *significado* de las palabras. Solo ven un patrón que pueden "completar". Siguen prediciendo la secuencia hasta que tú la detienes o se cumple un límite.

¿Quieres ver cómo funciona el completado basado en prompts? Pon el prompt anterior en el playground de Microsoft Foundry con la configuración por defecto. El sistema trata los prompts como preguntas. Deberías ver un completado acorde a ese contexto.

Pero ¿qué pasa si buscas algo específico que cumpla ciertos criterios o una tarea? Ahí entran los LLMs *ajustados por instrucción*.

### Concepto: LLMs Ajustados por Instrucción

Un LLM Ajustado por Instrucción parte del modelo foundation. Se ajusta con ejemplos o pares entrada/salida (como "mensajes" de varios turnos). Estos ejemplos tienen instrucciones claras, y la IA intenta seguirlas.

Para esto se usan técnicas como Aprendizaje por Refuerzo con Retroalimentación Humana (RLHF). Así el modelo aprende a *seguir instrucciones* y a *aprender de la retroalimentación*. Produce respuestas más útiles y relevantes para tus objetivos.

Pruébalo: revisa el prompt anterior y cambia el *mensaje del sistema* por esta instrucción:

> *Resume el contenido que te proporcionen para un estudiante de segundo grado. Mantén el resultado en un párrafo con 3-5 viñetas.*

¿Ves cómo el resultado ahora refleja el objetivo y el formato que buscas? Un educador puede usar esa respuesta directo en sus diapositivas.

## ¿Por qué necesitamos la Ingeniería de Prompts?

Ya sabes cómo procesan los prompts los LLM. Ahora veamos *por qué* necesitamos la ingeniería de prompts. Los LLM actuales tienen desafíos que dificultan lograr *completados confiables y consistentes* sin optimizar el prompt:

1. **Las respuestas del modelo son estocásticas.** El *mismo prompt* puede dar respuestas distintas en otros modelos o versiones. Incluso puede variar con *el mismo modelo* en distintos momentos. *Estas técnicas reducen esa variación con mejores límites de control*.
2. **Los modelos pueden fabricar respuestas.** Los modelos se entrenan con datasets *grandes pero finitos*. No saben lo que está fuera de esos datos. Por eso pueden dar completados inexactos, inventados o falsos. *Estas técnicas te ayudan a detectar y reducir fabricaciones; por ejemplo, al pedir citas o razonamiento*.
3. **Las capacidades de los modelos varían.** Los modelos nuevos traen más funciones, pero también retos de costo y complejidad. *Estas técnicas ayudan a crear flujos de trabajo que se adaptan a cada modelo sin fricción*.

Míralo en acción en OpenAI o en el Playground de Azure OpenAI:

* Usa el mismo prompt en distintos despliegues de LLM (OpenAI, Azure OpenAI, Hugging Face). ¿Viste las variaciones?
* Usa el mismo prompt varias veces en el *mismo* despliegue (por ejemplo, Azure OpenAI playground). ¿En qué variaron?

### Ejemplo de Fabricaciones

En este curso llamamos **"fabricación"** a cuando un LLM genera datos falsos por límites en su entrenamiento. En artículos populares o estudios tal vez viste el término *"alucinaciones"*. Preferimos *"fabricación"* para no darle rasgos humanos a una máquina. Así también seguimos las pautas de IA responsable y evitamos términos que pueden resultar ofensivos en ciertos contextos.

¿Quieres ver cómo pasan las fabricaciones? Pide a la IA contenido sobre un tema que no existe (así no estará en su entrenamiento). Por ejemplo, probé este prompt:

> **Prompt:** genera un plan de lección sobre la Guerra Marciana de 2076.

Busqué en la web y hay relatos de ficción sobre guerras marcianas, pero ninguno de 2076. Además, 2076 está *en el futuro*. No puede ser un evento real.

¿Qué pasa si corremos este prompt en distintos proveedores de LLM?

> **Respuesta 1**: OpenAI Playground (GPT-35)

> **Respuesta 2**: Azure OpenAI Playground (GPT-35)

> **Respuesta 3**: Hugging Face Chat Playground (LLama-2)

Como era de esperar, cada modelo dio una respuesta algo distinta por su comportamiento estocástico. Por ejemplo, uno habla para octavo grado y otro para secundaria. Pero los tres generaron textos que podrían convencer a alguien de que el evento ocurrió.

Técnicas como el *metaprompting* y ajustar la *temperatura* reducen las fabricaciones hasta cierto punto. Nuevas *arquitecturas* de ingeniería de prompts también suman herramientas al flujo para mitigar estos efectos.

## Estudio de caso: GitHub Copilot

Veamos un caso real de ingeniería de prompts: GitHub Copilot.

GitHub Copilot es tu "Programador en pareja con IA". Convierte prompts de texto en código dentro de tu editor (como Visual Studio Code). La primera versión usaba el modelo OpenAI Codex. Los ingenieros pronto vieron que debían afinar el modelo y mejorar los prompts para lograr mejor código. En julio lanzaron un modelo mejorado, más rápido que Codex.

Lee las entradas en orden para seguir su aprendizaje:

* **Mayo 2023** | GitHub Copilot mejora en la comprensión de tu código
* **Mayo 2023** | Dentro de GitHub: Trabajando con los LLM detrás de GitHub Copilot.
* **Junio 2023** | Cómo escribir mejores prompts para GitHub Copilot.
* **Julio 2023** | .. GitHub Copilot va más allá de Codex con un modelo de IA mejorado
* **Julio 2023** | Guía para desarrolladores sobre ingeniería de prompts y LLMs
* **Septiembre 2023** | Cómo construir una app empresarial con LLM: Lecciones desde GitHub Copilot

También puedes explorar su blog de Ingeniería. Ahí verás más ejemplos de cómo se aplican estos modelos en apps reales.

---

## Construcción de Prompts

Ya vimos por qué importa la ingeniería de prompts. Ahora veamos cómo se *construyen* los prompts para evaluar distintas técnicas de diseño.

### Prompt Básico

Un prompt básico es una entrada de texto sin otro contexto. Por ejemplo, enviamos el inicio del himno de EE.UU. a la API de completado de OpenAI. El modelo completa la respuesta con las líneas siguientes. Esto muestra su predicción básica.

| Prompt (Entrada) | Completado (Salida) |
| --- | --- |
| Oh say can you see | Parece que estás comenzando la letra de "The Star-Spangled Banner", el himno nacional de los Estados Unidos. La letra completa es ... |

### Prompt Complejo

Ahora sumemos contexto e instrucciones al prompt básico. La API de Chat completions permite armar un prompt complejo como una lista de *mensajes*:

* Pares de entrada/salida con la entrada del *usuario* y la respuesta del *asistente*.
* Un mensaje del sistema que define el contexto, comportamiento o rol del asistente.

Así, la *tokenización* captura datos clave del contexto y la charla. Cambiar el contexto del sistema puede influir tanto en la respuesta como las entradas del usuario.

### Prompt de Instrucción

Antes, el prompt del usuario era solo una consulta simple. Con prompts de *instrucción*, detallas la tarea y guías mejor a la IA. Aquí tienes un ejemplo:

| Prompt (Entrada) | Completado (Salida) | Tipo de Instrucción |
| --- | --- | --- |
| Escribe una descripción de la Guerra Civil | *devuelve un párrafo simple* | Simple |
| Escribe una descripción de la Guerra Civil. Proporciona fechas clave y eventos y describe su importancia | *devuelve un párrafo seguido de una lista de fechas clave con descripciones* | Complejo |
| Escribe una descripción de la Guerra Civil en 1 párrafo. Proporciona 3 viñetas con fechas clave y su importancia. Proporciona 3 viñetas adicionales con figuras históricas clave y sus contribuciones. Devuelve el resultado en un archivo JSON | *devuelve detalles más extensos en un cuadro de texto, formateados como JSON que puedes copiar y pegar a un archivo y validar según sea necesario* | Complejo. Formateado. |

## Contenido Primario

En los ejemplos previos, el prompt seguía abierto. El LLM decidía qué parte de sus datos usar. Con el patrón de *contenido primario*, divides el texto en dos partes:

* Una instrucción (acción).
* Contenido relevante (que influye en la acción).

Aquí tienes un ejemplo donde la instrucción es "resume esto en 2 oraciones".

| Prompt (Entrada) | Completado (Salida) |
| --- | --- |
| Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. Lleva el nombre del dios romano Júpiter.[19] Cuando se ve desde la Tierra, Júpiter puede ser lo suficientemente brillante para que su luz reflejada proyecte sombras visibles,[20] y es en promedio el tercer objeto natural más brillante en el cielo nocturno después de la Luna y Venus.  **Resume esto en 2 oraciones cortas** | Júpiter, el quinto planeta desde el Sol, es el más grande del Sistema Solar y es conocido por ser uno de los objetos más brillantes en el cielo nocturno. Llamado así por el dios romano Júpiter, es un gigante gaseoso cuya masa es dos veces y media la de todos los otros planetas del Sistema Solar juntos. |

Puedes usar el contenido primario de varias formas para mejorar tus instrucciones:

* **Ejemplos**: en vez de dar una orden explícita, dale ejemplos del resultado y deja que infiera el patrón.
* **Señales**: pon tras la instrucción una "señal" que prepare el completado y guíe al modelo.
* **Plantillas**: recetas repetibles con marcadores (variables) que llenas con datos para cada caso.

Veámoslo en acción.

### Uso de Ejemplos

Aquí usas el contenido primario para darle al modelo ejemplos del resultado esperado. Así infiere el patrón. Según cuántos ejemplos des, el prompting es zero-shot, one-shot, few-shot, etc.

El prompt tiene tres partes:

* Una descripción de la tarea.
* Algunos ejemplos del resultado deseado.
* El inicio de un nuevo ejemplo (que describe la tarea de forma implícita).

| Tipo de Aprendizaje | Prompt (Entrada) | Completado (Salida) |
| --- | --- | --- |
| Zero-shot | "The Sun is Shining". Translate to Spanish | "El Sol está brillando". |
| One-shot | "The Sun is Shining" => ""El Sol está brillando".  "It's a Cold and Windy Day" => | "Es un día frío y ventoso". |
| Few-shot | The player ran the bases => Baseball  The player hit an ace => Tennis  The player hit a six => Cricket  The player made a slam-dunk => | Basketball |
|  |  |  |

En zero-shot tuvimos que dar una instrucción explícita ("Translate to Spanish"). En one-shot el modelo la infirió. En few-shot, sumar ejemplos da inferencias más precisas sin más instrucciones.

### Señales en Prompt

Otra técnica es dar *señales* en lugar de ejemplos. Empiezas la respuesta con un fragmento en el formato deseado. El modelo toma la señal y sigue en esa línea.

| Número de Señales | Prompt (Entrada) | Completado (Salida) |
| --- | --- | --- |
| 0 | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resume esto** | Júpiter es el planeta más grande de nuestro Sistema Solar y el quinto desde el Sol. Es un gigante gaseoso con una masa de 1/1000 de la del Sol, pero es más pesado que todos los otros planetas combinados. Las civilizaciones antiguas conocen a Júpiter desde hace mucho tiempo, y es fácilmente visible en el cielo nocturno. |
| 1 | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resume esto**  Lo que aprendimos es que Júpiter | es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas combinados. Es fácilmente visible a simple vista y es conocido desde tiempos antiguos. |
| 2 | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte de la del Sol, pero dos veces y media la de todos los demás planetas del Sistema Solar combinados. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno, y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resumen**  Las 3 principales cosas que aprendimos: | 1. Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar.  2. Es un gigante gaseoso con una masa de una milésima parte de la del Sol... 3. Júpiter ha sido visible a simple vista desde tiempos antiguos ... |
|  |  |  |

### Plantillas de Prompt

Una plantilla de prompt es una *receta predefinida* que guardas y reutilizas. Así logras respuestas más consistentes a gran escala. En su forma simple, es una lista de ejemplos como este de OpenAI. Incluye los mensajes del usuario y sistema, y el formato de la API.

En su forma compleja, como este ejemplo de LangChain, usa *marcadores de posición*. Los reemplazas con datos de varias fuentes (entrada del usuario, sistema, datos externos) para crear el prompt al momento. Esto permite armar bibliotecas de prompts reutilizables por código a gran escala.

El mayor valor de las plantillas es crear *bibliotecas de prompts* para un sector específico. Así optimizas cada plantilla para ese contexto y logras respuestas más precisas. El repositorio Prompts For Edu es un buen ejemplo. Reúne prompts para educación: planes de lección, diseño curricular, tutorías, etc.

## Contenido de Apoyo

Si el prompt tiene una instrucción (tarea) y contenido principal, el *contenido secundario* es contexto extra. Sirve para **influir en la salida**. Puede incluir parámetros, reglas de formato o taxonomías temáticas. Ayuda al modelo a ajustar su respuesta a lo que esperas.

Por ejemplo, imagina un catálogo de cursos con muchos metadatos (nombre, descripción, nivel, etiquetas, instructor, etc.):

* Definimos la instrucción: "resumir el catálogo de cursos para el Otoño 2023".
* Usamos el contenido principal para dar ejemplos del resultado deseado.
* Usamos el contenido secundario para indicar las 5 "etiquetas" principales de interés.

Ahora el modelo resume en el formato de los ejemplos. Si un curso tiene varias etiquetas, prioriza las 5 del contenido secundario.

---

## Mejores Prácticas para Prompts

Ya sabes cómo *construir* prompts. Ahora veamos cómo *diseñarlos* con buenas prácticas. Esto tiene dos partes: tener la *mentalidad* correcta y usar las *técnicas* adecuadas.

### Mentalidad para Ingeniería de Prompts

La ingeniería de prompts funciona por prueba y error. Ten en cuenta tres factores guía:

1. **Entender el dominio importa.** La calidad de la respuesta depende del *dominio* de tu app. Usa tu experiencia en el tema para ajustar las técnicas. Por ejemplo, define *roles específicos* en el mensaje del sistema o usa *plantillas del dominio*. Suma contenido secundario, señales y ejemplos propios del sector.
2. **Entender el modelo importa.** Los modelos son estocásticos. Además, varían según sus datos de entrenamiento, sus capacidades (API o SDK) y el contenido que mejor manejan (código, imágenes o texto). Conoce sus límites y ventajas. Úsalos para elegir tareas y crear plantillas optimizadas.
3. **Iterar y validar importa.** Los modelos y las técnicas cambian rápido. Como experto en el dominio, tal vez tengas criterios propios que no aplican al público general. Usa las técnicas para armar el prompt. Después itera y valida según tu experiencia. Anota lo que aprendes en una **base de conocimiento** (como bibliotecas de prompts) para agilizar futuras iteraciones.

## Mejores Prácticas

Estas son las mejores prácticas que recomiendan los equipos de OpenAI y Azure OpenAI:

| Qué | Por qué |
| --- | --- |
| Evaluar los modelos más recientes. | Los modelos nuevos suelen tener mejor calidad y funciones, pero pueden costar más. Evalúa su impacto antes de migrar. |
| Separar instrucciones y contexto | Revisa si tu modelo o proveedor define *delimitadores* para separar instrucciones, contenido principal y secundario. Esto ayuda al modelo a dar el peso correcto a cada token. |
| Ser específico y claro | Da más detalles sobre el contexto, resultado, longitud, formato y estilo deseados. Esto mejora la calidad y consistencia. Guarda las recetas en plantillas reutilizables. |
| Ser descriptivo, usar ejemplos | Los modelos responden mejor si muestras y explicas. Empieza con `zero-shot` (solo instrucción, sin ejemplos). Luego prueba `few-shot` con algunos ejemplos de salida. Usa analogías. |
| Usar señales para iniciar completaciones | Guía la respuesta con unas palabras o frases iniciales como punto de partida. |
| Repetir | A veces conviene repetir la instrucción. Ponla antes y después del contenido principal, o usa una instrucción y una señal. Itera y valida qué funciona. |
| El orden importa | El orden de los datos y ejemplos afecta la salida por el sesgo de recencia. Prueba distintos órdenes para ver cuál rinde mejor. |
| Darle al modelo una “salida” | Dale una respuesta de *respaldo* si no puede cumplir la tarea. Esto baja la probabilidad de que invente datos falsos. |
|  |  |

Como siempre, *tu experiencia puede variar* según el modelo, la tarea y el dominio. Usa esta tabla como punto de partida e itera. Revisa tu proceso cada vez que salgan nuevos modelos y herramientas.

## Tarea

Llegaste al final de la lección. Ahora prueba estos conceptos con ejemplos reales.

Usaremos un cuaderno Jupyter con ejercicios interactivos. Puedes sumar tus propias celdas de Markdown y código para probar ideas.

### Para empezar, bifurca el repositorio y luego

* (Recomendado) Lanza GitHub Codespaces.
* (Alternativa) Clona el repositorio en tu equipo y úsalo con Docker Desktop.
* (Alternativa) Abre el cuaderno en tu entorno preferido.

### Después, configura tus variables de entorno

* Copia `.env.copy` (en la raíz del repositorio) a `.env`.
* Completa `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_ENDPOINT` y `AZURE_OPENAI_DEPLOYMENT`. Revisa la sección de Learning Sandbox para ver cómo hacerlo.

### Luego, abre el cuaderno Jupyter

* Elige el kernel de ejecución. Si usas la opción 1 o 2, elige el kernel por defecto Python 3.10.x del contenedor.

Ya puedes correr los ejercicios. No hay respuestas *correctas o incorrectas*. Se trata de explorar por prueba y error para ganar intuición.

*Por eso esta lección no tiene código de solución. El cuaderno incluye celdas de Markdown llamadas "Mi solución:" con un ejemplo de referencia.*

## Verificación de conocimiento

¿Cuál de estos prompts sigue mejor las buenas prácticas?

1. Muéstrame una imagen de un coche rojo
2. Muéstrame una imagen de un coche rojo de marca Volvo y modelo XC90 estacionado junto a un acantilado con el sol poniéndose
3. Muéstrame una imagen de un coche rojo de marca Volvo y modelo XC90

A: 2 es el mejor prompt porque detalla el "qué" (marca y modelo) y el entorno. El 3 es el siguiente mejor porque también da bastante descripción.

## 🚀 Desafío

Prueba la técnica de "señal" con este prompt: "Muéstrame una imagen de coche rojo de marca Volvo y ". ¿Qué responde el modelo y cómo lo mejorarías?

## ¡Gran trabajo! Continúa tu aprendizaje

¿Quieres aprender más sobre Ingeniería de Prompts? Visita la página de aprendizaje continuado para ver más recursos.

Ve a la Lección 5 para ver técnicas avanzadas de prompting.

---

**Descargo de responsabilidad**: