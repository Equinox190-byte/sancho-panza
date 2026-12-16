### P1
Las clases empaquetan datos y funcionalidad juntos. Una clase nueva crea un nuevo *tipo* de objeto. Con ese tipo se pueden crear nuevas *instancias*. Cada instancia de clase puede tener atributos para guardar su estado. Las instancias de clase también pueden tener métodos (definidos por su clase) para cambiar su estado.

### P2
Los alcances de cualquier función que encierra a otra se revisan desde el alcance más cercano. Contienen nombres no locales, pero tampoco globales.

### P3
Cuando una definición de clase termina normalmente (al llegar al final), Python crea un *objeto clase*. Este objeto envuelve el contenido del espacio de nombres que creó la definición de la clase. En la sección siguiente veremos más sobre los objetos clase. Después, Python restablece el ámbito local original (el que tenía efecto justo antes de entrar en la definición de la clase). Allí asocia el objeto clase al nombre que tiene la clase en el encabezado de su definición (:class:`!ClassName` en el ejemplo).

### P4
¿Qué pasa exactamente cuando se llama a un método? Debés haber notado que más arriba se llamó a ``x.f()`` sin ningún argumento, aunque la definición de función de :meth:`!f` especificaba un argumento. ¿Qué pasó con ese argumento? Seguramente Python lanza una excepción cuando se llama sin argumentos a una función que requiere uno, aunque la función no use ese argumento...

### P5
Los métodos pueden hacer referencia a nombres globales igual que las funciones comunes. El ámbito global de un método es el módulo que contiene su definición. (Una clase nunca se usa como ámbito global). Es raro tener una buena razón para usar datos globales en un método. Pero el ámbito global tiene muchos usos legítimos. Por lo menos, los métodos pueden usar las funciones y módulos importados en el ámbito global, y también las funciones y clases definidas en él. Normalmente, la clase que contiene el método está definida en este ámbito global. En la siguiente sección veremos algunas buenas razones para que un método haga referencia a su propia clase.

### P6
El ordenamiento dinámico es necesario porque todos los casos de herencia múltiple tienen una o más relaciones en diamante. Hay una relación en diamante cuando hay distintos caminos desde la clase de más abajo hasta al menos una de las clases base. Por ejemplo, todas las clases heredan de :class:`object`. Por eso, cualquier caso de herencia múltiple tiene más de un camino hasta :class:`object`. Para que ninguna clase base se acceda más de una vez, el algoritmo dinámico hace lineal el orden de búsqueda. Ese orden cumple 3 propiedades:

- Conserva el orden de izquierda a derecha especificado en cada clase.
- Llama a cada clase base solo una vez.
- Es monótono: una clase puede tener clases derivadas sin cambiar el orden de precedencia de sus clases base.

Juntas, estas propiedades permiten diseñar clases confiables y extensibles con herencia múltiple. Para más detalles, mirá https://www.python.org/download/releases/2.3/mro/.

### P7
:term:`Generators <generator>` son una herramienta simple y poderosa para crear iteradores. Se escriben como funciones normales, pero usan la palabra clave :keyword:`yield` cada vez que quieren devolver datos. Cada vez que se llama a :func:`next`, el generador sigue donde quedó. El generador recuerda todos los valores de datos y qué instrucción ejecutó por última vez. Un ejemplo muestra que crear generadores puede ser trivialmente fácil:

### P8
El valor final nunca es parte de la secuencia. ``range(10)`` genera 10 valores: los índices de los ítems de una secuencia de longitud 10. El rango puede empezar con otro número o usar otro incremento (incluso negativo; a veces se llama 'paso')::

### P9
La declaración :keyword:`continue`, también tomada de C, pasa a la siguiente iteración del ciclo::

### P10
Podemos añadir una cláusula ``if`` a un patrón. Esa cláusula se llama "guarda". Si la guarda es falsa, ``match`` pasa a intentar el siguiente bloque case. La captura de valores ocurre antes de evaluar la guarda::

