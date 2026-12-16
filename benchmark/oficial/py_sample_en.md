### P1
Classes provide a means of bundling data and functionality together.  Creating a new class creates a new *type* of object, allowing new *instances* of that type to be made.  Each class instance can have attributes attached to it for maintaining its state.  Class instances can also have methods (defined by its class) for modifying its state.

### P2
the scopes of any enclosing functions, which are searched starting with the nearest enclosing scope, contain non-local, but also non-global names

### P3
When a class definition is left normally (via the end), a *class object* is created.  This is basically a wrapper around the contents of the namespace created by the class definition; we'll learn more about class objects in the next section.  The original local scope (the one in effect just before the class definition was entered) is reinstated, and the class object is bound here to the class name given in the class definition header (:class:`!ClassName` in the example).

### P4
What exactly happens when a method is called?  You may have noticed that ``x.f()`` was called without an argument above, even though the function definition for :meth:`!f` specified an argument.  What happened to the argument? Surely Python raises an exception when a function that requires an argument is called without any --- even if the argument isn't actually used...

### P5
Methods may reference global names in the same way as ordinary functions.  The global scope associated with a method is the module containing its definition.  (A class is never used as a global scope.)  While one rarely encounters a good reason for using global data in a method, there are many legitimate uses of the global scope: for one thing, functions and modules imported into the global scope can be used by methods, as well as functions and classes defined in it.  Usually, the class containing the method is itself defined in this global scope, and in the next section we'll find some good reasons why a method would want to reference its own class.

### P6
Dynamic ordering is necessary because all cases of multiple inheritance exhibit one or more diamond relationships (where at least one of the parent classes can be accessed through multiple paths from the bottommost class).  For example, all classes inherit from :class:`object`, so any case of multiple inheritance provides more than one path to reach :class:`object`.  To keep the base classes from being accessed more than once, the dynamic algorithm linearizes the search order in a way that preserves the left-to-right ordering specified in each class, that calls each parent only once, and that is monotonic (meaning that a class can be subclassed without affecting the precedence order of its parents). Taken together, these properties make it possible to design reliable and extensible classes with multiple inheritance.  For more detail, see https://www.python.org/download/releases/2.3/mro/.

### P7
:term:`Generators <generator>` are a simple and powerful tool for creating iterators.  They are written like regular functions but use the :keyword:`yield` statement whenever they want to return data.  Each time :func:`next` is called on it, the generator resumes where it left off (it remembers all the data values and which statement was last executed).  An example shows that generators can be trivially easy to create::

### P8
The given end point is never part of the generated sequence; ``range(10)`` generates 10 values, the legal indices for items of a sequence of length 10.  It is possible to let the range start at another number, or to specify a different increment (even negative; sometimes this is called the 'step')::

### P9
The :keyword:`continue` statement, also borrowed from C, continues with the next iteration of the loop::

### P10
We can add an ``if`` clause to a pattern, known as a "guard".  If the guard is false, ``match`` goes on to try the next case block.  Note that value capture happens before the guard is evaluated::

### P11
A function definition associates the function name with the function object in the current symbol table.  The interpreter recognizes the object pointed to by that name as a user-defined function.  Other names can also point to that same function object and can also be used to access the function::

### P12
Functions can also be called using :term:`keyword arguments <keyword argument>` of the form ``kwarg=value``.  For instance, the following function::

### P13
The third function ``kwd_only_args`` only allows keyword arguments as indicated by a ``*`` in the function definition::

### P14
In the same fashion, dictionaries can deliver keyword arguments with the ``**``\ -operator::

### P15
Use blank lines to separate functions and classes, and larger blocks of code inside functions.

### P16
Return zero-based index in the list of the first item whose value is equal to *x*. Raises a :exc:`ValueError` if there is no such item.

### P17
If the expression is a tuple (e.g. the ``(x, y)`` in the previous example), it must be parenthesized. ::

### P18
This is called, appropriately enough, *sequence unpacking* and works for any sequence on the right-hand side.  Sequence unpacking requires that there are as many variables on the left side of the equals sign as there are elements in the sequence.  Note that multiple assignment is really just a combination of tuple packing and sequence unpacking.

### P19
To loop over a sequence in sorted order, use the :func:`sorted` function which returns a new sorted list while leaving the source unaltered. ::

### P20
Until now error messages haven't been more than mentioned, but if you have tried out the examples you have probably seen some.  There are (at least) two distinguishable kinds of errors: *syntax errors* and *exceptions*.

### P21
A class in an :keyword:`except` clause is compatible with an exception if it is the same class or a base class thereof (but not the other way around --- an *except clause* listing a derived class is not compatible with a base class). For example, the following code will print B, C, D in that order::

