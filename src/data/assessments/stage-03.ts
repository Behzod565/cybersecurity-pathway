import type { TopicAssessment } from "@/types/assessment";

export const stage03Assessments: TopicAssessment[] = [
  {
    topicId: "python-functions",
    passingScore: 80,
    questions: [
      {
            "id": "fn-01",
            "question": "What does a Python function parameter represent?",
            "options": [
                  "A value returned automatically by every function",
                  "A named input that receives a value when the function is called",
                  "A module imported by Python",
                  "A loop that repeats the function"
            ],
            "correctAnswer": 1,
            "explanation": "Parameters define the inputs a function can receive."
      },
      {
            "id": "fn-02",
            "question": "What is the purpose of a `return` statement?",
            "options": [
                  "Print a value to the terminal only",
                  "Restart the Python interpreter",
                  "Create a global variable",
                  "Send a result back to the caller and end the function"
            ],
            "correctAnswer": 3,
            "explanation": "`return` provides the function result and exits that invocation."
      },
      {
            "id": "fn-03",
            "question": "What is a default parameter value?",
            "options": [
                  "A value used when the caller omits that argument",
                  "A value that cannot be changed",
                  "A required positional argument",
                  "A value automatically read from a file"
            ],
            "correctAnswer": 0,
            "explanation": "Default arguments make selected parameters optional at call time."
      },
      {
            "id": "fn-04",
            "question": "Why are mutable default arguments often avoided?",
            "options": [
                  "Python cannot store lists in functions",
                  "They make every function asynchronous",
                  "The same default object can be reused across calls",
                  "They prevent recursion"
            ],
            "correctAnswer": 2,
            "explanation": "A mutable default is created once when the function is defined, not on each call."
      },
      {
            "id": "fn-05",
            "question": "What is the benefit of decomposing a program into functions?",
            "options": [
                  "It removes the need to handle errors",
                  "It improves reuse, readability, and testability",
                  "It guarantees constant runtime",
                  "It prevents all variable-scope issues"
            ],
            "correctAnswer": 1,
            "explanation": "Small functions isolate responsibilities and make code easier to maintain and test."
      }
]
  },
  {
    topicId: "python-oop",
    passingScore: 80,
    questions: [
      {
            "id": "po-01",
            "question": "In Python, what is a class?",
            "options": [
                  "A running operating-system process",
                  "A definition describing the attributes and behavior of its instances",
                  "A built-in database table",
                  "A special type of loop"
            ],
            "correctAnswer": 1,
            "explanation": "A class defines how objects of that type are constructed and behave."
      },
      {
            "id": "po-02",
            "question": "What does `self` conventionally refer to in an instance method?",
            "options": [
                  "The parent class in every situation",
                  "The Python interpreter",
                  "The current source-code file",
                  "The instance on which the method is being called"
            ],
            "correctAnswer": 3,
            "explanation": "`self` is the conventional first parameter for instance methods."
      },
      {
            "id": "po-03",
            "question": "What is inheritance used for?",
            "options": [
                  "Creating a class based on another class",
                  "Encrypting an object in memory",
                  "Converting every method to a static method",
                  "Preventing object creation"
            ],
            "correctAnswer": 0,
            "explanation": "Inheritance lets a subclass reuse or extend behavior from a base class."
      },
      {
            "id": "po-04",
            "question": "What is encapsulation in object-oriented design?",
            "options": [
                  "Putting every variable in global scope",
                  "Duplicating all methods in each object",
                  "Grouping data and related behavior behind a defined interface",
                  "Removing all object methods"
            ],
            "correctAnswer": 2,
            "explanation": "Encapsulation helps manage access to an object’s internal state and implementation."
      },
      {
            "id": "po-05",
            "question": "What is method overriding?",
            "options": [
                  "A function calls itself repeatedly",
                  "A subclass provides its own implementation of an inherited method",
                  "A method is converted into a variable",
                  "A class is imported twice"
            ],
            "correctAnswer": 1,
            "explanation": "Overriding allows a subclass to specialize inherited behavior."
      }
]
  },
  {
    topicId: "python-exceptions",
    passingScore: 80,
    questions: [
      {
            "id": "pe-01",
            "question": "What is an exception in Python?",
            "options": [
                  "A comment that the interpreter ignores",
                  "An event that interrupts normal program flow unless handled",
                  "A type of loop condition",
                  "A successful return value"
            ],
            "correctAnswer": 1,
            "explanation": "Exceptions report errors or unusual conditions during execution."
      },
      {
            "id": "pe-02",
            "question": "Which block handles an exception raised in a `try` block?",
            "options": [
                  "`finally`",
                  "`class`",
                  "`yield`",
                  "`except`"
            ],
            "correctAnswer": 3,
            "explanation": "An except clause catches matching exceptions raised in the try suite."
      },
      {
            "id": "pe-03",
            "question": "When does a `finally` block normally execute?",
            "options": [
                  "When control leaves the try statement, whether or not an exception occurred",
                  "Only when an exception is raised",
                  "Only when every test passes",
                  "Only when the function returns an integer"
            ],
            "correctAnswer": 0,
            "explanation": "Finally is used for cleanup that should happen on normal and exceptional paths."
      },
      {
            "id": "pe-04",
            "question": "Why should code catch a specific exception rather than use a bare `except`?",
            "options": [
                  "It makes every error impossible",
                  "It disables Python tracebacks",
                  "It avoids accidentally hiding unrelated programming errors",
                  "It automatically retries failed operations"
            ],
            "correctAnswer": 2,
            "explanation": "Specific handling makes failures clearer and avoids swallowing unexpected exceptions."
      },
      {
            "id": "pe-05",
            "question": "What does `raise ValueError(\"invalid input\")` do?",
            "options": [
                  "Returns the string from the function",
                  "Raises a ValueError exception with the supplied message",
                  "Writes the message to a file",
                  "Terminates the operating system"
            ],
            "correctAnswer": 1,
            "explanation": "`raise` explicitly signals an exception to the caller or an enclosing handler."
      }
]
  },
  {
    topicId: "c-fundamentals",
    passingScore: 80,
    questions: [
      {
            "id": "cf-01",
            "question": "Which function is commonly the entry point of a hosted C program?",
            "options": [
                  "`start`",
                  "`main`",
                  "`begin`",
                  "`init`"
            ],
            "correctAnswer": 1,
            "explanation": "A hosted C program begins execution through main."
      },
      {
            "id": "cf-02",
            "question": "Which format specifier is conventionally used with `printf` for an `int`?",
            "options": [
                  "`%s`",
                  "`%f`",
                  "`%p`",
                  "`%d`"
            ],
            "correctAnswer": 3,
            "explanation": "`%d` formats an int as a signed decimal integer."
      },
      {
            "id": "cf-03",
            "question": "What is the purpose of a C header file?",
            "options": [
                  "Declare interfaces such as functions, types, and macros for reuse",
                  "Store runtime heap data",
                  "Execute the program before compilation",
                  "Replace the linker"
            ],
            "correctAnswer": 0,
            "explanation": "Headers expose declarations that source files can include."
      },
      {
            "id": "cf-04",
            "question": "What does the C compiler typically produce before linking?",
            "options": [
                  "A running process",
                  "A database schema",
                  "Object code",
                  "A DNS record"
            ],
            "correctAnswer": 2,
            "explanation": "Compilation translates source code into object code, which is then linked."
      },
      {
            "id": "cf-05",
            "question": "Why should a C program check the return value of `fopen`?",
            "options": [
                  "It always returns the file size",
                  "It may return a null pointer if opening the file fails",
                  "It encrypts the file automatically",
                  "It returns the process ID"
            ],
            "correctAnswer": 1,
            "explanation": "Checking fopen’s result prevents using an invalid file pointer."
      }
]
  },
  {
    topicId: "c-pointers-memory",
    passingScore: 80,
    questions: [
      {
            "id": "pm-01",
            "question": "What does a C pointer store?",
            "options": [
                  "The source code of a function",
                  "The address of an object or function",
                  "A guaranteed copy of the pointed-to object",
                  "Only an integer count"
            ],
            "correctAnswer": 1,
            "explanation": "A pointer value designates an object or function, or may be null."
      },
      {
            "id": "pm-02",
            "question": "What does the unary `&` operator do when applied to an object?",
            "options": [
                  "Frees the object",
                  "Dereferences a pointer",
                  "Compares two strings",
                  "Produces the object’s address"
            ],
            "correctAnswer": 3,
            "explanation": "The address-of operator obtains a pointer to its operand."
      },
      {
            "id": "pm-03",
            "question": "What does the unary `*` operator do when used to dereference a valid pointer?",
            "options": [
                  "Accesses the object to which the pointer points",
                  "Allocates a new object automatically",
                  "Returns the pointer’s type name",
                  "Converts the pointer to a string"
            ],
            "correctAnswer": 0,
            "explanation": "Dereferencing accesses the pointed-to object, provided the pointer is valid."
      },
      {
            "id": "pm-04",
            "question": "What is a memory leak?",
            "options": [
                  "A variable whose value is zero",
                  "A compiler warning about indentation",
                  "Allocated memory that is no longer reachable for release",
                  "A file that contains binary data"
            ],
            "correctAnswer": 2,
            "explanation": "A leak occurs when dynamically allocated memory is not released and cannot be reused by the program."
      },
      {
            "id": "pm-05",
            "question": "What is a dangling pointer?",
            "options": [
                  "A pointer initialized to a valid array",
                  "A pointer that refers to an object whose lifetime has ended",
                  "A pointer to a constant object",
                  "A pointer that is always null"
            ],
            "correctAnswer": 1,
            "explanation": "Using a pointer after the referenced object’s lifetime ends can cause undefined behavior."
      }
]
  },
  {
    topicId: "c-structures",
    passingScore: 80,
    questions: [
      {
            "id": "cs-01",
            "question": "What does a C `struct` define?",
            "options": [
                  "A function that runs in parallel",
                  "A type that groups named members, potentially of different types",
                  "A dynamically resizing array by default",
                  "A special kind of preprocessor directive"
            ],
            "correctAnswer": 1,
            "explanation": "A structure groups related fields into one aggregate type."
      },
      {
            "id": "cs-02",
            "question": "How is a structure member accessed through a structure variable?",
            "options": [
                  "Using the arrow operator only",
                  "Using the scope operator",
                  "Using the address operator",
                  "Using the dot operator"
            ],
            "correctAnswer": 3,
            "explanation": "The dot operator accesses a member of a structure object."
      },
      {
            "id": "cs-03",
            "question": "How is a structure member accessed through a pointer to a structure?",
            "options": [
                  "Using the `->` operator",
                  "Using the `.` operator directly on the pointer",
                  "Using `sizeof`",
                  "Using `#include`"
            ],
            "correctAnswer": 0,
            "explanation": "The arrow operator is shorthand for dereferencing the pointer and selecting a member."
      },
      {
            "id": "cs-04",
            "question": "Why might `sizeof(struct Example)` be larger than the sum of its member sizes?",
            "options": [
                  "Every structure contains a hidden string",
                  "The compiler encrypts structure members",
                  "The compiler may add padding for alignment",
                  "The structure always includes a pointer to itself"
            ],
            "correctAnswer": 2,
            "explanation": "Padding can be inserted to satisfy alignment requirements."
      },
      {
            "id": "cs-05",
            "question": "What is a common use of a structure in a program?",
            "options": [
                  "Replacing every function call",
                  "Representing a record with related fields such as an ID and status",
                  "Managing network routes automatically",
                  "Performing garbage collection"
            ],
            "correctAnswer": 1,
            "explanation": "Structures provide a convenient way to model related data fields."
      }
]
  },
  {
    topicId: "arrays-linked-lists",
    passingScore: 80,
    questions: [
      {
            "id": "al-01",
            "question": "What is the typical time complexity of accessing an array element by index?",
            "options": [
                  "O(log n)",
                  "O(1)",
                  "O(n)",
                  "O(n²)"
            ],
            "correctAnswer": 1,
            "explanation": "Array indexing uses an offset from the base address, giving constant-time access."
      },
      {
            "id": "al-02",
            "question": "What is a common advantage of a linked list over a fixed-size array?",
            "options": [
                  "It provides constant-time random access",
                  "It always uses less memory",
                  "Its nodes must be stored contiguously",
                  "It can grow or shrink by linking nodes dynamically"
            ],
            "correctAnswer": 3,
            "explanation": "Linked lists can change size without requiring one contiguous block."
      },
      {
            "id": "al-03",
            "question": "What is the typical time complexity of searching an unsorted linked list?",
            "options": [
                  "O(n)",
                  "O(1)",
                  "O(log n)",
                  "O(n log n)"
            ],
            "correctAnswer": 0,
            "explanation": "In the worst case, every node must be examined."
      },
      {
            "id": "al-04",
            "question": "What does a singly linked-list node usually contain?",
            "options": [
                  "Only an array index",
                  "A complete copy of the operating system",
                  "Data and a reference to the next node",
                  "Two mandatory child nodes"
            ],
            "correctAnswer": 2,
            "explanation": "A singly linked node stores its value and a next pointer."
      },
      {
            "id": "al-05",
            "question": "Why can inserting at the head of a linked list be O(1)?",
            "options": [
                  "Every existing node must be sorted",
                  "Only the new node and head references need updating",
                  "The list must be copied into a new array",
                  "The operation searches for the final node"
            ],
            "correctAnswer": 1,
            "explanation": "Head insertion requires a constant number of pointer updates."
      }
]
  },
  {
    topicId: "stacks-queues",
    passingScore: 80,
    questions: [
      {
            "id": "sq-01",
            "question": "Which principle does a stack follow?",
            "options": [
                  "First in, first out (FIFO)",
                  "Last in, first out (LIFO)",
                  "Random access only",
                  "Lowest priority first"
            ],
            "correctAnswer": 1,
            "explanation": "The most recently pushed item is the first one popped."
      },
      {
            "id": "sq-02",
            "question": "Which principle does a queue follow?",
            "options": [
                  "Last in, first out (LIFO)",
                  "Largest item first",
                  "Newest item is always discarded",
                  "First in, first out (FIFO)"
            ],
            "correctAnswer": 3,
            "explanation": "The earliest enqueued item is normally removed first."
      },
      {
            "id": "sq-03",
            "question": "Which operation adds an item to a stack?",
            "options": [
                  "Push",
                  "Dequeue",
                  "Peek-only",
                  "Traverse"
            ],
            "correctAnswer": 0,
            "explanation": "Push places a new item on top of the stack."
      },
      {
            "id": "sq-04",
            "question": "Which operation removes the next item from a queue?",
            "options": [
                  "Push",
                  "Compile",
                  "Dequeue",
                  "Hash"
            ],
            "correctAnswer": 2,
            "explanation": "Dequeue removes the item at the front of the queue."
      },
      {
            "id": "sq-05",
            "question": "Which data structure is naturally useful for tracking nested function calls?",
            "options": [
                  "Queue",
                  "Stack",
                  "Unordered set",
                  "Adjacency matrix only"
            ],
            "correctAnswer": 1,
            "explanation": "Call frames are managed using stack-like behavior."
      }
]
  },


  {
    topicId: "trees-hash-tables",
    passingScore: 80,
    questions: [
      {
            "id": "th-01",
            "question": "In a binary tree, what is the maximum number of children per node?",
            "options": [
                  "One",
                  "Two",
                  "Three",
                  "Unlimited"
            ],
            "correctAnswer": 1,
            "explanation": "A binary tree node has at most two children."
      },
      {
            "id": "th-02",
            "question": "What is a key property of a binary search tree?",
            "options": [
                  "Every node has exactly two children",
                  "All leaves must be at the same depth",
                  "The tree stores only strings",
                  "Values in the left subtree are ordered below the node and right-subtree values above it"
            ],
            "correctAnswer": 3,
            "explanation": "The ordering property enables efficient search when the tree is suitably balanced."
      },
      {
            "id": "th-03",
            "question": "What is the purpose of a hash function in a hash table?",
            "options": [
                  "Map a key to an index or bucket location",
                  "Sort every key alphabetically",
                  "Encrypt each value with a private key",
                  "Guarantee that collisions never occur"
            ],
            "correctAnswer": 0,
            "explanation": "Hash functions map keys to buckets; collisions still need handling."
      },
      {
            "id": "th-04",
            "question": "What is a hash collision?",
            "options": [
                  "A key is deleted twice",
                  "A tree node has no parent",
                  "Two different keys map to the same bucket or hash value",
                  "A value is stored in an array"
            ],
            "correctAnswer": 2,
            "explanation": "Collisions are expected possibilities and are handled by the table implementation."
      },
      {
            "id": "th-05",
            "question": "Why can a balanced search tree provide O(log n) search?",
            "options": [
                  "It checks every node twice",
                  "Its height grows proportionally to log n",
                  "It uses no comparisons",
                  "It stores all keys in one linked list"
            ],
            "correctAnswer": 1,
            "explanation": "A balanced tree reduces the search space at each level."
      }
]
  },
  {
    topicId: "algorithm-analysis",
    passingScore: 80,
    questions: [
      {
            "id": "aa-01",
            "question": "What does Big-O notation commonly describe?",
            "options": [
                  "The exact runtime on every computer",
                  "An asymptotic upper bound on resource growth",
                  "The number of source-code lines",
                  "The CPU clock speed"
            ],
            "correctAnswer": 1,
            "explanation": "Big-O describes how resource use grows as input size increases."
      },
      {
            "id": "aa-02",
            "question": "Which growth rate is generally more scalable for large n?",
            "options": [
                  "O(n²)",
                  "O(2^n)",
                  "O(n!)",
                  "O(n log n)"
            ],
            "correctAnswer": 3,
            "explanation": "For sufficiently large inputs, n log n grows more slowly than the listed alternatives."
      },
      {
            "id": "aa-03",
            "question": "What does O(1) time complexity mean?",
            "options": [
                  "The operation takes constant time with respect to input size",
                  "The operation takes one second exactly",
                  "The operation uses no memory",
                  "The operation fails for large inputs"
            ],
            "correctAnswer": 0,
            "explanation": "Constant complexity does not scale with the input size."
      },
      {
            "id": "aa-04",
            "question": "Why should best-case complexity alone not be used to evaluate an algorithm?",
            "options": [
                  "It is always mathematically incorrect",
                  "It measures memory rather than time",
                  "It may not represent typical or worst-case behavior",
                  "It cannot be calculated for loops"
            ],
            "correctAnswer": 2,
            "explanation": "Average and worst-case behavior can be important depending on the application."
      },
      {
            "id": "aa-05",
            "question": "What is a space complexity analysis concerned with?",
            "options": [
                  "How network bandwidth changes",
                  "How memory requirements grow with input size",
                  "How many developers maintain the code",
                  "How quickly a monitor refreshes"
            ],
            "correctAnswer": 1,
            "explanation": "Space complexity measures auxiliary and sometimes total memory growth."
      }
]
  },
  {
    topicId: "searching-sorting",
    passingScore: 80,
    questions: [
      {
            "id": "ss-01",
            "question": "What condition is required for standard binary search to work correctly?",
            "options": [
                  "The data must contain only integers",
                  "The data must be sorted according to the search order",
                  "The data must be stored in a linked list",
                  "The data must have an even number of elements"
            ],
            "correctAnswer": 1,
            "explanation": "Binary search discards half the search interval based on sorted order."
      },
      {
            "id": "ss-02",
            "question": "What is the worst-case time complexity of binary search on a sorted array?",
            "options": [
                  "O(1)",
                  "O(n)",
                  "O(n²)",
                  "O(log n)"
            ],
            "correctAnswer": 3,
            "explanation": "Each comparison halves the remaining search interval."
      },
      {
            "id": "ss-03",
            "question": "What is the average and worst-case time complexity of merge sort?",
            "options": [
                  "O(n log n)",
                  "O(n²)",
                  "O(log n)",
                  "O(2^n)"
            ],
            "correctAnswer": 0,
            "explanation": "Merge sort divides the input and merges sorted halves in linear work per level."
      },
      {
            "id": "ss-04",
            "question": "Which sorting algorithm can have O(n²) worst-case time but perform well on small or nearly sorted arrays?",
            "options": [
                  "Merge sort",
                  "Heap sort",
                  "Insertion sort",
                  "Counting sort in all cases"
            ],
            "correctAnswer": 2,
            "explanation": "Insertion sort is simple and adaptive but has quadratic worst-case behavior."
      },
      {
            "id": "ss-05",
            "question": "What does a stable sorting algorithm preserve?",
            "options": [
                  "The original memory addresses of all elements",
                  "The relative order of equal-key elements",
                  "The array length after sorting",
                  "The order of unequal elements only"
            ],
            "correctAnswer": 1,
            "explanation": "Stability preserves the original relative order of items with equal sort keys."
      }
]
  },
  {
    topicId: "recursion",
    passingScore: 80,
    questions: [
      {
            "id": "rc-01",
            "question": "What is a base case in a recursive function?",
            "options": [
                  "The first variable declared in the program",
                  "A condition that stops further recursive calls",
                  "A loop that always repeats",
                  "A function imported from another file"
            ],
            "correctAnswer": 1,
            "explanation": "A base case prevents recursion from continuing indefinitely."
      },
      {
            "id": "rc-02",
            "question": "What can happen if recursion has no reachable base case?",
            "options": [
                  "The function automatically becomes iterative",
                  "The compiler sorts the calls",
                  "The function returns zero by default",
                  "The program may continue calling until a resource limit is reached"
            ],
            "correctAnswer": 3,
            "explanation": "Unbounded recursion can exhaust the call stack and raise an error."
      },
      {
            "id": "rc-03",
            "question": "What is the call stack used for during recursion?",
            "options": [
                  "Keeping track of active function calls and their local state",
                  "Storing permanent database records",
                  "Caching DNS responses",
                  "Sorting global variables"
            ],
            "correctAnswer": 0,
            "explanation": "Each active call has a frame containing its execution state."
      },
      {
            "id": "rc-04",
            "question": "What is a common advantage of recursion for tree traversal?",
            "options": [
                  "It guarantees constant memory use",
                  "It avoids all function calls",
                  "It naturally expresses processing of subtrees",
                  "It works only on binary search trees"
            ],
            "correctAnswer": 2,
            "explanation": "Recursive definitions often match the hierarchical structure of trees."
      },
      {
            "id": "rc-05",
            "question": "What is tail recursion?",
            "options": [
                  "Recursion that has no base case",
                  "Recursion where the recursive call is the final operation in the function",
                  "A function that calls two other functions",
                  "A loop that runs after a function returns"
            ],
            "correctAnswer": 1,
            "explanation": "In tail recursion, no additional computation remains after the recursive call returns."
      }
]
  },


  {
    topicId: "relational-databases",
    passingScore: 80,
    questions: [
      {
            "id": "rd-01",
            "question": "What is a relation in the relational database model commonly represented as?",
            "options": [
                  "A network socket",
                  "A table of rows and columns",
                  "A file-system directory",
                  "A compiled function"
            ],
            "correctAnswer": 1,
            "explanation": "A relation is represented as a table with tuples and attributes."
      },
      {
            "id": "rd-02",
            "question": "What is the purpose of a primary key?",
            "options": [
                  "Store duplicate rows intentionally",
                  "Encrypt every column",
                  "Define the order in which rows must be displayed",
                  "Uniquely identify each row in a table"
            ],
            "correctAnswer": 3,
            "explanation": "A primary key enforces unique identification and cannot contain NULL values."
      },
      {
            "id": "rd-03",
            "question": "What is a foreign key used for?",
            "options": [
                  "Represent a relationship by referencing a candidate key in another or the same table",
                  "Automatically compress a table",
                  "Replace all indexes",
                  "Store a database password in plaintext"
            ],
            "correctAnswer": 0,
            "explanation": "Foreign keys enforce referential integrity between related records."
      },
      {
            "id": "rd-04",
            "question": "What is database normalization intended to reduce?",
            "options": [
                  "The number of valid SQL statements",
                  "The need for data types",
                  "Redundancy and update anomalies",
                  "The need for backups"
            ],
            "correctAnswer": 2,
            "explanation": "Normalization organizes data to reduce duplication and inconsistencies."
      },
      {
            "id": "rd-05",
            "question": "What does a database transaction represent?",
            "options": [
                  "A permanent database server shutdown",
                  "A logical unit of work that is committed or rolled back",
                  "A query that must return one row",
                  "A network packet containing a table"
            ],
            "correctAnswer": 1,
            "explanation": "Transactions group operations into a unit with defined consistency behavior."
      }
]
  },
  {
    topicId: "sql-fundamentals",
    passingScore: 80,
    questions: [
      {
            "id": "sf-01",
            "question": "Which SQL statement retrieves rows from a table?",
            "options": [
                  "UPDATE",
                  "SELECT",
                  "INSERT",
                  "DROP"
            ],
            "correctAnswer": 1,
            "explanation": "SELECT queries data from one or more tables or other sources."
      },
      {
            "id": "sf-02",
            "question": "Which clause filters rows before grouping?",
            "options": [
                  "ORDER BY",
                  "LIMIT",
                  "CREATE",
                  "WHERE"
            ],
            "correctAnswer": 3,
            "explanation": "WHERE applies row-level conditions before grouping and aggregation."
      },
      {
            "id": "sf-03",
            "question": "Which clause filters groups after aggregation?",
            "options": [
                  "HAVING",
                  "WHERE",
                  "VALUES",
                  "FROM"
            ],
            "correctAnswer": 0,
            "explanation": "HAVING applies conditions to grouped results."
      },
      {
            "id": "sf-04",
            "question": "What is the purpose of a JOIN?",
            "options": [
                  "Delete duplicate databases",
                  "Encrypt a column",
                  "Combine related rows from multiple tables",
                  "Create a new database user"
            ],
            "correctAnswer": 2,
            "explanation": "Joins combine rows based on a specified relationship or condition."
      },
      {
            "id": "sf-05",
            "question": "Why are parameterized queries recommended when using user input?",
            "options": [
                  "They make every query run in constant time",
                  "They separate SQL code from data and help prevent injection",
                  "They automatically encrypt the database files",
                  "They remove the need for authorization"
            ],
            "correctAnswer": 1,
            "explanation": "Bound parameters prevent user-supplied values from being interpreted as SQL syntax."
      }
]
  },
  {
    topicId: "database-security",
    passingScore: 80,
    questions: [
      {
            "id": "ds-01",
            "question": "What does the principle of least privilege mean for database accounts?",
            "options": [
                  "Give every account administrator rights",
                  "Grant only the permissions needed for their tasks",
                  "Share one account among all users",
                  "Disable authentication for internal services"
            ],
            "correctAnswer": 1,
            "explanation": "Least privilege limits the damage possible from mistakes or compromised accounts."
      },
      {
            "id": "ds-02",
            "question": "Why should database backups be protected?",
            "options": [
                  "Backups cannot be copied",
                  "Backups are always encrypted automatically",
                  "Backups never contain personal information",
                  "They may contain the same sensitive data as the live database"
            ],
            "correctAnswer": 3,
            "explanation": "Backups need access controls, secure storage, and suitable retention policies."
      },
      {
            "id": "ds-03",
            "question": "What is the purpose of encryption at rest?",
            "options": [
                  "Protect stored data if storage media or files are exposed",
                  "Prevent all authorized queries",
                  "Replace database authentication",
                  "Guarantee that applications contain no vulnerabilities"
            ],
            "correctAnswer": 0,
            "explanation": "Encryption at rest protects stored information, subject to key management and access controls."
      },
      {
            "id": "ds-04",
            "question": "What is a key benefit of database audit logs?",
            "options": [
                  "They replace all backups",
                  "They make passwords unnecessary",
                  "They help reconstruct relevant access and change activity",
                  "They guarantee that no data can be altered"
            ],
            "correctAnswer": 2,
            "explanation": "Audit records support monitoring, investigation, and accountability."
      },
      {
            "id": "ds-05",
            "question": "A web application account only needs to read product records. What database permission is most appropriate?",
            "options": [
                  "Full administrative privileges",
                  "SELECT on the required product data",
                  "DROP on every table",
                  "Unrestricted access to all schemas"
            ],
            "correctAnswer": 1,
            "explanation": "Granting only the required read access follows least privilege."
      }
]
  },


  {
    topicId: "html-css",
    passingScore: 80,
    questions: [
      {
            "id": "hc-01",
            "question": "What is the main role of HTML?",
            "options": [
                  "Encrypt network traffic",
                  "Define the structure and meaning of web content",
                  "Manage database transactions",
                  "Compile JavaScript into machine code"
            ],
            "correctAnswer": 1,
            "explanation": "HTML provides document structure and semantic elements."
      },
      {
            "id": "hc-02",
            "question": "What is CSS primarily used for?",
            "options": [
                  "Define IP routes",
                  "Store server-side passwords",
                  "Handle TCP acknowledgments",
                  "Control presentation and layout of web documents"
            ],
            "correctAnswer": 3,
            "explanation": "CSS describes how document elements should be displayed."
      },
      {
            "id": "hc-03",
            "question": "Which HTML element is most appropriate for the main heading of a page?",
            "options": [
                  "`<h1>`",
                  "`<footer>`",
                  "`<meta>`",
                  "`<script>`"
            ],
            "correctAnswer": 0,
            "explanation": "The h1 element represents a top-level heading."
      },
      {
            "id": "hc-04",
            "question": "Why is semantic HTML beneficial?",
            "options": [
                  "It guarantees protection against SQL injection",
                  "It replaces CSS entirely",
                  "It gives content meaningful structure that helps accessibility and interpretation",
                  "It prevents browsers from caching pages"
            ],
            "correctAnswer": 2,
            "explanation": "Semantic elements communicate purpose to browsers, assistive technology, and developers."
      },
      {
            "id": "hc-05",
            "question": "What does the CSS box model describe?",
            "options": [
                  "The HTTP request lifecycle",
                  "Content, padding, border, and margin around an element",
                  "The DOM event queue",
                  "The encryption of browser storage"
            ],
            "correctAnswer": 1,
            "explanation": "The box model defines how an element’s dimensions and surrounding space are calculated."
      }
]
  },
  {
    topicId: "javascript-fundamentals",
    passingScore: 80,
    questions: [
      {
            "id": "jf-01",
            "question": "Which keyword declares a block-scoped variable that can be reassigned?",
            "options": [
                  "`const`",
                  "`let`",
                  "`var` only",
                  "`static`"
            ],
            "correctAnswer": 1,
            "explanation": "`let` declares a block-scoped binding that can be reassigned."
      },
      {
            "id": "jf-02",
            "question": "What does `===` test in JavaScript?",
            "options": [
                  "Assignment",
                  "Loose equality with coercion",
                  "Whether a variable is defined globally",
                  "Strict equality without type coercion"
            ],
            "correctAnswer": 3,
            "explanation": "Strict equality compares values without converting differing types."
      },
      {
            "id": "jf-03",
            "question": "What is the DOM?",
            "options": [
                  "A programming interface representing a document as a node tree",
                  "A database query language",
                  "A network routing protocol",
                  "A JavaScript package manager"
            ],
            "correctAnswer": 0,
            "explanation": "The Document Object Model lets scripts inspect and manipulate document structure."
      },
      {
            "id": "jf-04",
            "question": "What is an event listener used for?",
            "options": [
                  "Compile CSS into HTML",
                  "Encrypt browser cookies automatically",
                  "Run a callback when a specified event occurs",
                  "Create a TCP connection directly"
            ],
            "correctAnswer": 2,
            "explanation": "Event listeners connect application behavior to events such as clicks or key presses."
      },
      {
            "id": "jf-05",
            "question": "What does `JSON.parse()` do?",
            "options": [
                  "Convert any JavaScript object into encrypted bytes",
                  "Convert a valid JSON string into a JavaScript value",
                  "Send a request to a server",
                  "Create a new HTML element"
            ],
            "correctAnswer": 1,
            "explanation": "`JSON.parse` parses JSON text and returns the represented JavaScript value."
      }
]
  },
  {
    topicId: "http-web-architecture",
    passingScore: 80,
    questions: [
      {
            "id": "hw-01",
            "question": "In a typical client-server web architecture, what does the client do?",
            "options": [
                  "Always stores the authoritative database",
                  "Initiates requests for resources or services",
                  "Routes packets across the Internet",
                  "Issues TLS certificates to every server"
            ],
            "correctAnswer": 1,
            "explanation": "A browser or other client requests resources from a server."
      },
      {
            "id": "hw-02",
            "question": "What is the purpose of an HTTP response status code?",
            "options": [
                  "Identify the client’s MAC address",
                  "Specify the server’s disk capacity",
                  "Encrypt the response body",
                  "Indicate the outcome or handling status of a request"
            ],
            "correctAnswer": 3,
            "explanation": "Status codes communicate broad response categories and outcomes."
      },
      {
            "id": "hw-03",
            "question": "What is an API commonly used for in a web application?",
            "options": [
                  "Define how software components exchange requests and data",
                  "Replace the operating system",
                  "Assign physical network addresses",
                  "Guarantee that all input is trusted"
            ],
            "correctAnswer": 0,
            "explanation": "An API provides a defined interface for software interaction."
      },
      {
            "id": "hw-04",
            "question": "Why should a web server validate incoming request data?",
            "options": [
                  "Browsers always send malicious data",
                  "TLS validates business rules automatically",
                  "Client input can be malformed or untrusted",
                  "Validation removes the need for authorization"
            ],
            "correctAnswer": 2,
            "explanation": "Server-side validation enforces expected formats and application rules."
      },
      {
            "id": "hw-05",
            "question": "What is the role of a reverse proxy in a web architecture?",
            "options": [
                  "Replace every database table",
                  "Receive client requests and forward them to backend services",
                  "Generate users’ passwords",
                  "Act as a browser extension"
            ],
            "correctAnswer": 1,
            "explanation": "Reverse proxies can route requests and provide functions such as TLS termination and load balancing."
      }
]
  },

];
