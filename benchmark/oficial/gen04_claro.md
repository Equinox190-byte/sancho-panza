# Fundamentos de la Ingeniería de Prompts

[](https://youtu.be/GElCu2kUlRs?si=qrXsBvXnCW12epb8)

## Introducción
Este módulo cubre conceptos y técnicas esenciales para crear prompts efectivos en modelos de IA generativa. La forma en que escribes tu prompt para un LLM también importa. Un prompt bien hecho puede dar una respuesta de mejor calidad. Pero ¿qué significan exactamente términos como _prompt_ e _ingeniería de prompts_? ¿Y cómo mejoro el _input_ del prompt que envío al LLM? Intentaremos responder estas preguntas en este capítulo y el siguiente.

La _IA generativa_ puede crear contenido nuevo (por ejemplo, texto, imágenes, audio, código, etc.) cuando el usuario lo pide. Para eso usa _Modelos de Lenguaje Grande_, como la serie GPT de OpenAI ("Transformador Generativo Preentrenado"). Estos modelos están entrenados para usar lenguaje natural y código.

Ahora los usuarios pueden interactuar con estos modelos con paradigmas conocidos, como el chat, sin conocimientos técnicos ni entrenamiento. Los modelos son _basados en prompts_: el usuario envía un texto (prompt) y recibe la respuesta de la IA (completado). Después puede "chatear con la IA" de forma iterativa, en conversaciones de varios turnos. Así refina su prompt hasta que la respuesta coincide con lo que espera.

Los "prompts" son ahora la principal _interfaz de programación_ de las aplicaciones de IA generativa. Les dicen a los modelos qué hacer e influyen en la calidad de las respuestas. La "Ingeniería de Prompts" es un campo de estudio que crece rápido. Se enfoca en el _diseño y optimización_ de prompts para dar respuestas consistentes y de calidad a escala.

## Objetivos de Aprendizaje

En esta lección veremos qué es la Ingeniería de Prompts, por qué importa y cómo crear prompts más efectivos para un modelo y un objetivo de aplicación dados. Veremos conceptos clave y buenas prácticas de ingeniería de prompts. También conoceremos un entorno interactivo "sandbox" tipo Jupyter Notebooks, donde podemos ver estos conceptos aplicados a ejemplos reales.

Al final de esta lección podremos:

1. Explicar qué es la ingeniería de prompts y por qué es importante.
2. Describir los componentes de un prompt y cómo se usan.
3. Aprender buenas prácticas y técnicas para la ingeniería de prompts.
4. Aplicar las técnicas aprendidas a ejemplos reales, con un endpoint de OpenAI.

## Términos Clave

Ingeniería de Prompts: La práctica de diseñar y refinar entradas para guiar a los modelos de IA a producir las salidas deseadas.
Tokenización: El proceso de convertir texto en unidades más pequeñas, llamadas tokens, que un modelo puede entender y procesar.
LLMs Ajustados por Instrucción: Modelos de Lenguaje Grande ajustados con instrucciones específicas para mejorar la precisión y relevancia de sus respuestas.

## Sandbox de Aprendizaje

Hoy la ingeniería de prompts es más arte que ciencia. La mejor forma de mejorar nuestra intuición es _practicar más_. Usa prueba y error, y combina experiencia en el dominio de la aplicación con técnicas recomendadas y optimizaciones específicas del modelo.

El Jupyter Notebook de esta lección es un entorno _sandbox_ donde puedes probar lo que aprendes. Puedes hacerlo en el momento o en el desafío de código del final. Para ejecutar los ejercicios, necesitas:

1. **Una clave API de Azure OpenAI** - el endpoint de servicio para un LLM desplegado.
2. **Un entorno de Python Runtime** - en el que se pueda ejecutar el Notebook.
3. **Variables de Entorno Locales** - _completa ahora los pasos de CONFIGURACIÓN para estar listo_.

El notebook incluye ejercicios _iniciales_. Te recomendamos agregar tus propias secciones de _Markdown_ (descripción) y _Código_ (peticiones de prompts) para probar más ejemplos o ideas y construir tu intuición para diseñar prompts.

## Guía Ilustrada

¿Quieres ver un resumen de esta lección antes de entrar en detalle? Revisa esta guía ilustrada. Te presenta los temas principales y los puntos clave de cada uno. La hoja de ruta de la lección va desde los conceptos y desafíos fundamentales hasta las técnicas de ingeniería de prompts y buenas prácticas para resolverlos. La sección "Técnicas Avanzadas" de esta guía trata contenido del _próximo_ capítulo del currículo.

## Nuestra Startup

Ahora veamos cómo _este tema_ se relaciona con la misión de nuestra startup: llevar innovación en IA a la educación. Queremos crear aplicaciones con IA para _aprendizaje personalizado_. Pensemos en cómo distintos usuarios de nuestra aplicación podrían "diseñar" prompts:

- **Administradores** podrían pedir a la IA que _analice datos curriculares para encontrar vacíos en la cobertura_. La IA puede resumir los resultados o visualizarlos con código.
- **Educadores** podrían pedir a la IA que _genere un plan de lección para una audiencia objetivo y un tema específico_. La IA puede construir el plan personalizado en un formato especificado.
- **Estudiantes** podrían pedir a la IA que _les dé tutoría en una materia difícil_. La IA ahora puede guiar a los estudiantes con lecciones, pistas y ejemplos adaptados a su nivel.

Eso es solo la punta del iceberg. Revisa Prompts Para Educación, una biblioteca de prompts de código abierto curada por expertos en educación, para ver más posibilidades. _¡Prueba ejecutar algunos de esos prompts en el sandbox o en el OpenAI Playground para ver qué pasa!_

## ¿Qué es la Ingeniería de Prompts?

Empezamos esta lección con una definición. La **Ingeniería de Prompts** es el proceso de _diseñar y optimizar_ entradas de texto (prompts) para dar respuestas (completados) consistentes y de calidad para un objetivo de aplicación y un modelo dados. Es un proceso de 2 pasos:

- _diseñar_ el prompt inicial para un modelo y objetivo dados
- _refinar_ el prompt de forma iterativa para mejorar la calidad de la respuesta

Este proceso es necesariamente de prueba y error. Requiere intuición y esfuerzo del usuario para obtener resultados óptimos. Entonces, ¿por qué es importante? Para responder, primero necesitamos entender tres conceptos:

- _Tokenización_ = cómo el modelo "ve" el prompt
- _LLMs Base_ = cómo el modelo base "procesa" un prompt
- _LLMs Ajustados por Instrucción_ = cómo el modelo ahora puede ver "tareas"

### Tokenización

Un LLM ve los prompts como una _secuencia de tokens_. Modelos distintos (o versiones de un modelo) pueden tokenizar el mismo prompt de formas distintas. Los LLM están entrenados con tokens (no con texto sin procesar). Por eso, la forma de tokenizar los prompts afecta directamente la calidad de la respuesta.

Para entender cómo funciona la tokenización, prueba herramientas como el Tokenizador de OpenAI que se muestra abajo. Copia tu prompt y mira cómo se convierte en tokens. Fíjate en cómo trata los espacios en blanco y los signos de puntuación. Este ejemplo muestra un LLM más antiguo (GPT-3). Un modelo más nuevo puede dar un resultado diferente.

### Concepto: Modelos Foundation

Después de tokenizar un prompt, la función principal del "LLM Base" (o modelo Foundation) es predecir el token en esa secuencia. Los LLM están entrenados con grandes datasets de texto. Por eso entienden bien las relaciones estadísticas entre tokens y pueden hacer esa predicción con cierta confianza. No entienden el _significado_ de las palabras del prompt o del token. Solo ven un patrón que pueden "completar" con su siguiente predicción. Pueden seguir prediciendo la secuencia hasta que el usuario los detenga o se cumpla una condición preestablecida.

¿Quieres ver cómo funciona el completado basado en prompts? Escribe el prompt anterior en el playground de Microsoft Foundry con la configuración predeterminada. El sistema trata los prompts como pedidos de información. Por eso deberías ver un completado que responde a ese contexto.

Pero ¿qué pasa si el usuario quiere algo específico que cumpla ciertos criterios o un objetivo de tarea? Para eso están los LLMs _ajustados por instrucción_.

### Concepto: LLMs Ajustados por Instrucción

Un LLM Ajustado por Instrucción parte del modelo foundation. Lo ajusta con ejemplos o pares entrada/salida (por ejemplo, "mensajes" de varios turnos) que pueden tener instrucciones claras. La respuesta de la IA intenta seguir esa instrucción.

Usa técnicas como el Aprendizaje por Refuerzo con Retroalimentación Humana (RLHF). Estas técnicas pueden entrenar al modelo para _seguir instrucciones_ y _aprender de la retroalimentación_. Así el modelo da respuestas más adaptadas a aplicaciones prácticas y más relevantes para los objetivos del usuario.

Probémoslo. Vuelve al prompt anterior, pero ahora cambia el _mensaje del sistema_ y da esta instrucción como contexto:

> _Resume el contenido que te proporcionen para un estudiante de segundo grado. Mantén el resultado en un párrafo con 3-5 viñetas._

¿Ves que el resultado ahora refleja el objetivo y el formato deseados? Un educador puede usar esta respuesta directamente en sus diapositivas para esa clase.

## ¿Por qué necesitamos la Ingeniería de Prompts?

Ya sabemos cómo los LLM procesan los prompts. Ahora veamos _por qué_ necesitamos la ingeniería de prompts. Los LLM actuales tienen varios desafíos. Sin esfuerzo en construir y optimizar el prompt, es más difícil lograr _completados confiables y consistentes_. Por ejemplo:

1. **Las respuestas del modelo son estocásticas.** El _mismo prompt_ probablemente dará respuestas distintas con modelos o versiones distintas. Incluso puede dar resultados distintos con _el mismo modelo_ en momentos distintos. _Las técnicas de ingeniería de prompts nos ayudan a reducir estas variaciones con mejores límites de control_.

1. **Los modelos pueden fabricar respuestas.** Los modelos están preentrenados con datasets _grandes pero finitos_. Por eso no conocen conceptos fuera de ese ámbito de entrenamiento. Como resultado, pueden dar completados inexactos, imaginarios o directamente contrarios a hechos conocidos. _Las técnicas de ingeniería de prompts ayudan a los usuarios a detectar y reducir esas fabricaciones, por ejemplo, si piden a la IA citas o razonamientos_.

1. **Las capacidades de los modelos varían.** Los modelos más nuevos o las nuevas generaciones traerán más capacidades. Pero también traerán peculiaridades y compensaciones propias en costo y complejidad. _La ingeniería de prompts puede ayudarnos a crear buenas prácticas y flujos de trabajo que abstraigan las diferencias y se adapten a los requisitos de cada modelo de forma escalable y fluida_.

Veamos esto en acción en OpenAI o en el Playground de Azure OpenAI:

- Usa el mismo prompt con distintos despliegues de LLM (por ejemplo, OpenAI, Azure OpenAI, Hugging Face). ¿Viste las variaciones?
- Usa el mismo prompt varias veces con el _mismo_ despliegue de LLM (por ejemplo, playground de Azure OpenAI). ¿Cómo cambiaron estas variaciones?

### Ejemplo de Fabricaciones

En este curso usamos el término **"fabricación"** para el fenómeno en que los LLM a veces generan información incorrecta por límites en su entrenamiento u otras restricciones. Quizás oíste llamar a esto _"alucinaciones"_ en artículos populares o investigaciones. Pero recomendamos usar _"fabricación"_ para no antropomorfizar el comportamiento por accidente, es decir, para no dar un rasgo humano a un resultado de una máquina. Este término también refuerza las directrices de IA responsable. Elimina términos que en algunos contextos pueden ser ofensivos o no inclusivos.

¿Quieres entender cómo funcionan las fabricaciones? Piensa en un prompt que pida a la IA contenido sobre un tema que no existe (para asegurar que no está en el dataset de entrenamiento). Por ejemplo, probé este prompt:

> **Prompt:** genera un plan de lección sobre la Guerra Marciana de 2076.

Una búsqueda en la web me mostró relatos de ficción (por ejemplo, series de televisión o libros) sobre guerras marcianas, pero ninguno en 2076. El sentido común también nos dice que 2076 está _en el futuro_. Por eso no puede ser un evento real.

¿Qué pasa cuando ejecutamos este prompt con distintos proveedores de LLM?

> **Respuesta 1**: OpenAI Playground (GPT-35)

> **Respuesta 2**: Azure OpenAI Playground (GPT-35)

> **Respuesta 3**: : Hugging Face Chat Playground (LLama-2)

Como esperábamos, cada modelo (o versión del modelo) da respuestas un poco distintas, por el comportamiento estocástico y las diferencias de capacidad. Por ejemplo, un modelo apunta a una audiencia de octavo grado y otro supone un estudiante de secundaria. Pero los tres modelos dieron respuestas que podrían convencer a un usuario no informado de que el evento fue real.

Técnicas como el _metaprompting_ y la _configuración de la temperatura_ pueden reducir las fabricaciones del modelo hasta cierto punto. Nuevas _arquitecturas_ de ingeniería de prompts también integran sin problemas nuevas herramientas y técnicas en el flujo de prompts. Así reducen algunos de estos efectos.

## Estudio de caso: GitHub Copilot

Cerremos esta sección con un estudio de caso que muestra cómo se usa la ingeniería de prompts en soluciones reales: GitHub Copilot.

GitHub Copilot es tu "Programador en pareja con IA". Convierte prompts de texto en completaciones de código y está integrado en tu entorno de desarrollo (por ejemplo, Visual Studio Code) para una experiencia fluida. La serie de blogs de abajo documenta su historia. La primera versión usaba el modelo OpenAI Codex. Los ingenieros vieron rápido que necesitaban afinar el modelo y crear mejores técnicas de ingeniería de prompts para mejorar la calidad del código. En julio presentaron un modelo de IA mejorado que va más allá de Codex, con sugerencias aún más rápidas.

Lee las publicaciones en orden para seguir su proceso de aprendizaje.

- **Mayo 2023** | GitHub Copilot mejora en la comprensión de tu código
- **Mayo 2023** | Dentro de GitHub: Trabajando con los LLM detrás de GitHub Copilot.
- **Junio 2023** | Cómo escribir mejores prompts para GitHub Copilot.
- **Julio 2023** | .. GitHub Copilot va más allá de Codex con un modelo de IA mejorado
- **Julio 2023** | Guía para desarrolladores sobre ingeniería de prompts y LLMs
- **Septiembre 2023** | Cómo construir una app empresarial con LLM: Lecciones desde GitHub Copilot

También puedes ver su blog de Ingeniería. Tiene más publicaciones como esta, que muestran cómo se _aplican_ estos modelos y técnicas en aplicaciones reales.

---

## Construcción de Prompts

Ya vimos por qué la ingeniería de prompts es importante. Ahora veamos cómo se _construyen_ los prompts, para poder evaluar distintas técnicas y diseñar prompts más efectivos.

### Prompt Básico

Empecemos con el prompt básico: una entrada de texto que se envía al modelo sin otro contexto. Por ejemplo, cuando enviamos las primeras palabras del himno nacional de EE.UU. a la API de completado de OpenAI, la API _completa_ de inmediato la respuesta con las líneas siguientes. Esto muestra el comportamiento básico de predicción.

| Prompt (Entrada)    | Completado (Salida)                                                                                                                        |
| :----------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| Oh say can you see | Parece que estás comenzando la letra de "The Star-Spangled Banner", el himno nacional de los Estados Unidos. La letra completa es ...        |

### Prompt Complejo

Ahora agreguemos contexto e instrucciones a ese prompt básico. La API de Chat completions nos permite construir un prompt complejo como una colección de _mensajes_ con:

- Pares de entrada/salida que reflejan la entrada del _usuario_ y la respuesta del _asistente_.
- Un mensaje del sistema que fija el contexto para el comportamiento o la personalidad del asistente.

La solicitud ahora tiene la forma siguiente. La _tokenización_ captura la información relevante del contexto y de la conversación. Ahora, cambiar el contexto del sistema puede afectar la calidad de las completaciones tanto como las entradas del usuario.

### Prompt de Instrucción

En los ejemplos anteriores, el prompt del usuario era una consulta de texto simple que se puede interpretar como un pedido de información. Con prompts de _instrucción_, podemos usar ese texto para especificar una tarea con más detalle. Así damos mejor orientación a la IA. Aquí hay un ejemplo:

| Prompt (Entrada)                                                                                                                                                                                                                         | Completado (Salida)                                                                                                        | Tipo de Instrucción |
| :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------- | :------------------ |
| Escribe una descripción de la Guerra Civil                                                                                                                                                                                               | _devuelve un párrafo simple_                                                                                               | Simple              |
| Escribe una descripción de la Guerra Civil. Proporciona fechas clave y eventos y describe su importancia                                                                                                                                 | _devuelve un párrafo seguido de una lista de fechas clave con descripciones_                                              | Complejo            |
| Escribe una descripción de la Guerra Civil en 1 párrafo. Proporciona 3 viñetas con fechas clave y su importancia. Proporciona 3 viñetas adicionales con figuras históricas clave y sus contribuciones. Devuelve el resultado en un archivo JSON | _devuelve más detalles en un cuadro de texto, con formato JSON, que puedes copiar y pegar en un archivo y validar si hace falta_ | Complejo. Formateado. |

## Contenido Primario

En los ejemplos anteriores, el prompt todavía era bastante abierto. El LLM decidía qué parte de su conjunto de datos preentrenado era relevante. Con el patrón de diseño de _contenido primario_, el texto de entrada se divide en dos partes:

- una instrucción (acción)
- contenido relevante (que influye en la acción)

Aquí hay un ejemplo donde la instrucción es "resume esto en 2 oraciones".

| Prompt (Entrada)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | Completado (Salida)                                                                                                                                                                                                                                                                             |
| :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. Lleva el nombre del dios romano Júpiter.[19] Cuando se ve desde la Tierra, Júpiter puede ser lo suficientemente brillante para que su luz reflejada proyecte sombras visibles,[20] y es en promedio el tercer objeto natural más brillante en el cielo nocturno después de la Luna y Venus.  **Resume esto en 2 oraciones cortas** | Júpiter, el quinto planeta desde el Sol, es el más grande del Sistema Solar y es conocido por ser uno de los objetos más brillantes en el cielo nocturno. Llamado así por el dios romano Júpiter, es un gigante gaseoso cuya masa es dos veces y media la de todos los otros planetas del Sistema Solar juntos. |

El segmento de contenido primario se puede usar de varias formas para lograr instrucciones más efectivas:

- **Ejemplos** - en vez de decirle al modelo qué hacer con una instrucción explícita, dale ejemplos de qué hacer y deja que infiera el patrón.
- **Señales** - después de la instrucción, pon una "señal" que prepara la completación y guía al modelo hacia respuestas más relevantes.
- **Plantillas** - son 'recetas' repetibles para prompts, con marcadores de posición (variables) que puedes personalizar con datos para casos de uso específicos.

Veamos esto en acción.

### Uso de Ejemplos

En este enfoque usas el contenido primario para "alimentar al modelo" con algunos ejemplos del resultado deseado para una instrucción dada. Después dejas que el modelo infiera el patrón del resultado deseado. Según el número de ejemplos, tenemos prompting zero-shot, one-shot, few-shot, etc.

El prompt ahora tiene tres componentes:

- Una descripción de la tarea
- Algunos ejemplos del resultado deseado
- El inicio de un nuevo ejemplo (que se convierte en una descripción implícita de la tarea)

| Tipo de Aprendizaje | Prompt (Entrada)                                                                                                                                        | Completado (Salida)        |
| :------------------ | :---------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------- |
| Zero-shot           | "The Sun is Shining". Translate to Spanish                                                                                                            | "El Sol está brillando".    |
| One-shot            | "The Sun is Shining" => ""El Sol está brillando".  "It's a Cold and Windy Day" =>                                                                 | "Es un día frío y ventoso". |
| Few-shot            | The player ran the bases => Baseball  The player hit an ace => Tennis  The player hit a six => Cricket  The player made a slam-dunk => | Basketball                  |
|                     |                                                                                                                                                       |                            |

En prompting zero-shot tuvimos que dar una instrucción explícita ("Translate to Spanish"). En el ejemplo one-shot, el modelo la infiere. El ejemplo few-shot muestra que más ejemplos permiten al modelo hacer inferencias más precisas sin instrucciones adicionales.

### Señales en Prompt

Otra técnica de contenido primario es dar _señales_ en vez de ejemplos. En este caso, empujamos al modelo en la dirección correcta: empezamos con un fragmento que refleja el formato de respuesta deseado. Después el modelo "toma la señal" y sigue en esa línea.

| Número de Señales | Prompt (Entrada)                                                                                                                                                                                                                                                                                                                                                                                                                                               | Completado (Salida)                                                                                                                                                                                                                                                                                       |
| :---------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0                 | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resume esto**                                         | Júpiter es el planeta más grande de nuestro Sistema Solar y el quinto desde el Sol. Es un gigante gaseoso con una masa de 1/1000 de la del Sol, pero es más pesado que todos los otros planetas combinados. Las civilizaciones antiguas conocen a Júpiter desde hace mucho tiempo, y es fácilmente visible en el cielo nocturno. |
| 1                 | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resume esto**  Lo que aprendimos es que Júpiter | es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas combinados. Es fácilmente visible a simple vista y es conocido desde tiempos antiguos.                      |
| 2              | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte de la del Sol, pero dos veces y media la de todos los demás planetas del Sistema Solar combinados. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno, y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resumen**  Las 3 principales cosas que aprendimos:         | 1. Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar.  2. Es un gigante gaseoso con una masa de una milésima parte de la del Sol... 3. Júpiter ha sido visible a simple vista desde tiempos antiguos ...                                                                       |
|                |                                                                                                                                                                                                                                                                                                                                                                                                                                                              |                                                                                                                                                                                                                                                                                                           |

### Plantillas de Prompt

Una plantilla de prompt es una _receta predefinida para un prompt_. Puedes guardarla y reutilizarla cuando haga falta, para lograr experiencias de usuario más consistentes a gran escala. En su forma más simple, es una colección de ejemplos de prompt, como este de OpenAI. Ese ejemplo trae los componentes interactivos del prompt (mensajes del usuario y del sistema) y el formato de solicitud para la API, para permitir la reutilización.

En su forma más compleja, como este ejemplo de LangChain, tiene _marcadores de posición_. Puedes reemplazarlos con datos de varias fuentes (entrada del usuario, contexto del sistema, fuentes de datos externas, etc.) para generar un prompt de forma dinámica. Así podemos crear una biblioteca de prompts reutilizables para lograr experiencias de usuario consistentes de forma **programática** a gran escala.

Al final, el valor real de las plantillas es poder crear y publicar _bibliotecas de prompts_ para dominios de aplicación verticales. En ese caso, la plantilla de prompt está _optimizida_ para reflejar el contexto o los ejemplos de la aplicación. Eso hace que las respuestas sean más relevantes y precisas para el público objetivo. El repositorio Prompts For Edu es un gran ejemplo de este enfoque. Cura una biblioteca de prompts para el dominio educativo, con énfasis en objetivos clave como planificación de lecciones, diseño curricular, tutoría estudiantil, etc.

## Contenido de Apoyo

Pensemos que construir un prompt es tener una instrucción (tarea) y un objetivo (contenido principal). Entonces el _contenido secundario_ es contexto adicional que damos para **influir en la salida de alguna forma**. Puede ser parámetros de ajuste, instrucciones de formato, taxonomías temáticas, etc. Estos datos pueden ayudar al modelo a _personalizar_ su respuesta según los objetivos o expectativas del usuario.

Por ejemplo, tenemos un catálogo de cursos con metadatos extensos (nombre, descripción, nivel, etiquetas de metadatos, instructor, etc.) de todos los cursos disponibles en el plan de estudios:

- podemos definir una instrucción para "resumir el catálogo de cursos para el Otoño 2023"
- podemos usar el contenido principal para dar algunos ejemplos de la salida deseada
- podemos usar el contenido secundario para identificar las 5 principales "etiquetas" de interés.

Ahora el modelo puede dar un resumen en el formato de los pocos ejemplos. Si un resultado tiene varias etiquetas, puede priorizar las 5 etiquetas del contenido secundario.

---

## Mejores Prácticas para Prompts

Ya sabemos cómo se pueden _construir_ los prompts. Ahora podemos pensar en cómo _diseñarlos_ con las mejores prácticas. Esto tiene dos partes: tener la _mentalidad_ correcta y aplicar las _técnicas_ adecuadas.

### Mentalidad para Ingeniería de Prompts

La ingeniería de prompts es un proceso de prueba y error. Ten en cuenta tres factores guía generales:

1. **Entender el dominio importa.** La precisión y relevancia de la respuesta dependen del _dominio_ en el que opera esa aplicación o usuario. Usa tu intuición y experiencia en el dominio para **personalizar más las técnicas**. Por ejemplo, define _personalidades específicas del dominio_ en tus prompts de sistema o usa _plantillas específicas del dominio_ en tus prompts de usuario. Da contenido secundario que refleje contextos del dominio, o usa _señales y ejemplos específicos del dominio_ para guiar al modelo hacia patrones de uso conocidos.

2. **Entender el modelo importa.** Sabemos que los modelos son estocásticos por naturaleza. Pero las implementaciones de modelo también pueden variar en el conjunto de datos de entrenamiento que usan (conocimiento preentrenado), las capacidades que ofrecen (por ejemplo, vía API o SDK) y el tipo de contenido para el que están optimizadas (por ejemplo, código vs imágenes vs texto). Conoce las fortalezas y limitaciones del modelo que usas. Usa ese conocimiento para _priorizar tareas_ o crear _plantillas personalizadas_ optimizadas para las capacidades del modelo.

3. **Iterar y validar importa.** Los modelos evolucionan rápido, y también las técnicas de ingeniería de prompts. Como experto en el dominio, puedes tener otro contexto o criterios para _tu_ aplicación, que quizás no aplican a la comunidad general. Usa herramientas y técnicas de ingeniería de prompts para "arrancar" la construcción de prompts. Después itera y valida los resultados con tu propia intuición y experiencia en el dominio. Registra lo que aprendes y crea una **base de conocimiento** (por ejemplo, bibliotecas de prompts) que otros puedan usar como nueva línea base para iterar más rápido en el futuro.

## Mejores Prácticas

Ahora veamos las mejores prácticas comunes que recomiendan los practicantes de OpenAI y Azure OpenAI.

| Qué                              | Por qué                                                                                                                                                                                                                                              |
| :-------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Evaluar los modelos más recientes.       | Las nuevas generaciones de modelos probablemente tengan mejores funciones y calidad, pero también pueden costar más. Evalúa su impacto y después decide si migras.                                               |
| Separar instrucciones y contexto   | Revisa si tu modelo/proveedor define _delimitadores_ para distinguir mejor las instrucciones, el contenido principal y el secundario. Eso puede ayudar a los modelos a asignar pesos más precisos a los tokens.                                       |
| Ser específico y claro             | Da más detalles sobre el contexto, el resultado, la longitud, el formato, el estilo, etc. Eso mejorará la calidad y la consistencia de las respuestas. Guarda las recetas en plantillas reutilizables.                                     |
| Ser descriptivo, usar ejemplos      | Los modelos pueden responder mejor a un enfoque de "mostrar y contar". Empieza con un enfoque `zero-shot`: das una instrucción, pero sin ejemplos. Después prueba `few-shot` como refinamiento: das algunos ejemplos de la salida deseada. Usa analogías. |
| Usar señales para iniciar completaciones | Guía al modelo hacia un resultado deseado: dale algunas palabras o frases iniciales que pueda usar como punto de partida de la respuesta.                                                                                                            |
| Repetir                         | A veces puede ser necesario repetir la instrucción al modelo. Da instrucciones antes y después de tu contenido principal, usa una instrucción y una señal, etc. Itera y valida para ver qué funciona.                                              |
| El orden importa                     | El orden en que presentas la información al modelo puede afectar la salida, incluso en los ejemplos de aprendizaje, por el sesgo de recencia. Prueba distintas opciones para ver cuál funciona mejor.                                         |
| Darle al modelo una “salida”           | Dale al modelo una respuesta de _respaldo_ que pueda dar si no puede completar la tarea por cualquier motivo. Eso puede reducir la probabilidad de que el modelo genere respuestas falsas o fabricadas.                             |
|                                   |                                                                                                                                                                                                                                                   |

Como con cualquier buena práctica, recuerda que _tus resultados pueden variar_ según el modelo, la tarea y el dominio. Usa estas prácticas como punto de partida e itera para encontrar lo que mejor te funciona. Reevalúa siempre tu proceso de ingeniería de prompts cuando salgan nuevos modelos y herramientas. Enfócate en la escalabilidad del proceso y la calidad de la respuesta.

## Tarea

¡Felicidades! ¡Llegaste al final de la lección! ¡Es momento de probar algunos de esos conceptos y técnicas con ejemplos reales!

Para nuestra tarea, usaremos un cuaderno Jupyter con ejercicios que puedes completar de forma interactiva. También puedes ampliar el cuaderno con tus propias celdas de Markdown y código para explorar ideas y técnicas por tu cuenta.

### Para comenzar, bifurca el repositorio, luego

- (Recomendado) Lanza GitHub Codespaces
- (Alternativamente) Clona el repositorio en tu dispositivo local y úsalo con Docker Desktop
- (Alternativamente) Abre el cuaderno con tu entorno preferido para ejecutar cuadernos.

### Después, configura tus variables de entorno

- Copia el archivo `.env.copy` de la raíz del repositorio a `.env` y completa los valores de `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_ENDPOINT` y `AZURE_OPENAI_DEPLOYMENT`. Para ver cómo hacerlo, vuelve a la sección de Learning Sandbox.

### Luego, abre el cuaderno Jupyter

- Selecciona el kernel de ejecución. Si usas la opción 1 o 2, selecciona el kernel por defecto Python 3.10.x que trae el contenedor de desarrollo.

Ya puedes correr los ejercicios. Aquí no hay respuestas _correctas o incorrectas_. Solo exploras opciones con prueba y error y construyes intuición sobre qué funciona para un modelo y un dominio de aplicación dados.

_Por eso esta lección no tiene segmentos de Solución de Código. En cambio, el cuaderno tendrá celdas de Markdown con el título "Mi solución:" que muestran un ejemplo de salida como referencia._

 

## Verificación de conocimiento

¿Cuál de estos es un buen prompt que sigue algunas buenas prácticas razonables?

1. Muéstrame una imagen de un coche rojo
2. Muéstrame una imagen de un coche rojo de marca Volvo y modelo XC90 estacionado junto a un acantilado con el sol poniéndose
3. Muéstrame una imagen de un coche rojo de marca Volvo y modelo XC90

A: 2 es el mejor prompt. Da detalles sobre el "qué" y es específico (no cualquier coche, sino una marca y un modelo específicos). También describe el entorno general. El 3 es el siguiente mejor, porque también tiene mucha descripción.

## 🚀 Desafío

Intenta usar la técnica de "señal" con este prompt: Completa la frase "Muéstrame una imagen de coche rojo de marca Volvo y ". ¿Qué responde el modelo y cómo lo mejorarías?

## ¡Gran trabajo! Continúa tu aprendizaje

¿Quieres aprender más sobre otros conceptos de Ingeniería de Prompts? Visita la página de aprendizaje continuado para encontrar más recursos sobre este tema.

¡Ve a la Lección 5, donde veremos técnicas avanzadas de prompting!

---

**Descargo de responsabilidad**:
