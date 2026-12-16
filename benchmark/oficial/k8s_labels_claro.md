Las _etiquetas_ son pares clave/valor que asocias a los objetos, como los pods.
Las etiquetas sirven para identificar atributos de los objetos que son relevantes y significativos para los usuarios, pero que no tienen significado para el sistema principal.
Puedes usar las etiquetas para organizar y seleccionar subconjuntos de objetos. Puedes asociar etiquetas a los objetos al crearlos. Después puedes cambiarlas o agregar nuevas.
Cada objeto puede tener un conjunto de etiquetas clave/valor. Cada clave debe ser única dentro de un mismo objeto.

Las etiquetas permiten consultar y monitorear los objetos de forma más eficiente. Son ideales para usar en UIs y CLIs. Registra el resto de la información no identificadora con anotaciones.

## Motivación

Con las etiquetas, los usuarios mapean sus estructuras organizacionales en los propios objetos, sin acoplamiento. Los clientes no tienen que guardar estos mapeos.

Los despliegues de servicios y los procesos por lotes suelen requerir gestionar entidades multidimensionales (por ejemplo, varias particiones o despliegues, varias entregas, varias capas, varios microservicios por capa). Esa gestión a menudo requiere operaciones horizontales. Esas operaciones rompen la encapsulación de las representaciones estrictamente jerárquicas, en especial las jerarquías rígidas que define la infraestructura y no los usuarios.

Ejemplos de etiquetas:

   * `"release" : "stable"`, `"release" : "canary"`
   * `"environment" : "dev"`, `"environment" : "qa"`, `"environment" : "production"`
   * `"tier" : "frontend"`, `"tier" : "backend"`, `"tier" : "cache"`
   * `"partition" : "customerA"`, `"partition" : "customerB"`
   * `"track" : "daily"`, `"track" : "weekly"`

Estos son solo algunos ejemplos de etiquetas comunes. Puedes definir tus propias normas. Recuerda: la clave de cada etiqueta debe ser única dentro de cada objeto.

## Sintaxis y conjunto de caracteres

Las _etiquetas_ son pares clave/valor. Una clave de etiqueta válida tiene 2 partes: un prefijo opcional y un nombre, separados por una barra (`/`).

El nombre es obligatorio. Debe tener 63 caracteres o menos. Debe empezar y terminar con un carácter alfanumérico (`[a-z0-9A-Z]`). En medio puede tener guiones (`-`), guiones bajos (`_`), puntos (`.`) y cualquier carácter alfanumérico.

El prefijo es opcional. Si lo indicas, debe ser un subdominio DNS: una serie de etiquetas DNS separadas por puntos (`.`), de 253 caracteres o menos en total, seguida de una barra (`/`).

Si omites el prefijo, la clave de la etiqueta se considera privada para el usuario. Los componentes automatizados del sistema (por ejemplo, `kube-scheduler`, `kube-controller-manager`, `kube-apiserver`, `kubectl` u otros de terceros) que agregan etiquetas a los objetos de usuario deben indicar un prefijo.

Los prefijos `kubernetes.io/` y `k8s.io/` están reservados para el sistema de Kubernetes.

Un valor de etiqueta válido debe tener 63 caracteres o menos. Debe empezar y terminar con un carácter alfanumérico (`[a-z0-9A-Z]`). En medio puede tener guiones (`-`), guiones bajos (`_`), puntos (`.`) y cualquier carácter alfanumérico.

## Selectores de etiquetas

A diferencia de los nombres y los UIDs, las etiquetas no garantizan unicidad. En general, se espera que muchos objetos tengan la(s) misma(s) etiqueta(s).

Con un _selector de etiqueta_, el cliente/usuario puede identificar un conjunto de objetos. El selector de etiqueta es la primitiva principal de agrupación en Kubernetes.

Hoy la API admite 2 tipos de selectores: _basados en igualdad_ y _basados en conjunto_.
Un selector de etiqueta puede tener varios _requisitos_ separados por comas. Si hay varios requisitos, el objeto debe cumplirlos todos. Por eso las comas actúan como operadores lógicos _AND_ (`&&`).

El significado de un selector vacío o no especificado depende del contexto. Los tipos de la API que usan selectores deberían documentar su propia validación y significado.

En algunos tipos de la API, como los ReplicaSets, los selectores de etiqueta de 2 instancias no deben superponerse dentro del mismo espacio de nombres. Si se superponen, el controlador puede verlos como un conflicto y no poder decidir cuántas réplicas debería haber al final.

### Requisito _basado en Igualdad_

Los requisitos basados en _Igualdad_ o _Desigualdad_ permiten filtrar por claves y valores de etiqueta. Los objetos que coinciden deben cumplir todas las etiquetas indicadas, aunque también pueden tener otras etiquetas.
Se permiten 3 operadores: `=`,`==`,`!=`. Los 2 primeros representan la _igualdad_ (son sinónimos). El último representa la _desigualdad_. Por ejemplo:

