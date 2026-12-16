### P1
Classes let you bundle data and functionality together. When you create a new class, you create a new *type* of object. You can then make new *instances* of that type. Each class instance can have attributes attached to it to keep its state. Class instances can also have methods to change their state. The class of the instance defines these methods.

### P2
The scopes of all enclosing functions contain non-local names. These names are also non-global. Python searches these scopes first in the nearest enclosing scope.

### P3
When a class definition ends normally (through the end), Python creates a *class object*. This object is a wrapper around the contents of the namespace that the class definition created. The next section gives more information about class objects. Python then sets the original local scope again. This is the scope that was active just before the class definition started. Python binds the class object to the class name in the class definition header (:class:`!ClassName` in the example).

### P4
What occurs when you call a method? Above, the code called ``x.f()`` without an argument. But the function definition for :meth:`!f` specified an argument. What happened to the argument? Python raises an exception when you call a function without an argument that it requires. This is true even if the function does not use the argument...

### P5
Methods can refer to global names in the same way as ordinary functions. The global scope of a method is the module that contains its definition. (Python never uses a class as a global scope.) There are few good reasons to use global data in a method. But there are many correct uses of the global scope. For example, methods can use functions and modules that you import into the global scope. Methods can also use functions and classes that you define in the global scope. Usually, the class that contains the method is also defined in this global scope. The next section gives some good reasons for a method to refer to its own class.

### P6
Dynamic ordering is necessary because all cases of multiple inheritance have one or more diamond relationships. In a diamond relationship, the bottommost class can reach at least one of the parent classes through more than one path. For example, all classes inherit from :class:`object`. Thus, all cases of multiple inheritance give more than one path to reach :class:`object`. The dynamic algorithm prevents access to a base class more than once. To do this, it linearizes the search order. This search order has these properties:

- It keeps the left-to-right order that each class specifies.
- It calls each parent only once.
- It is monotonic. This means that you can subclass a class and not change the precedence order of its parents.

With these properties, you can design reliable and extensible classes with multiple inheritance. For more information, see https://www.python.org/download/releases/2.3/mro/.

### P7
:term:`Generators <generator>` are a simple and powerful tool to create iterators. You write them like regular functions. But they use the :keyword:`yield` statement when they return data. Each time you call :func:`next` on a generator, it continues from the point where it stopped. The generator remembers all the data values and the last statement that it executed. The example shows that it is very easy to create generators::

### P8
The generated sequence never includes the given end point. ``range(10)`` generates 10 values. These values are the legal indices for items of a sequence of length 10. The range can start at a different number. You can also specify a different increment, even a negative increment. Sometimes people call the increment the 'step'::

### P9
The :keyword:`continue` statement continues with the next iteration of the loop. This statement also comes from C::

### P10
You can add an ``if`` clause to a pattern. This clause is a "guard". If the guard is false, ``match`` tries the next case block. Value capture occurs before Python evaluates the guard::

### P11
A function definition connects the function name to the function object in the current symbol table. The interpreter recognizes the object that this name points to as a user-defined function. Other names can also point to the same function object. You can also use these names to access the function::

### P12
You can also call functions with :term:`keyword arguments <keyword argument>` in the form ``kwarg=value``. For example, the function that follows::

### P13
The third function ``kwd_only_args`` allows only keyword arguments. A ``*`` in the function definition shows this::

### P14
In the same way, dictionaries can give keyword arguments with the ``**``\ -operator::

### P15
Use blank lines to separate functions and classes. Also use blank lines to separate larger blocks of code in functions.

### P16
Return the zero-based index in the list of the first item with a value equal to *x*. If there is no such item, raise a :exc:`ValueError`.

### P17
If the expression is a tuple (for example, the ``(x, y)`` in the previous example), put it in parentheses. ::

### P18
The name of this operation is *sequence unpacking*. It works for all sequences on the right side. Sequence unpacking requires the same number of variables on the left side of the equals sign as there are elements in the sequence. Multiple assignment is only a combination of tuple packing and sequence unpacking.

### P19
To loop over a sequence in sorted order, use the :func:`sorted` function. This function returns a new sorted list and does not change the source. ::

### P20
Until now, the text only mentioned error messages. But if you tried the examples, you probably saw some. There are (at least) two different kinds of errors: *syntax errors* and *exceptions*.

### P21
A class in an :keyword:`except` clause is compatible with an exception in two cases. The class is the same class as the exception, or the class is a base class of the exception. The reverse is not true: an *except clause* that lists a derived class is not compatible with a base class. For example, the code that follows prints B, C, D in that order::

### P22
If you must find out if an exception was raised, but you do not intend to handle it, use a simpler form of the :keyword:`raise` statement. This form lets you raise the exception again::