### P11
Una definición de función asocia el nombre de la función con el objeto de función en la tabla de símbolos actual. El intérprete reconoce el objeto al que apunta ese nombre como una función definida por el usuario. Otros nombres también pueden apuntar al mismo objeto de función. Esos nombres también sirven para acceder a la función:

### P12
Las funciones también se pueden llamar con :term:`argumentos de palabras clave <keyword argument>` (o argumentos nombrados) de la forma ``kwarg=value``. Por ejemplo, la siguiente función::

### P13
La tercera función, ``kwd_only_args``, solo permite parámetros con palabras clave. Un ``*`` en la definición de la función lo indica::

### P14
Del mismo modo, los diccionarios pueden entregar argumentos nombrados con el operador ``**``::

### P15
Usa líneas en blanco para separar funciones y clases, y bloques grandes de código dentro de funciones.

### P16
Devuelve el índice basado en cero del primer elemento cuyo valor es igual a *x*. Si no existe ese elemento, lanza una excepción :exc:`ValueError`.

### P17
Si la expresión es una tupla (como ``(x, y)`` en el ejemplo anterior), debe estar entre paréntesis. ::

### P18
Esto se llama, con razón, *desempaquetado de secuencias*. Funciona con cualquier secuencia a la derecha del signo igual. El desempaquetado de secuencias requiere que la cantidad de variables a la izquierda del signo igual sea igual al tamaño de la secuencia. La asignación múltiple es en realidad solo una combinación de empaquetado de tuplas y desempaquetado de secuencias.

### P19
Para iterar sobre una secuencia ordenada, usa la función :func:`sorted`. Esa función devuelve una nueva lista ordenada y deja la original intacta. ::

### P20
Hasta ahora apenas mencionamos los mensajes de error. Pero si probaste los ejemplos anteriores, probablemente viste algunos. Hay (al menos) dos tipos de errores: *errores de sintaxis* y *excepciones*.

### P21
Una clase en una cláusula :keyword:`except` es compatible con una excepción si la excepción es de esa misma clase o de una clase derivada de ella. Lo contrario no funciona: una *cláusula except* que lista una clase derivada no es compatible con una clase base. Por ejemplo, el siguiente código imprimirá B, C y D, en ese orden::

### P22
Si necesitas saber si se lanzó una excepción, pero no quieres gestionarla, una versión simple de la instrucción :keyword:`raise` te permite relanzarla::

### P23
Si el bloque :keyword:`!try` llega a una sentencia :keyword:`break`, :keyword:`continue` o :keyword:`return`, la cláusula :keyword:`!finally` se ejecuta justo antes de esa sentencia.

### P24
Hay varias formas de presentar la salida de un programa. Los datos se pueden imprimir de forma legible para humanos o escribir en un archivo para usarlos después. Este capítulo explica algunas de las opciones.

### P25
El especificador ``=`` puede expandir una expresión al texto de la expresión, un signo igual y, después, la representación de la expresión evaluada:

### P26
El primer argumento es una cadena con el nombre del fichero. El segundo argumento es otra cadena con unos pocos caracteres que describen cómo se usará el fichero. *mode* puede ser:

- ``'r'`` cuando el fichero solo se leerá.
- ``'w'`` para solo escritura. Si ya existe un fichero con el mismo nombre, se borra.
- ``'a'`` abre el fichero para agregar. Cualquier dato que se escribe en el fichero se añade automáticamente al final.
- ``'r+'`` abre el fichero para lectura y escritura.

El argumento *mode* es opcional. Si se omite, se usa ``'r'``.

### P27
Otros tipos de objetos se deben convertir antes de escribirlos: a una cadena (en modo texto) o a un objeto de bytes (en modo binario)::

### P28
A diferencia de :ref:`JSON <tut-json>`, *pickle* es un protocolo que permite serializar objetos Python de complejidad arbitraria. Por eso, es específico de Python y no sirve para comunicarse con aplicaciones escritas en otros lenguajes. Además, es inseguro por defecto. Deserializar datos de *pickle* de un origen que no es de confianza puede ejecutar código arbitrario, si un atacante experto creó esos datos.