El primero selecciona todos los recursos con clave igual a `environment` y valor igual a `production`.
El último selecciona todos los recursos con clave igual a `tier` y valor distinto de `frontend`. También selecciona todos los recursos que no tienen etiquetas con la clave `tier`.
Para filtrar los recursos de `production` que excluyen `frontend`, podrías usar comas: `environment=production,tier!=frontend`

Un caso de uso de los requisitos basados en igualdad: los Pods pueden indicar criterios de selección de nodo. Por ejemplo, el Pod de abajo selecciona los nodos con la etiqueta "`accelerator=nvidia-tesla-p100`".

### Requisito _basado en Conjunto_

Los requisitos de etiqueta basados en _Conjuntos_ permiten filtrar claves según un conjunto de valores. Puedes usar 3 operadores: `in`,`notin` y `exists` (solo el identificador de la clave). Por ejemplo:

El primer ejemplo selecciona todos los recursos con clave igual a `environment` y valor igual a `production` o `qa`.
El segundo ejemplo selecciona todos los recursos con clave igual a `tier` y valores distintos de `frontend` y `backend`. También selecciona todos los recursos que no tienen etiquetas con la clave `tier`.
El tercer ejemplo selecciona todos los recursos que tienen una etiqueta con la clave `partition`. No revisa los valores.
El cuarto ejemplo selecciona todos los recursos que no tienen una etiqueta con la clave `partition`. No revisa los valores.
Igual que antes, la coma actúa como operador _AND_. Así, para filtrar recursos con clave `partition` (con cualquier valor) y con `environment` distinto de `qa`, usa `partition,environment notin (qa)`.
El selector _basado en conjunto_ es una forma general de igualdad, porque `environment=production` equivale a `environment in (production)`. Lo mismo vale para `!=` y `notin`.

Puedes combinar requisitos _basados en conjunto_ con requisitos _basados en igualdad_. Por ejemplo: `partition in (customerA, customerB),environment!=qa`.

## API

### Filtro con LIST y WATCH

Las operaciones LIST y WATCH pueden indicar selectores de etiqueta con un parámetro de consulta para filtrar los objetos que devuelven. Se permiten los 2 tipos de requisitos (aquí aparecen como en la cadena de consulta de la URL):

  * requisitos _basados en igualdad_: `?labelSelector=environment%3Dproduction,tier%3Dfrontend`
  * requisitos _basados en conjunto_: `?labelSelector=environment+in+%28production%2Cqa%29%2Ctier+in+%28frontend%29`

Puedes usar los 2 estilos de selección de etiquetas para listar u observar recursos con un cliente REST. Por ejemplo, para buscar `apiserver` con `kubectl` con el estilo _basado en igualdad_, ejecuta:

o con requisitos _basados en conjunto_:

Como ya vimos, los requisitos _basados en conjunto_ son más expresivos. Por ejemplo, puedes aplicar el operador _OR_ sobre valores:

o limitar la coincidencia negativa con el operador _notin_:

### Establecer referencias en los objetos de la API

Algunos objetos de Kubernetes, como los `services` y los `replicationcontrollers`, también usan selectores de etiqueta para referirse a otros conjuntos de objetos, como los pods.

#### Service y ReplicationController

Un selector de etiqueta define el conjunto de pods que expone un `service`. Del mismo modo, un selector de etiqueta define el conjunto de pods que un `replicationcontroller` debería gestionar.

Los selectores de etiqueta de ambos objetos se definen en archivos `json` o `yaml` con mapas. Solo se permiten selectores _basados en igualdad_:

o

este selector (en formato `json` o `yaml`, respectivamente) equivale a `component=redis` o `component in (redis)`.

#### Recursos que admiten requisitos basados en conjunto

Algunos recursos más recientes, como `Job`, `Deployment`, `Replica Set` y `Daemon Set`, sí admiten requisitos _basados en conjunto_.

`matchLabels` es un mapa de pares `{key,value}`. Un solo par `{key,value}` en el mapa `matchLabels` equivale a un elemento en `matchExpressions` donde el campo `key` es "key", el `operator` es "In" y la matriz `values` contiene solo "value". `matchExpressions` es una lista de requisitos de selección de pod. Los operadores permitidos son In, NotIn, Exists y DoesNotExist. Con In y NotIn, el conjunto de valores no puede estar vacío. Todos los requisitos de `matchLabels` y de `matchExpressions` se combinan con el operador AND: el objeto debe cumplirlos todos.

#### Seleccionar conjuntos de objetos

Un caso de uso de la selección por etiquetas es limitar los nodos donde se puede desplegar un pod.
Para más información, consulta la documentación sobre selección de nodo.