### P23
If the :keyword:`!try` statement reaches a :keyword:`break`, :keyword:`continue` or :keyword:`return` statement, the :keyword:`!finally` clause executes. It executes just before the :keyword:`!break`, :keyword:`!continue` or :keyword:`!return` statement executes.

### P24
There are many ways to show the output of a program. You can print data in a form that humans can read. You can also write data to a file for future use. This chapter discusses some of these possibilities.

### P25
You can use the ``=`` specifier to expand an expression to three parts: the text of the expression, an equal sign, and the representation of the evaluated expression:

### P26
The first argument is a string that contains the filename. The second argument is another string. It contains a few characters that tell how you will use the file. *mode* can have these values:

- ``'r'`` when you only read the file
- ``'w'`` when you only write to the file (Python erases an existing file with the same name)
- ``'a'`` to open the file for appending (Python automatically adds all data that you write to the end of the file)
- ``'r+'`` to open the file for reading and writing.

The *mode* argument is optional. If you do not give it, Python uses ``'r'``.

### P27
Before you write other types of objects, convert them. Convert them to a string (in text mode) or to a bytes object (in binary mode)::

### P28
*pickle* is different from :ref:`JSON <tut-json>`. *pickle* is a protocol that can serialize Python objects of any complexity. Thus, it is specific to Python. You cannot use it to communicate with applications in other languages. It is also not secure by default. If you deserialize pickle data from a source that you do not trust, it can execute arbitrary code. This can occur if a skilled attacker made the data.

### P29
The user must treat this variable as read-only. Do not explicitly assign a value to it. If you do, you create an independent local variable with the same name. This local variable hides the built-in variable and its magic behavior.

### P30
To concatenate variables, or a variable and a literal, use ``+``::

### P31
If you need a different string, create a new string::

### P32
The :keyword:`while` loop executes while the condition (here: ``a < 10``) stays true. In Python, as in C, all non-zero integer values are true and zero is false. The condition can also be a string or list value, or any sequence. A sequence with a non-zero length is true. An empty sequence is false. The example uses a simple comparison as the test. The standard comparison operators have the same form as in C:

- ``<`` (less than)
- ``>`` (greater than)
- ``==`` (equal to)
- ``<=`` (less than or equal to)
- ``>=`` (greater than or equal to)
- ``!=`` (not equal to).

### P33
Each module has its own private namespace. All functions that the module defines use this namespace as the global namespace. Thus, the author of a module can use global variables in the module without accidental clashes with the global variables of a user. But if you know what you do, you can change the global variables of a module. Use the same notation that you use to refer to its functions, ``modname.itemname``.

### P34
When you import a module with the name :mod:`!spam`, the interpreter first searches for a built-in module with that name. :data:`sys.builtin_module_names` lists the names of these modules. If the interpreter does not find the module, it searches for a file with the name :file:`spam.py`. It searches in a list of directories that the variable :data:`sys.path` gives. :data:`sys.path` gets its initial value from these locations:

### P35
Python comes with a library of standard modules. A separate document, the Python Library Reference ("Library Reference" from now on), describes these modules. Some modules are built into the interpreter. These modules give access to operations that are not part of the core of the language but are built in. The reasons are efficiency or access to operating system primitives, such as system calls. The set of these modules is a configuration option. It also depends on the platform. For example, only Windows systems have the :mod:`winreg` module. One module needs special attention: :mod:`sys`. Every Python interpreter has this module built in. The variables ``sys.ps1`` and ``sys.ps2`` define the strings for the primary and secondary prompts::

### P36
Another variation is to import the function or variable that you want directly::

### P37
You can also write relative imports with the ``from module import name`` form of the import statement. These imports use leading dots to show the current and parent packages in the relative import. For example, from the :mod:`!surround` module, you can use::

### P38
You can run the script at the command line with ``python top.py --lines=5 alpha.txt beta.txt``. The script then sets ``args.lines`` to ``5`` and ``args.filenames`` to ``['alpha.txt', 'beta.txt']``.

### P39
One method to develop high quality software is to write tests for each function when you develop it. Then run those tests frequently during the development process.

### P40
The name of the module that creates and manages virtual environments is :mod:`venv`. :mod:`venv` usually installs the most recent version of Python that you have. If your system has many versions of Python, you can select a specific version. To do this, run ``python3`` or the version that you want.

### P41
``python -m pip freeze`` makes a similar list of the installed packages. But its output uses the format that ``python -m pip install`` expects. A common convention is to put this list in a ``requirements.txt`` file:

### P42
Before you post, check the list of :ref:`Frequently Asked Questions <faq-index>` (also called the FAQ). The FAQ answers many questions that people ask frequently. It can already contain the solution for your problem.