### P29
El usuario debe tratar esta variable como de solo lectura. No le asignes un valor de forma explícita. Si lo haces, crearás una variable local independiente con el mismo nombre. Esa variable local enmascara a la variable con el comportamiento mágico.

### P30
Si quieres concatenar variables, o una variable y un literal, usa ``+``::

### P31
Si necesitas una cadena diferente, deberías crear una nueva::

### P32
El bucle :keyword:`while` se ejecuta mientras la condición (aquí: ``a < 10``) sea verdadera. En Python, como en C, cualquier valor entero distinto de cero es verdadero; cero es falso. La condición también puede ser una cadena de texto o una lista; de hecho, cualquier secuencia. Cualquier cosa con longitud distinta de cero es verdadera; las secuencias vacías son falsas. La prueba del ejemplo es una comparación simple. Los operadores de comparación estándar se escriben igual que en C: ``<`` (menor que), ``>`` (mayor que), ``==`` (igual a), ``<=`` (menor que o igual a), ``>=`` (mayor que o igual a) y ``!=`` (distinto a).

### P33
Cada módulo tiene su propio espacio de nombres privado. Todas las funciones definidas en el módulo lo usan como espacio de nombres global. Así, el autor de un módulo puede usar variables globales en el módulo sin preocuparse por choques accidentales con las variables globales de un usuario. Por otro lado, si sabes lo que haces, puedes tocar las variables globales de un módulo con la misma notación que usas para sus funciones: ``modname.itemname``.

### P34
Cuando se importa un módulo llamado :mod:`!spam`, el intérprete primero busca un módulo integrado en el intérprete con ese nombre. Estos nombres de módulos están listados en :data:`sys.builtin_module_names`. Si no lo encuentra, busca un archivo llamado :file:`spam.py` en una lista de directorios que indica la variable :data:`sys.path`. :data:`sys.path` se inicializa con estas ubicaciones:

### P35
Python trae una biblioteca de módulos estándar. Un documento aparte la describe: la Referencia de la Biblioteca de Python (desde aquí, "Referencia de la Biblioteca"). Algunos módulos están integrados en el intérprete. Estos módulos dan acceso a operaciones que no son parte del núcleo del lenguaje, pero que igual están integradas, por eficiencia o para dar acceso a primitivas del sistema operativo, como llamadas al sistema. El conjunto de esos módulos es una opción de configuración que también depende de la plataforma subyacente. Por ejemplo, el módulo :mod:`winreg` solo existe en sistemas Windows. Un módulo merece atención: :mod:`sys`, que está integrado en todos los intérpretes de Python. Las variables ``sys.ps1`` y ``sys.ps2`` definen las cadenas que se usan como cursores primarios y secundarios::

### P36
Otra variante es importar directamente la función o variable que quieres::

### P37
También puedes escribir imports relativos con la forma ``from module import name``. Estos imports usan puntos al inicio para indicar los paquetes actuales o los paquetes padres del import relativo. En el ejemplo :mod:`!surround`, podrías hacer::

### P38
Si ejecutas ``python top.py --lines=5 alpha.txt beta.txt`` en la línea de comandos, el *script* asigna ``5`` a ``args.lines`` y ``['alpha.txt', 'beta.txt']`` a ``args.filenames``.

### P39
Una forma de desarrollar software de alta calidad es escribir pruebas para cada función mientras la desarrollas, y correr esas pruebas con frecuencia durante el desarrollo.

### P40
El script para crear y manejar entornos virtuales es :mod:`pyvenv`. :mod:`pyvenv` normalmente instalará la versión más reciente de Python que tengas. El script también se instala con un número de versión. Así, si tienes varias versiones de Python en tu sistema, puedes elegir una versión específica: ejecuta ``python3`` o la versión que quieras.

### P41
``python -m pip freeze`` devuelve una lista de paquetes instalados, pero con el formato de salida que requiere ``python -m pip install``. Una convención común es poner esta lista en un archivo ``requirements.txt``:

### P42
Antes de escribir, revisa la lista de :ref:`Frequently Asked Questions <faq-index>` (también llamada *FAQ*). Muchas veces responde las preguntas que se hacen una y otra vez, y quizás tenga la solución a tu problema.