### P22
If you need to determine whether an exception was raised but don't intend to handle it, a simpler form of the :keyword:`raise` statement allows you to re-raise the exception::

### P23
If the :keyword:`!try` statement reaches a :keyword:`break`, :keyword:`continue` or :keyword:`return` statement, the :keyword:`!finally` clause will execute just prior to the :keyword:`!break`, :keyword:`!continue` or :keyword:`!return` statement's execution.

### P24
There are several ways to present the output of a program; data can be printed in a human-readable form, or written to a file for future use. This chapter will discuss some of the possibilities.

### P25
The ``=`` specifier can be used to expand an expression to the text of the expression, an equal sign, then the representation of the evaluated expression:

### P26
The first argument is a string containing the filename.  The second argument is another string containing a few characters describing the way in which the file will be used.  *mode* can be ``'r'`` when the file will only be read, ``'w'`` for only writing (an existing file with the same name will be erased), and ``'a'`` opens the file for appending; any data written to the file is automatically added to the end.  ``'r+'`` opens the file for both reading and writing. The *mode* argument is optional; ``'r'`` will be assumed if it's omitted.

### P27
Other types of objects need to be converted -- either to a string (in text mode) or a bytes object (in binary mode) -- before writing them::

### P28
Contrary to :ref:`JSON <tut-json>`, *pickle* is a protocol which allows the serialization of arbitrarily complex Python objects.  As such, it is specific to Python and cannot be used to communicate with applications written in other languages.  It is also insecure by default: deserializing pickle data coming from an untrusted source can execute arbitrary code, if the data was crafted by a skilled attacker.

### P29
This variable should be treated as read-only by the user.  Don't explicitly assign a value to it --- you would create an independent local variable with the same name masking the built-in variable with its magic behavior.

### P30
If you want to concatenate variables or a variable and a literal, use ``+``::

### P31
If you need a different string, you should create a new one::

### P32
The :keyword:`while` loop executes as long as the condition (here: ``a < 10``) remains true.  In Python, like in C, any non-zero integer value is true; zero is false.  The condition may also be a string or list value, in fact any sequence; anything with a non-zero length is true, empty sequences are false.  The test used in the example is a simple comparison.  The standard comparison operators are written the same as in C: ``<`` (less than), ``>`` (greater than), ``==`` (equal to), ``<=`` (less than or equal to), ``>=`` (greater than or equal to) and ``!=`` (not equal to).

### P33
Each module has its own private namespace, which is used as the global namespace by all functions defined in the module. Thus, the author of a module can use global variables in the module without worrying about accidental clashes with a user's global variables. On the other hand, if you know what you are doing you can touch a module's global variables with the same notation used to refer to its functions, ``modname.itemname``.

### P34
When a module named :mod:`!spam` is imported, the interpreter first searches for a built-in module with that name. These module names are listed in :data:`sys.builtin_module_names`. If not found, it then searches for a file named :file:`spam.py` in a list of directories given by the variable :data:`sys.path`.  :data:`sys.path` is initialized from these locations:

### P35
Python comes with a library of standard modules, described in a separate document, the Python Library Reference ("Library Reference" hereafter).  Some modules are built into the interpreter; these provide access to operations that are not part of the core of the language but are nevertheless built in, either for efficiency or to provide access to operating system primitives such as system calls.  The set of such modules is a configuration option which also depends on the underlying platform.  For example, the :mod:`winreg` module is only provided on Windows systems. One particular module deserves some attention: :mod:`sys`, which is built into every Python interpreter.  The variables ``sys.ps1`` and ``sys.ps2`` define the strings used as primary and secondary prompts::

### P36
Yet another variation is to import the desired function or variable directly::

### P37
You can also write relative imports, with the ``from module import name`` form of import statement.  These imports use leading dots to indicate the current and parent packages involved in the relative import.  From the :mod:`!surround` module for example, you might use::

### P38
When run at the command line with ``python top.py --lines=5 alpha.txt beta.txt``, the script sets ``args.lines`` to ``5`` and ``args.filenames`` to ``['alpha.txt', 'beta.txt']``.

### P39
One approach for developing high quality software is to write tests for each function as it is developed and to run those tests frequently during the development process.

### P40
The module used to create and manage virtual environments is called :mod:`venv`.  :mod:`venv` will usually install the most recent version of Python that you have available. If you have multiple versions of Python on your system, you can select a specific Python version by running ``python3`` or whichever version you want.

### P41
``python -m pip freeze`` will produce a similar list of the installed packages, but the output uses the format that ``python -m pip install`` expects. A common convention is to put this list in a ``requirements.txt`` file:

### P42
Before posting, be sure to check the list of :ref:`Frequently Asked Questions <faq-index>` (also called the FAQ).  The FAQ answers many of the questions that come up again and again, and may already contain the solution for your problem.

