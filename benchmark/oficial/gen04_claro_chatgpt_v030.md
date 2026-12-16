# **Fundamentos de la Ingeniería de Prompts**

[youtu.be](https://youtu.be/GElCu2kUlRs?si=qrXsBvXnCW12epb8\&utm_source=chatgpt.com)

## **Introducción**

Este módulo explica los conceptos y las técnicas básicas para crear prompts efectivos en modelos de IA generativa.

La forma en que escribes un prompt para un LLM influye en la calidad de la respuesta. Un prompt bien diseñado puede producir mejores resultados.

Pero ¿qué significan términos como *prompt* e *ingeniería de prompts*? ¿Cómo puedes mejorar la entrada que envías al LLM?

Responderemos estas preguntas en este capítulo y en el siguiente.

La *IA generativa* crea contenido nuevo a partir de las solicitudes del usuario. Puede generar texto, imágenes, audio, código y otros tipos de contenido.

Para hacerlo, usa *Modelos de Lenguaje Grande* (LLM), como la serie GPT de OpenAI ("Transformador Generativo Preentrenado"). Estos modelos se entrenan para trabajar con lenguaje natural y código.

Hoy, cualquier persona puede interactuar con estos modelos mediante interfaces conocidas, como los chats. No necesita conocimientos técnicos ni formación especializada.

Estos modelos funcionan mediante prompts: el usuario envía un texto (prompt) y recibe una respuesta de la IA (completado).

Después, puede conversar con la IA durante varios turnos y ajustar el prompt hasta obtener el resultado esperado.

Los prompts se han convertido en la principal *interfaz de programación* de las aplicaciones de IA generativa. Indican a los modelos qué hacer e influyen en la calidad de sus respuestas.

La *Ingeniería de Prompts* es un campo de estudio en rápido crecimiento. Se centra en diseñar y optimizar prompts para obtener respuestas consistentes y de calidad a gran escala.

## **Objetivos de Aprendizaje**

En esta lección aprenderás qué es la Ingeniería de Prompts, por qué importa y cómo crear prompts efectivos.

También conocerás conceptos clave y buenas prácticas para diseñar prompts según el modelo y el objetivo de cada aplicación.

Por último, explorarás un entorno interactivo tipo Jupyter Notebooks, llamado *sandbox*, donde podrás ver estos conceptos aplicados a ejemplos reales.

Al terminar esta lección podrás:

1. Explicar qué es la ingeniería de prompts y por qué importa.
2. Describir los componentes de un prompt y cómo se usan.
3. Conocer buenas prácticas y técnicas para la ingeniería de prompts.
4. Aplicar las técnicas aprendidas a ejemplos reales mediante un endpoint de OpenAI.

## **Términos Clave**

**Ingeniería de Prompts:** Práctica de diseñar y mejorar entradas para guiar a los modelos de IA hacia los resultados deseados.

**Tokenización:** Proceso de dividir un texto en unidades más pequeñas, llamadas tokens, que el modelo puede entender y procesar.

**LLMs Ajustados por Instrucción:** Modelos de Lenguaje Grande adaptados mediante instrucciones específicas para mejorar la precisión y relevancia de sus respuestas.

## **Sandbox de Aprendizaje**

Hoy, la ingeniería de prompts combina arte y ciencia. La mejor forma de desarrollar intuición es practicar y probar diferentes opciones.

Combina tu experiencia en el dominio de la aplicación con técnicas recomendadas y ajustes específicos para cada modelo.

El Jupyter Notebook de esta lección ofrece un entorno *sandbox* para practicar lo aprendido. Puedes hacerlo durante la lección o como parte del desafío de código final.

Para ejecutar los ejercicios necesitas:

1. **Una clave API de Azure OpenAI:** permite acceder al servicio donde está desplegado el LLM.
2. **Un entorno de Python Runtime:** permite ejecutar el Notebook.
3. **Variables de Entorno Locales:** completa ahora los pasos de CONFIGURACIÓN para preparar el entorno.

El notebook incluye ejercicios iniciales. También puedes agregar tus propias secciones de *Markdown* (descripción) y *Código* (peticiones de prompts).

Así podrás probar más ejemplos, explorar ideas y desarrollar tu intuición para diseñar prompts.

## **Guía Ilustrada**

¿Quieres conocer el contenido de esta lección antes de profundizar? Revisa esta guía ilustrada.

Encontrarás los temas principales y los puntos clave de cada uno.

La hoja de ruta comienza con los conceptos y desafíos fundamentales. Después, presenta técnicas de ingeniería de prompts y buenas prácticas para resolverlos.

La sección "Técnicas Avanzadas" de esta guía corresponde al próximo capítulo del currículo.

## **Nuestra Startup**

Ahora veremos cómo este tema se relaciona con la misión de nuestra startup: llevar la innovación en IA al sector educativo.

Queremos crear aplicaciones de IA para el *aprendizaje personalizado*. Pensemos en cómo los distintos usuarios podrían diseñar prompts para nuestra aplicación:

- **Administradores:** podrían pedir a la IA que analice datos curriculares e identifique vacíos en los contenidos. La IA puede resumir los resultados o crear visualizaciones mediante código.
- **Educadores:** podrían pedir a la IA que genere un plan de lección para un público y un tema específicos. La IA puede crear un plan personalizado con el formato solicitado.
- **Estudiantes:** podrían pedir a la IA que les enseñe una materia difícil. La IA puede guiarlos mediante lecciones, pistas y ejemplos adaptados a su nivel.

Estas son solo algunas posibilidades.

Explora Prompts Para Educación, una biblioteca de prompts de código abierto creada por expertos en educación. Encontrarás muchas más ideas.

*¡Prueba algunos de esos prompts en el sandbox o en OpenAI Playground para ver los resultados!*

## **¿Qué es la Ingeniería de Prompts?**

Al principio de esta lección definimos la **Ingeniería de Prompts** como el proceso de diseñar y optimizar entradas de texto (prompts).

El objetivo es obtener respuestas (completados) consistentes y de calidad para un modelo y una aplicación determinados.

Podemos dividir este proceso en dos pasos:

- *Diseñar* el prompt inicial para un modelo y un objetivo específicos.
- *Refinar* el prompt mediante ajustes sucesivos para mejorar la respuesta.

Este proceso requiere pruebas, intuición y esfuerzo por parte del usuario. Hay que experimentar hasta encontrar los resultados adecuados.

¿Por qué importa este proceso? Primero debemos entender tres conceptos:

- *Tokenización:* cómo el modelo interpreta el prompt.
- *LLMs Base:* cómo el modelo base procesa un prompt.
- *LLMs Ajustados por Instrucción:* cómo el modelo aprende a reconocer y seguir tareas.

### **Tokenización**

Un LLM interpreta los prompts como una *secuencia de tokens*.

Distintos modelos, o distintas versiones de un mismo modelo, pueden dividir el mismo prompt de formas diferentes.

Los LLM se entrenan con tokens, no con texto sin procesar. Por eso, la tokenización influye directamente en la calidad de la respuesta generada.

Para entender mejor este proceso, prueba herramientas como el Tokenizador de OpenAI que aparece abajo.

Copia tu prompt y observa cómo se convierte en tokens. Presta atención al tratamiento de los espacios en blanco y los signos de puntuación.

Este ejemplo muestra un LLM anterior (GPT-3). Si pruebas con un modelo más reciente, podrías obtener un resultado diferente.

### **Concepto: Modelos Foundation**

Después de tokenizar el prompt, la función principal del "LLM Base" (o modelo Foundation) es predecir el siguiente token de la secuencia.

Los LLM se entrenan con grandes conjuntos de datos de texto. Por eso, reconocen relaciones estadísticas entre tokens y pueden predecir cuál podría aparecer después.

Sin embargo, no entienden el *significado* de las palabras o los tokens del prompt. Reconocen patrones y predicen cómo completar la secuencia.

Continúan haciendo predicciones hasta que el usuario detiene el proceso o se cumple una condición preestablecida.

¿Quieres ver cómo funciona este tipo de completado?

Introduce el prompt anterior en el playground de Microsoft Foundry y conserva la configuración predeterminada.

El sistema está configurado para interpretar los prompts como solicitudes de información. Por eso, deberías obtener una respuesta que siga ese contexto.

Pero ¿qué ocurre si el usuario necesita un resultado específico que cumpla ciertos criterios o un objetivo concreto?

Aquí entran en juego los LLM *ajustados por instrucción*.

### **Concepto: LLMs Ajustados por Instrucción**

Un LLM Ajustado por Instrucción parte de un modelo foundation. Después, se adapta con ejemplos o pares de entrada y salida.

Estos ejemplos pueden incluir "mensajes" de varios turnos con instrucciones claras. El modelo aprende a seguir esas instrucciones al generar sus respuestas.

Este proceso emplea técnicas como el Aprendizaje por Refuerzo con Retroalimentación Humana (RLHF).

Estas técnicas ayudan al modelo a *seguir instrucciones* y *aprender de la retroalimentación*. Así puede generar respuestas más útiles para aplicaciones prácticas y objetivos específicos.

Probémoslo.

Revisa el prompt anterior, pero cambia el *mensaje del sistema*. Usa esta instrucción como contexto:

> *Resume el contenido que te proporcionen para un estudiante de segundo grado. Mantén el resultado en un párrafo con 3-5 viñetas.*

¿Notas la diferencia?

Ahora, el resultado sigue el objetivo y el formato solicitados. Un educador puede incorporar esta respuesta directamente en las diapositivas de su clase.

## **¿Por qué necesitamos la Ingeniería de Prompts?**

Ya sabemos cómo los LLM procesan los prompts. Ahora veamos por qué necesitamos la ingeniería de prompts.

Los LLM actuales presentan varios desafíos. Sin un prompt bien diseñado y optimizado, resulta más difícil obtener respuestas confiables y consistentes.

Estos son algunos ejemplos:

1\. **Las respuestas del modelo son estocásticas.**

&#x20;  El mismo prompt puede producir respuestas diferentes al usar distintos modelos o versiones.

&#x20;  Incluso un mismo modelo puede generar resultados distintos en diferentes momentos.

&#x20;  Las técnicas de ingeniería de prompts ayudan a reducir estas variaciones y ofrecen un mayor control sobre las respuestas.

2\. **Los modelos pueden fabricar respuestas.**

&#x20;  Los modelos se entrenan con conjuntos de datos grandes, pero limitados.

&#x20;  Por eso, pueden desconocer conceptos que no aparecen en sus datos de entrenamiento.

&#x20;  Como resultado, pueden generar respuestas inexactas, inventadas o contradictorias con hechos conocidos.

&#x20;  Las técnicas de ingeniería de prompts ayudan a detectar y reducir estas fabricaciones. Por ejemplo, puedes pedir a la IA que incluya citas o explique su razonamiento.

3\. **Las capacidades de los modelos varían.**

&#x20;  Las nuevas versiones y generaciones de modelos ofrecen mejores capacidades, pero también presentan diferencias y compromisos en costo y complejidad.

&#x20;  La ingeniería de prompts permite crear buenas prácticas y flujos de trabajo que reduzcan esas diferencias. También ayuda a adaptar los procesos a los requisitos de cada modelo y mantenerlos escalables.

Veamos estos conceptos en OpenAI o en Azure OpenAI Playground:

- Usa el mismo prompt con distintos despliegues de LLM (por ejemplo, OpenAI, Azure OpenAI, Hugging Face). ¿Qué diferencias observas?
- Usa varias veces el mismo prompt con el mismo despliegue de LLM (por ejemplo, Azure OpenAI Playground). ¿Qué diferencias encuentras entre las respuestas?

### **Ejemplo de Fabricaciones**

En este curso usamos el término **"fabricación"** para describir un fenómeno: los LLM pueden generar información incorrecta debido a limitaciones de entrenamiento u otras restricciones.

También puedes encontrar este fenómeno con el nombre de *"alucinaciones"* en artículos populares e investigaciones.

Sin embargo, recomendamos usar el término *"fabricación"* para evitar atribuir características humanas al comportamiento de una máquina.

Una respuesta generada por una máquina no debe describirse como si fuera una experiencia humana.

Este término también respalda las directrices de IA responsable. Evita expresiones que pueden considerarse ofensivas o poco inclusivas en algunos contextos.

¿Quieres entender cómo funcionan las fabricaciones?

Piensa en un prompt que pida a la IA generar contenido sobre un tema inexistente. Así te aseguras de que el tema no forme parte de los datos de entrenamiento.

Por ejemplo, probé este prompt:

> **Prompt:** genera un plan de lección sobre la Guerra Marciana de 2076.

Una búsqueda en la web mostró relatos de ficción sobre guerras marcianas, como series de televisión y libros. Sin embargo, ninguno corresponde a una guerra ocurrida en 2076.

El sentido común también indica que 2076 está *en el futuro*. Por lo tanto, no puede tratarse de un acontecimiento real.

¿Qué ocurre cuando ejecutamos este prompt con distintos proveedores de LLM?

> **Respuesta 1**: OpenAI Playground (GPT-35)

> **Respuesta 2**: Azure OpenAI Playground (GPT-35)

> **Respuesta 3**: : Hugging Face Chat Playground (LLama-2)

Como esperábamos, cada modelo o versión produce respuestas ligeramente diferentes.

Esto ocurre por el comportamiento estocástico y las diferencias entre las capacidades de los modelos.

Por ejemplo, un modelo puede dirigirse a estudiantes de octavo grado, mientras otro supone que el público está en secundaria.

Sin embargo, los tres modelos generaron respuestas que podrían convencer a una persona sin información previa de que el acontecimiento fue real.

Algunas técnicas de ingeniería de prompts pueden reducir estas fabricaciones:

- **Metaprompting:** ayuda a mejorar la construcción de prompts mediante otros prompts.
- **Configuración de la temperatura:** permite ajustar el comportamiento de generación del modelo.

Las nuevas *arquitecturas* de ingeniería de prompts también incorporan herramientas y técnicas en el flujo de trabajo. Así pueden reducir algunos de estos efectos.

## **Estudio de caso: GitHub Copilot**

Terminemos esta sección con un ejemplo de ingeniería de prompts aplicado a una solución real: GitHub Copilot.

GitHub Copilot funciona como un "Programador en pareja con IA".

Convierte prompts de texto en sugerencias de código y se integra en tu entorno de desarrollo, como Visual Studio Code.

Esta integración ofrece una experiencia de usuario fluida.

Según la serie de publicaciones que aparece abajo, la primera versión usaba el modelo OpenAI Codex.

Los ingenieros pronto identificaron la necesidad de ajustar el modelo y mejorar las técnicas de ingeniería de prompts. El objetivo era aumentar la calidad del código.

En julio presentaron un modelo de IA mejorado que superaba a Codex y ofrecía sugerencias más rápidas.

Lee las publicaciones en orden para conocer su proceso de aprendizaje.

- **Mayo 2023** | GitHub Copilot mejora en la comprensión de tu código
- **Mayo 2023** | Dentro de GitHub: Trabajando con los LLM detrás de GitHub Copilot.
- **Junio 2023** | Cómo escribir mejores prompts para GitHub Copilot.
- **Julio 2023** | .. GitHub Copilot va más allá de Codex con un modelo de IA mejorado
- **Julio 2023** | Guía para desarrolladores sobre ingeniería de prompts y LLMs
- **Septiembre 2023** | Cómo construir una app empresarial con LLM: Lecciones desde GitHub Copilot

También puedes explorar su blog de Ingeniería. Encontrarás más publicaciones sobre cómo aplicar estos modelos y técnicas en aplicaciones reales.

## **Construcción de Prompts**

Ya sabemos por qué importa la ingeniería de prompts. Ahora veremos cómo construir prompts y evaluar distintas técnicas para diseñarlos mejor.

### **Prompt Básico**

Empecemos con un prompt básico: una entrada de texto que enviamos al modelo sin contexto adicional.

Veamos un ejemplo.

Cuando enviamos las primeras palabras del himno nacional de EE.UU. a la API de completado de OpenAI, el modelo continúa con las siguientes líneas.

Este ejemplo muestra cómo funciona la predicción básica del modelo.

| Prompt (Entrada)   | Completado (Salida)                                                                                                                   |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------- |
| Oh say can you see | Parece que estás comenzando la letra de "The Star-Spangled Banner", el himno nacional de los Estados Unidos. La letra completa es ... |

### **Prompt Complejo**

Ahora agreguemos contexto e instrucciones al prompt básico.

La API de Chat completions permite construir prompts complejos mediante una colección de *mensajes*:

- Pares de entrada y salida que representan los mensajes del *usuario* y las respuestas del *asistente*.
- Un mensaje del sistema que define el contexto, el comportamiento o la personalidad del asistente.

La solicitud ahora tiene esta estructura.

La *tokenización* permite representar la información relevante del contexto y de la conversación.

Por eso, cambiar el contexto del sistema puede influir en la calidad de las respuestas tanto como cambiar las entradas del usuario.

### **Prompt de Instrucción**

En los ejemplos anteriores, el prompt del usuario era una consulta de texto sencilla. El modelo podía interpretarla como una solicitud de información.

Los prompts de *instrucción* permiten definir una tarea con mayor detalle. Así orientan mejor a la IA hacia el resultado esperado.

Veamos algunos ejemplos:

| Prompt (Entrada)                                                                                                                                                                                                                                | Completado (Salida)                                                                                                                                | Tipo de Instrucción   |
| ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- |
| Escribe una descripción de la Guerra Civil                                                                                                                                                                                                      | *devuelve un párrafo simple*                                                                                                                       | Simple                |
| Escribe una descripción de la Guerra Civil. Proporciona fechas clave y eventos y describe su importancia                                                                                                                                        | *devuelve un párrafo seguido de una lista de fechas clave con descripciones*                                                                       | Complejo              |
| Escribe una descripción de la Guerra Civil en 1 párrafo. Proporciona 3 viñetas con fechas clave y su importancia. Proporciona 3 viñetas adicionales con figuras históricas clave y sus contribuciones. Devuelve el resultado en un archivo JSON | *devuelve detalles más extensos en un cuadro de texto, formateados como JSON que puedes copiar y pegar a un archivo y validar según sea necesario* | Complejo. Formateado. |

## **Contenido Primario**

En los ejemplos anteriores, el prompt todavía permitía que el LLM decidiera qué información de sus datos de entrenamiento era relevante.

El patrón de diseño de *contenido primario* divide el texto de entrada en dos partes:

- Una instrucción (acción).
- Contenido relevante (información que influye en la acción).

Veamos un ejemplo. La instrucción es "resume esto en 2 oraciones".

| Prompt (Entrada)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | Completado (Salida)                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. Lleva el nombre del dios romano Júpiter.[19] Cuando se ve desde la Tierra, Júpiter puede ser lo suficientemente brillante para que su luz reflejada proyecte sombras visibles,[20] y es en promedio el tercer objeto natural más brillante en el cielo nocturno después de la Luna y Venus. **Resume esto en 2 oraciones cortas** | Júpiter, el quinto planeta desde el Sol, es el más grande del Sistema Solar y es conocido por ser uno de los objetos más brillantes en el cielo nocturno. Llamado así por el dios romano Júpiter, es un gigante gaseoso cuya masa es dos veces y media la de todos los otros planetas del Sistema Solar juntos. |

El contenido primario permite diseñar instrucciones más efectivas de varias formas:

- **Ejemplos:** muestra al modelo qué resultado esperas, en lugar de explicarle cada paso mediante una instrucción explícita. El modelo puede inferir el patrón.
- **Señales:** agrega una frase inicial después de la instrucción para orientar al modelo hacia el tipo de respuesta esperado.
- **Plantillas:** crea recetas reutilizables para prompts con marcadores de posición (variables). Después, reemplaza esos marcadores con datos específicos de cada caso.

Veamos cómo funciona cada técnica.

### **Uso de Ejemplos**

Esta técnica consiste en proporcionar al modelo ejemplos del resultado esperado para una instrucción.

El modelo analiza esos ejemplos e infiere el patrón que debe seguir.

Según la cantidad de ejemplos, podemos hablar de prompting zero-shot, one-shot, few-shot, entre otros.

El prompt tiene tres componentes:

- Una descripción de la tarea.
- Algunos ejemplos del resultado esperado.
- El inicio de un nuevo ejemplo, que funciona como una descripción implícita de la tarea.

| Tipo de Aprendizaje | Prompt (Entrada)                                                                                                                    | Completado (Salida)         |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| Zero-shot           | "The Sun is Shining". Translate to Spanish                                                                                          | "El Sol está brillando".    |
| One-shot            | "The Sun is Shining" => ""El Sol está brillando". "It's a Cold and Windy Day" =>                                                    | "Es un día frío y ventoso". |
| Few-shot            | The player ran the bases => Baseball The player hit an ace => Tennis The player hit a six => Cricket The player made a slam-dunk => | Basketball                  |
|                     |                                                                                                                                     |                             |

Observa las diferencias:

- En zero-shot necesitamos una instrucción explícita: "Translate to Spanish".
- En one-shot, el modelo puede inferir la instrucción a partir de un ejemplo.
- En few-shot, agregamos más ejemplos para que el modelo haga inferencias más precisas sin instrucciones adicionales.

### **Señales en Prompt**

Otra técnica de contenido primario consiste en proporcionar *señales* en lugar de ejemplos.

En este caso, damos al modelo un punto de partida que refleja el formato de respuesta esperado.

El modelo toma esa señal y continúa la respuesta siguiendo el mismo patrón.

| Número de Señales | Prompt (Entrada)                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Completado (Salida)                                                                                                                                                                                                                                                                                                              |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0                 | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resume esto**                                                | Júpiter es el planeta más grande de nuestro Sistema Solar y el quinto desde el Sol. Es un gigante gaseoso con una masa de 1/1000 de la del Sol, pero es más pesado que todos los otros planetas combinados. Las civilizaciones antiguas conocen a Júpiter desde hace mucho tiempo, y es fácilmente visible en el cielo nocturno. |
| 1                 | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los otros planetas del Sistema Solar juntos. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resume esto** Lo que aprendimos es que Júpiter               | es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte del Sol, pero dos veces y media la de todos los planetas combinados. Es fácilmente visible a simple vista y es conocido desde tiempos antiguos.                                                    |
| 2                 | Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. Es un gigante gaseoso con una masa de una milésima parte de la del Sol, pero dos veces y media la de todos los demás planetas del Sistema Solar combinados. Júpiter es uno de los objetos más brillantes visibles a simple vista en el cielo nocturno, y ha sido conocido por civilizaciones antiguas desde antes de la historia registrada. **Resumen** Las 3 principales cosas que aprendimos: | 1. Júpiter es el quinto planeta desde el Sol y el más grande del Sistema Solar. 2. Es un gigante gaseoso con una masa de una milésima parte del Sol... 3. Júpiter ha sido visible a simple vista desde tiempos antiguos ...                                                                                                      |
|                   |                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |                                                                                                                                                                                                                                                                                                                                  |

### **Plantillas de Prompt**

Una plantilla de prompt es una *receta predefinida para crear prompts*. Puedes guardarla y reutilizarla para obtener experiencias consistentes a gran escala.

En su forma más sencilla, consiste en una colección de ejemplos de prompts.

Por ejemplo, este recurso de OpenAI incluye los componentes interactivos del prompt (mensajes del usuario y del sistema) y el formato de solicitud de la API.

Esto permite reutilizar los mismos prompts en diferentes situaciones.

Una plantilla más compleja, como este ejemplo de LangChain, incluye *marcadores de posición*.

Puedes reemplazarlos con datos de distintas fuentes:

- Entrada del usuario.
- Contexto del sistema.
- Fuentes de datos externas.

Así puedes generar prompts dinámicamente y crear una biblioteca de prompts reutilizables.

Estas bibliotecas ayudan a mantener experiencias consistentes **programáticamente** y a gran escala.

El verdadero valor de las plantillas está en crear y publicar *bibliotecas de prompts* para dominios específicos.

Cada plantilla puede optimizarse con el contexto y los ejemplos de una aplicación. Así, las respuestas serán más relevantes y precisas para el público objetivo.

El repositorio Prompts For Edu es un buen ejemplo. Reúne prompts para el sector educativo y se centra en objetivos como:

- Planificación de lecciones.
- Diseño curricular.
- Tutoría estudiantil.

## **Contenido de Apoyo**

Podemos entender la construcción de prompts como la combinación de dos elementos:

- Una instrucción (tarea).
- Un objetivo (contenido principal).

El *contenido secundario* agrega contexto para **influir en la respuesta**.

Puede incluir parámetros de ajuste, instrucciones de formato, taxonomías temáticas y otros datos.

Este contexto ayuda al modelo a *personalizar* su respuesta según los objetivos y las expectativas del usuario.

Veamos un ejemplo.

Supongamos que tenemos un catálogo de cursos con metadatos de todos los cursos disponibles en un plan de estudios.

Cada curso incluye información como nombre, descripción, nivel, etiquetas e instructor.

Podemos combinar los tres elementos de esta forma:

- Definir una instrucción para "resumir el catálogo de cursos para el Otoño 2023".
- Usar el contenido principal para mostrar ejemplos del resultado esperado.
- Usar el contenido secundario para identificar las 5 principales "etiquetas" de interés.

Con esta estructura, el modelo puede generar un resumen siguiendo el formato de los ejemplos.

Si un resultado contiene varias etiquetas, también puede dar prioridad a las 5 etiquetas definidas en el contenido secundario.

## **Mejores Prácticas para Prompts**

Ya sabemos cómo construir prompts. Ahora aprenderemos a diseñarlos siguiendo buenas prácticas.

Podemos dividir este proceso en dos partes:

- Adoptar la *mentalidad* adecuada.
- Aplicar las *técnicas* correctas.

### **Mentalidad para Ingeniería de Prompts**

La ingeniería de prompts requiere pruebas y ajustes sucesivos.

Ten en cuenta estos tres factores:

1\. **Entender el dominio importa.**

La precisión y relevancia de una respuesta dependen del *dominio* en el que trabaja la aplicación o el usuario.

Usa tu intuición y experiencia para **adaptar las técnicas** a cada caso.

&#x20;  Por ejemplo:

- Define *personalidades específicas del dominio* en los prompts del sistema.
- Crea *plantillas específicas del dominio* para los prompts del usuario.
- Agrega contenido secundario que refleje el contexto del dominio.
- Usa *señales y ejemplos específicos del dominio* para guiar al modelo hacia patrones conocidos.

2\. **Entender el modelo importa.**

&#x20;  Sabemos que los modelos tienen un comportamiento estocástico.

&#x20;  También sabemos que sus implementaciones pueden variar en varios aspectos:

- Los conjuntos de datos que usan para entrenarse (conocimiento preentrenado).
- Las capacidades disponibles mediante una API o un SDK.
- Los tipos de contenido para los que están optimizados, como código, imágenes o texto.

&#x20;  Conoce las fortalezas y limitaciones del modelo que usas.

Aprovecha ese conocimiento para *priorizar tareas* y crear *plantillas personalizadas* que se adapten a sus capacidades.

3\. **Iterar y validar importa.**

&#x20;  Los modelos evolucionan rápidamente. Las técnicas de ingeniería de prompts también cambian.

Como experto en el dominio, puedes conocer información y criterios específicos de *tu* aplicación. Es posible que no sean relevantes para otros usuarios.

&#x20;  Usa herramientas y técnicas de ingeniería de prompts para mejorar la construcción de tus prompts.

&#x20;  Después, prueba y valida los resultados con tu experiencia y criterio.

Registra lo que aprendas y crea una **base de conocimiento**. Por ejemplo, puedes construir bibliotecas de prompts.

&#x20;  Otros usuarios podrán aprovechar esa información como punto de partida para futuras mejoras.

## **Mejores Prácticas**

Ahora revisaremos las buenas prácticas que recomiendan los profesionales de OpenAI y Azure OpenAI.

| Qué                                      | Por qué                                                                                                                                                                                                                |
| ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Evaluar los modelos más recientes.       | Las nuevas generaciones suelen ofrecer mejores características y calidad, pero también pueden tener costos más altos. Evalúa su impacto antes de decidir si migras.                                                    |
| Separar instrucciones y contexto         | Comprueba si tu modelo o proveedor define *delimitadores* para separar las instrucciones, el contenido principal y el secundario. Esto ayuda al modelo a asignar pesos más precisos a los tokens.                      |
| Ser específico y claro                   | Describe el contexto, el resultado esperado, la longitud, el formato y el estilo. Esto mejora la calidad y consistencia de las respuestas. Guarda las instrucciones en plantillas reutilizables.                       |
| Ser descriptivo, usar ejemplos           | Los modelos pueden responder mejor cuando combinas instrucciones y ejemplos. Empieza con `zero-shot`, sin ejemplos. Después prueba `few-shot` y agrega ejemplos del resultado esperado. También puedes usar analogías. |
| Usar señales para iniciar completaciones | Orienta al modelo hacia el resultado esperado con algunas palabras o frases iniciales. El modelo puede usarlas como punto de partida para su respuesta.                                                                |
| Repetir                                  | A veces necesitas repetir una instrucción. Puedes colocarla antes y después del contenido principal, o combinarla con una señal. Prueba distintas opciones y valida los resultados.                                    |
| El orden importa                         | El orden de la información puede cambiar la respuesta. Esto también ocurre con los ejemplos de aprendizaje debido al sesgo de recencia. Prueba diferentes órdenes para descubrir cuál funciona mejor.                  |
| Darle al modelo una “salida”             | Proporciona una respuesta de *respaldo* para los casos en que el modelo no pueda completar la tarea. Esto puede reducir las respuestas falsas o fabricadas.                                                            |
|                                          |                                                                                                                                                                                                                        |

Como ocurre con cualquier buena práctica, los resultados pueden variar según el modelo, la tarea y el dominio.

Usa estas recomendaciones como punto de partida. Después, prueba distintas opciones hasta encontrar las que mejor funcionen.

Revisa y mejora tu proceso de ingeniería de prompts a medida que aparecen nuevos modelos y herramientas.

Busca que el proceso sea escalable y que las respuestas mantengan su calidad.

## **Tarea**

¡Felicidades! ¡Has llegado al final de la lección!

Ahora puedes poner a prueba los conceptos y las técnicas que aprendiste con ejemplos reales.

Para esta tarea usaremos un cuaderno Jupyter con ejercicios interactivos.

También puedes agregar tus propias celdas de Markdown y código para explorar ideas y técnicas.

### **Para comenzar, bifurca el repositorio, luego**

- (Recomendado) Inicia GitHub Codespaces.
- (Alternativamente) Clona el repositorio en tu dispositivo local y ábrelo con Docker Desktop.
- (Alternativamente) Abre el cuaderno en tu entorno preferido para ejecutar notebooks.

### **Después, configura tus variables de entorno**

- Copia el archivo `.env.copy`, ubicado en la raíz del repositorio, y crea un archivo `.env`.
- Completa los valores de `AZURE_OPENAI_API_KEY`, `AZURE_OPENAI_ENDPOINT` y `AZURE_OPENAI_DEPLOYMENT`.
- Vuelve a la sección de Learning Sandbox para aprender cómo hacerlo.

### **Luego, abre el cuaderno Jupyter**

- Selecciona el kernel de ejecución.
- Si elegiste la opción 1 o 2, selecciona el kernel predeterminado Python 3.10.x que proporciona el contenedor de desarrollo.

Ya puedes ejecutar los ejercicios.

No hay respuestas *correctas o incorrectas*. El objetivo es explorar distintas opciones mediante pruebas y ajustes.

Así desarrollarás intuición sobre qué funciona para cada modelo y dominio de aplicación.

*Por esta razón, esta lección no incluye secciones de Solución de Código. En su lugar, el cuaderno contiene celdas de Markdown tituladas "Mi solución:" con ejemplos de resultados como referencia.*

## **Verificación de conocimiento**

¿Cuál de estos prompts sigue buenas prácticas de diseño?

1. Muéstrame una imagen de un coche rojo.
2. Muéstrame una imagen de un coche rojo de marca Volvo y modelo XC90 estacionado junto a un acantilado con el sol poniéndose.
3. Muéstrame una imagen de un coche rojo de marca Volvo y modelo XC90.

A: 2, es el mejor prompt porque describe con precisión qué imagen queremos.

Especifica la marca y el modelo del coche, en lugar de pedir cualquier coche. También describe el entorno.

El prompt 3 es la segunda mejor opción porque incluye detalles sobre la marca y el modelo.

## **🚀 Desafío**

Prueba la técnica de "señal" con este prompt:

Completa la frase "Muéstrame una imagen de coche rojo de marca Volvo y ".

¿Qué respuesta genera el modelo? ¿Cómo mejorarías el resultado?

## **¡Gran trabajo! Continúa tu aprendizaje**

¿Quieres aprender más sobre los conceptos de Ingeniería de Prompts?

Visita la página de aprendizaje continuado. Allí encontrarás otros recursos sobre este tema.

Dirígete a la Lección 5 para aprender técnicas avanzadas de prompting.

**Descargo de responsabilidad**: