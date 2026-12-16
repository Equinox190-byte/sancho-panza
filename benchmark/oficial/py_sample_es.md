### P1
Las clases proveen una forma de empaquetar datos y funcionalidad juntos. Al crear una nueva clase, se crea un nuevo *tipo* de objeto, permitiendo crear nuevas *instancias* de ese tipo. Cada instancia de clase puede tener atributos adjuntos para mantener su estado. Las instancias de clase también pueden tener métodos (definidos por su clase) para modificar su estado.

### P2
los alcances de cualquier función que encierra a otra, son inspeccionados a partir del alcance más cercano, contienen nombres no locales, pero también no globales

### P3
Cuando una definición de clase se finaliza normalmente (al llegar al final) se crea un *objeto clase*. Básicamente, este objeto envuelve los contenidos del espacio de nombres creado por la definición de la clase; aprenderemos más acerca de los objetos clase en la sección siguiente. El ámbito local original (el que tenía efecto justo antes de que ingrese la definición de la clase) es restablecido, y el objeto clase se asocia allí al nombre que se le puso a la clase en el encabezado de su definición (:class:`!ClassName` en el ejemplo).

### P4
¿Qué sucede exactamente cuando un método es llamado? Debés haber notado que ``x.f()`` fue llamado más arriba sin ningún argumento, a pesar de que la definición de función de :meth:`!f` especificaba un argumento. ¿Qué pasó con ese argumento? Seguramente Python lanza una excepción cuando una función que requiere un argumento es llamada sin ninguno, aún si el argumento no es utilizado...

### P5
Los métodos pueden hacer referencia a nombres globales de la misma manera que lo hacen las funciones comunes.  El ámbito global asociado a un método es el módulo que contiene su definición.  (Una clase nunca se usa como un ámbito global).  Si bien es raro encontrar una buena razón para usar datos globales en un método, hay muchos usos legítimos del ámbito global: por lo menos, las funciones y módulos importados en el ámbito global pueden usarse por los métodos, al igual que las funciones y clases definidas en él. Habitualmente, la clase que contiene el método está definida en este ámbito global, y en la siguiente sección veremos algunas buenas razones por las que un método querría hacer referencia a su propia clase.

### P6
El ordenamiento dinámico es necesario porque todos los casos de herencia múltiple exhiben una o más relaciones en diamante (cuando se puede llegar al menos a una de las clases base por distintos caminos desde la clase de más abajo).  Por ejemplo, todas las clases heredan de :class:`object`, por lo tanto cualquier caso de herencia múltiple provee más de un camino para llegar a :class:`object`.  Para que las clases base no sean accedidas más de una vez, el algoritmo dinámico hace lineal el orden de búsqueda de manera que se preserve el orden de izquierda a derecha especificado en cada clase, que se llame a cada clase base sólo una vez, y que sea monótona (lo cual significa que una clase puede tener clases derivadas sin afectar el orden de precedencia de sus clases bases).  En conjunto, estas propiedades hacen posible diseñar clases confiables y extensibles con herencia múltiple. Para más detalles mirá  https://www.python.org/download/releases/2.3/mro/.

### P7
:term:`Generators <generator>` son una herramienta simple y poderosa para crear iteradores. Están escritas como funciones regulares pero usan la palabra clave :keyword:`yield` siempre que quieran retornar datos. Cada vez que se llama a :func:`next`, el generador se reanuda donde lo dejó (recuerda todos los valores de datos y qué instrucción se ejecutó por última vez). Un ejemplo muestra que los generadores pueden ser trivialmente fáciles de crear:

### P8
El valor final dado nunca es parte de la secuencia; ``range(10)`` genera 10 valores, los índices correspondientes para los ítems de una secuencia de longitud 10. Es posible hacer que el rango empiece con otro número, o especificar un incremento diferente (incluso negativo; algunas veces se lo llama 'paso')::

### P9
La declaración :keyword:`continue`, también tomada de C, continua con la siguiente iteración del ciclo::

### P10
Podemos añadir una clausula ``if`` a un patrón, conocida como "guarda". Si la guarda es falsa, ``match`` pasa a intentar el siguiente bloque case. Obsérvese que la captura de valores sucede antes de que la guarda sea evaluada::

