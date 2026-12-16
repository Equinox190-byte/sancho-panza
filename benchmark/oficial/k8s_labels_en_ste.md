_Labels_ are key/value pairs that you attach to objects, such as Pods.
Use labels to specify identifying attributes of objects. These attributes must be meaningful and relevant to users. Labels do not directly give semantics to the core system. You can use labels to organize objects and to select subsets of objects. You can attach labels to objects when you create them. You can add and change labels at any time after that. Each object can have a set of key/value labels. Each key must be unique for a given object.

Labels make queries and watches efficient. Labels are ideal for use in UIs and CLIs. Record non-identifying information in annotations.

## Motivation

With labels, users can map their own organizational structures onto system objects. The connection between the labels and the objects is loose. Clients do not have to store these mappings.

Service deployments and batch processing pipelines often have many dimensions. Examples are:

- many partitions or deployments
- many release tracks
- many tiers
- many micro-services in each tier.

Management often needs operations that cross these dimensions. These operations break the encapsulation of strictly hierarchical representations. This is especially true for rigid hierarchies that the infrastructure sets, not the users.

Example labels:

* `"release" : "stable"`, `"release" : "canary"`
* `"environment" : "dev"`, `"environment" : "qa"`, `"environment" : "production"`
* `"tier" : "frontend"`, `"tier" : "backend"`, `"tier" : "cache"`
* `"partition" : "customerA"`, `"partition" : "customerB"`
* `"track" : "daily"`, `"track" : "weekly"`

These are examples of labels that people use frequently.
You can make your own conventions.
Remember that the label key must be unique for a given object.

## Syntax and character set

_Labels_ are key/value pairs. A valid label key has two segments: an optional prefix and a name. A slash (`/`) separates the two segments.

The name segment has these rules:

- The name segment is required.
- It must have 63 characters or fewer.
- It must start and end with an alphanumeric character (`[a-z0-9A-Z]`).
- Between these characters, it can contain dashes (`-`), underscores (`_`), dots (`.`), and alphanumerics.

The prefix is optional. If you specify the prefix, it must be a DNS subdomain. A DNS subdomain is a series of DNS labels that dots (`.`) separate. The prefix must have 253 characters or fewer in total. A slash (`/`) follows the prefix.

If you do not use a prefix, the system thinks that the label key is private to the user. Automated system components that add labels to end-user objects must specify a prefix. Examples of these components are `kube-scheduler`, `kube-controller-manager`, `kube-apiserver`, `kubectl`, and other third-party automation.

Kubernetes keeps the `kubernetes.io/` and `k8s.io/` prefixes for Kubernetes core components.

A valid label value:

* must have 63 characters or fewer (it can be empty),
* if it is not empty, must start and end with an alphanumeric character (`[a-z0-9A-Z]`),
* can contain dashes (`-`), underscores (`_`), dots (`.`), and alphanumerics between these characters.

For example, here is a manifest for a Pod that has two labels:
`environment: production` and `app: nginx`.

## Label selectors

Names and UIDs are unique. Labels are not unique. Usually, we expect many objects to have the same label or labels.

A client or user can use a _label selector_ to identify a set of objects.
The label selector is the core grouping primitive in Kubernetes.

At this time, the API supports two types of selectors: _equality-based_ and _set-based_.
A label selector can have many _requirements_. Commas separate the requirements.
If there are many requirements, the object must satisfy all of them. Thus the comma separator acts as a logical _AND_ (`&&`) operator.

The context sets the semantics of empty or unspecified selectors. API types that use selectors must document the validity and meaning of these selectors.

For some API types, such as ReplicaSets, the label selectors of two instances must not overlap in a namespace. If they overlap, the controller can see them as conflicting instructions. The controller then cannot find how many replicas must be present.

Equality-based and set-based conditions do not have a logical _OR_ (`||`) operator.
Make sure that your filter statements agree with this.

### _Equality-based_ requirement

_Equality-_ or _inequality-based_ requirements let you filter by label keys and values.
Matching objects must satisfy all of the specified label constraints. They can also have other labels.
You can use three kinds of operators: `=`,`==`,`!=`.
The first two operators mean _equality_. They are synonyms. The last operator means _inequality_.
For example:

The first example selects all resources with the key `environment` and the value `production`.
The second example selects two groups of resources:

- all resources with the key `tier` and a value that is not `frontend`
- all resources with no labels with the `tier` key.

You can filter for resources in `production` that are not `frontend`. To do this, use the comma operator: `environment=production,tier!=frontend`

Pods can use an equality-based label requirement to specify node selection criteria. For example, the sample Pod below selects nodes where the `accelerator` label exists and has the value `nvidia-tesla-p100`.

### _Set-based_ requirement

_Set-based_ label requirements let you filter keys against a set of values.
You can use three kinds of operators: `in`,`notin` and `exists` (only the key identifier).
For example:

- The first example selects all resources with the key `environment` and the value
  `production` or `qa`.
- The second example selects all resources with the key `tier` and values other
  than `frontend` and `backend`. It also selects all resources with no labels with the `tier` key.
- The third example selects all resources that have a label with the key `partition`.
  It does not check the values.
- The fourth example selects all resources that do not have a label with the key `partition`.
  It does not check the values.

Here too, the comma separator acts as an _AND_ operator. You can filter resources that have a `partition` key (with any value) and an `environment` that is not `qa`. To do this, use `partition,environment notin (qa)`.
The _set-based_ label selector is a general form of equality. For example,
`environment=production` is equivalent to `environment in (production)`.
The same is true for `!=` and `notin`.

You can mix _set-based_ requirements with _equality-based_ requirements.
For example: `partition in (customerA, customerB),environment!=qa`.

## API

### LIST and WATCH filtering

For **list** and **watch** operations, you can specify label selectors to filter the sets of objects that the API returns. Use a query parameter to specify the filter.
(For detailed information about watches in Kubernetes, read
efficient detection of changes).
You can use the two types of requirements. Here they show as they appear in a URL query string:

* _equality-based_ requirements: `?labelSelector=environment%3Dproduction,tier%3Dfrontend`
* _set-based_ requirements: `?labelSelector=environment+in+%28production%2Cqa%29%2Ctier+in+%28frontend%29`

You can use the two label selector styles to list or watch resources through a REST client.
For example, you can target `apiserver` with `kubectl` and use _equality-based_ requirements:

Or you can use _set-based_ requirements:

As the text said before, _set-based_ requirements are more expressive.
For example, they can apply the _OR_ operator to values:

Or they can restrict negative matching with the _notin_ operator:

### Set references in API objects

Some Kubernetes objects, such as `services`
and `replicationcontrollers`,
also use label selectors to specify sets of other resources, such as
pods.

#### Service and ReplicationController

A label selector defines the set of pods that a `service` targets.
A label selector also defines the population of pods that a `replicationcontroller` must manage.

You define the label selectors for these two objects in `json` or `yaml` files with maps.
These selectors support only _equality-based_ requirements:

or

This selector (in `json` or `yaml` format) is equivalent to
`component=redis` or `component in (redis)`.

#### Resources that support set-based requirements

Newer resources also support _set-based_ requirements. Examples are:

- `Job`
- `Deployment`
- `ReplicaSet`
- `DaemonSet`.

`matchLabels` is a map of `{key,value}` pairs. A single `{key,value}` in the
`matchLabels` map is equivalent to an element of `matchExpressions` with these values:

- The `key` field is "key".
- The `operator` is "In".
- The `values` array contains only "value".

`matchExpressions` is a list of pod selector requirements. Valid operators are
In, NotIn, Exists, and DoesNotExist. For In and NotIn, the set of values must not be empty. The system combines all of the requirements from `matchLabels` and `matchExpressions` with AND. An object must satisfy all of them to match.

#### Selecting sets of nodes

You can use labels to limit the set of nodes on which a pod can schedule. For more information, see the documentation on
node selection.