### P11
Una definición de función asocia el nombre de la función con el objeto de función en la tabla de símbolos actual. El intérprete reconoce el objeto al que apunta ese nombre como una función definida por el usuario. Otros nombres también pueden apuntar a ese mismo objeto de función y también se pueden usar para acceder a la función:

### P12
Las funciones también puede ser llamadas usando :term:`argumentos de palabras clave <keyword argument>` (o argumentos nombrados) de la forma ``kwarg=value``. Por ejemplo, la siguiente función::

### P13
La tercer función ``kwd_only_args`` solo permite parámetros con palabras clave, indicado por un ``*`` en la definición de la función::

### P14
Del mismo modo, los diccionarios pueden entregar argumentos nombrados con el operador ``**``::

### P15
Usar líneas en blanco para separar funciones y clases, y bloques grandes de código dentro de funciones.

### P16
Retorna el índice basado en cero del primer elemento cuyo valor sea igual a *x*. Lanza una excepción :exc:`ValueError` si no existe tal elemento.

### P17
Si la expresión es una tupla (como el ``(x, y)`` en el ejemplo anterior), debe estar entre paréntesis. ::

### P18
Esto se llama, apropiadamente, *desempaquetado de secuencias*, y funciona para cualquier secuencia en el lado derecho del igual. El desempaquetado de secuencias requiere que la cantidad de variables a la izquierda del signo igual sea el tamaño de la secuencia. Nótese que la asignación múltiple es en realidad sólo una combinación de empaquetado de tuplas y desempaquetado de secuencias.

### P19
Para iterar sobre una secuencia ordenada, se utiliza la función :func:`sorted` la cual retorna una nueva lista ordenada dejando a la original intacta. ::

### P20
Hasta ahora los mensajes de error apenas habían sido mencionados, pero si has probado los ejemplos anteriores probablemente hayas visto algunos.  Hay (al menos) dos tipos diferentes de errores: *errores de sintaxis* y *excepciones*.

### P21
Una clase en una cláusula :keyword:`except` es compatible con una excepción si es de la misma clase o de una clase derivada de la misma (pero no de la otra manera --- una *cláusula except* listando una clase derivada no es compatible con una clase base). Por ejemplo, el siguiente código imprimirá B, C y D, en ese orden::

### P22
Si es necesario determinar si una excepción fue lanzada pero sin intención de gestionarla, una versión simplificada de la instrucción :keyword:`raise` te permite relanzarla::

### P23
Si el bloque :keyword:`!try` llega a una sentencia :keyword:`break`, :keyword:`continue` o :keyword:`return`, la cláusula :keyword:`!finally` se ejecutará justo antes de la ejecución de dicha sentencia.

### P24
Hay diferentes métodos de presentar la salida de un programa; los datos pueden ser impresos de una forma legible por humanos, o escritos a un archivo para uso futuro. Este capítulo discutirá algunas de las posibilidades.

### P25
El especificador ``=`` puede utilizarse para expandir una expresión al texto de la expresión, un signo igual y, a continuación, la representación de la expresión evaluada:

### P26
El primer argumento es una cadena que contiene el nombre del fichero. El segundo argumento es otra cadena que contiene unos pocos caracteres describiendo la forma en que el fichero será usado. *mode* puede ser ``'r'`` cuando el fichero solo se leerá, ``'w'`` para solo escritura (un fichero existente con el mismo nombre se borrará) y ``'a'`` abre el fichero para agregar; cualquier dato que se escribe en el fichero se añade automáticamente al final. ``'r+'`` abre el fichero tanto para lectura como para escritura. El argumento *mode* es opcional; se asume que se usará ``'r'`` si se omite.

### P27
Otros tipos de objetos necesitan ser convertidos -- tanto a una cadena (en modo texto) o a un objeto de bytes (en modo binario) -- antes de escribirlos::

### P28
Contrariamente a :ref:`JSON <tut-json>`, *pickle* es un protocolo que permite la serialización de objetos Python arbitrariamente complejos. Como tal, es específico de Python y no se puede utilizar para comunicarse con aplicaciones escritas en otros lenguajes. También es inseguro de forma predeterminada: deserializar los datos de *pickle* procedentes de un origen que no es de confianza puede ejecutar código arbitrario, si los datos fueron creados por un atacante experto.

### P29
Esta variable debe ser tratada como de sólo lectura por el usuario. No le asignes explícitamente un valor; crearás una variable local independiente con el mismo nombre enmascarando la variable con el comportamiento mágico.

### P30
Si quieres concatenar variables o una variable y un literal, usa ``+``::

### P31
Si necesitas una cadena diferente, deberías crear una nueva::

### P32
El bucle :keyword:`while` se ejecuta mientras la condición (aquí: ``a < 10``) sea verdadera. En Python, como en C, cualquier valor entero que no sea cero es verdadero; cero es falso. La condición también puede ser una cadena de texto o una lista, de hecho, cualquier secuencia; cualquier cosa con una longitud distinta de cero es verdadera, las secuencias vacías son falsas. La prueba utilizada en el ejemplo es una comparación simple. Los operadores de comparación estándar se escriben igual que en C: ``<`` (menor que), ``>`` (mayor que), ``==`` (igual a), ``<=`` (menor que o igual a), ``>=`` (mayor que o igual a) y ``!=`` (distinto a).

### P33
Cada módulo tiene su propio espacio de nombres privado, que es utilizado como espacio de nombres global por todas las funciones definidas en el módulo. De este modo, el autor de un módulo puede utilizar variables globales en el módulo sin preocuparse por choques accidentales con las variables globales de un usuario. Por otro lado, si sabes lo que estás haciendo puedes tocar las variables globales de un módulo con la misma notación que se utiliza para referirse a sus funciones, ``modname.itemname``.

### P34
Cuando se importa un módulo llamado :mod:`!spam`, el intérprete busca primero por un módulo con ese nombre que esté integrado en el intérprete. Estos nombres de módulos están listados en :data:`sys.builtin_module_names`. Si no lo encuentra, entonces busca un archivo llamado :file:`spam.py` en una lista de directorios especificada por la variable :data:`sys.path`. :data:`sys.path` se inicializa con las siguientes ubicaciones:

### P35
Python viene con una biblioteca de módulos estándar, descrita en un documento separado, la Referencia de la Biblioteca de Python (de aquí en más, "Referencia de la Biblioteca"). Algunos módulos se integran en el intérprete; estos proveen acceso a operaciones que no son parte del núcleo del lenguaje pero que sin embargo están integrados, tanto por eficiencia como para proveer acceso a primitivas del sistema operativo, como llamadas al sistema. El conjunto de tales módulos es una opción de configuración que también depende de la plataforma subyacente. Por ejemplo, el módulo :mod:`winreg` sólo se provee en sistemas Windows. Un módulo en particular merece algo de atención: :mod:`sys`, el que está integrado en todos los intérpretes de Python. Las variables ``sys.ps1`` y ``sys.ps2`` definen las cadenas usadas como cursores primarios y secundarios::

### P36
Otra variación más es importar la función o variable deseadas directamente::

### P37
También puedes escribir imports relativos con la forma ``from module import name``. Estos imports usan puntos adelante para indicar los paquetes actuales o paquetes padres involucrados en el import relativo. En el ejemplo :mod:`!surround`, podrías hacer::

### P38
Cuando se ejecuta en la línea de comandos con ``python top.py --lines=5 alpha.txt beta.txt``, el *script* establece ``args.lines`` a ``5`` y ``args.filenames`` a ``['alpha.txt', 'beta.txt']``.

### P39
Una forma para desarrollar software de alta calidad consiste en escribir pruebas para cada función mientras se desarrolla y correr esas pruebas frecuentemente durante el proceso de desarrollo.

### P40
El script usado para crear y manejar entornos virtuales es :mod:`pyvenv`.  :mod:`pyvenv` normalmente instalará la versión mas reciente de Python que tengas disponible; el script también es instalado con un número de versión, con lo que si tienes múltiples versiones de Python en tu sistema puedes seleccionar una versión de Python específica ejecutando ``python3`` o la versión que desees.

### P41
``python -m pip freeze`` retorna una lista de paquetes instalados, pero el formato de salida es el requerido por ``python -m pip install``.  Una convención común es poner esta lista en un archivo ``requirements.txt``:

### P42
Antes de escribir, asegúrate de haber revisado la lista de :ref:`Frequently Asked Questions <faq-index>` (también llamado el *FAQ*). Muchas veces responde las preguntas que se hacen una y otra vez, y quizás contenga la solución a tu problema.

