import type { Stage } from "@/types/curriculum";

export const programmingStage: Stage = {
  id: "programming-computer-science",
  number: 3,
  title: "Programming & Computer Science",
  description:
    "Develop programming skills, understand how software works, study fundamental algorithms and data structures, and learn the foundations of databases and web development.",
  difficulty: "Intermediate",
  modules: [
    {
      id: "python-programming",
      title: "Python Programming",
      description:
        "Develop structured Python programs and understand important software development concepts.",
      topics: [
        {
          id: "python-functions",
          title: "Functions and Modular Programming",
          description:
            "Learn to organize Python programs into reusable functions and modules.",
          difficulty: "Beginner",
          estimatedHours: 4,
          objectives: [
            "Define and call functions with parameters and return values.",
            "Understand local and global variable scope.",
            "Organize code into reusable modules.",
            "Understand basic function documentation.",
          ],
          prerequisites: ["python-fundamentals"],
          exercises: [
            "Create a collection of reusable mathematical functions.",
            "Divide a small Python application into multiple modules.",
            "Write functions that validate user input.",
          ],
          completionCriteria: [
            "Build a modular Python program.",
            "Explain parameters, return values and variable scope.",
            "Use functions to eliminate repeated code.",
          ],
        },
        {
          id: "python-oop",
          title: "Object-Oriented Programming",
          description:
            "Understand classes, objects, inheritance, encapsulation and composition in Python.",
          difficulty: "Intermediate",
          estimatedHours: 6,
          objectives: [
            "Explain the relationship between classes and objects.",
            "Create classes with attributes and methods.",
            "Understand encapsulation and inheritance.",
            "Use composition to organize larger programs.",
          ],
          prerequisites: ["python-functions"],
          exercises: [
            "Build a simple library management system.",
            "Represent users and accounts using classes.",
            "Compare inheritance with composition.",
          ],
          completionCriteria: [
            "Design a small application using multiple classes.",
            "Explain the main principles of object-oriented programming.",
          ],
        },
        {
          id: "python-exceptions",
          title: "Exception Handling and Testing",
          description:
            "Write more reliable Python programs using exceptions, debugging and automated tests.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Understand common Python exceptions.",
            "Use try, except, else and finally appropriately.",
            "Write basic unit tests.",
            "Understand debugging and test-driven development.",
          ],
          prerequisites: ["python-functions", "python-oop"],
          exercises: [
            "Handle invalid input in a command-line application.",
            "Write unit tests for a mathematical module.",
            "Investigate and fix deliberately introduced bugs.",
          ],
          completionCriteria: [
            "Handle expected errors without crashing unnecessarily.",
            "Write tests for normal and edge-case inputs.",
          ],
        },
      ],
    },
    {
      id: "c-programming",
      title: "C Programming and Memory",
      description:
        "Understand lower-level programming concepts that are important for operating systems and security engineering.",
      topics: [
        {
          id: "c-fundamentals",
          title: "C Programming Fundamentals",
          description:
            "Learn C syntax, variables, data types, operators, conditions and loops.",
          difficulty: "Beginner",
          estimatedHours: 6,
          objectives: [
            "Understand C program structure and compilation.",
            "Use variables, data types and operators.",
            "Write conditional statements and loops.",
            "Understand basic input and output.",
          ],
          prerequisites: ["python-fundamentals"],
          exercises: [
            "Write a command-line calculator in C.",
            "Create programs using loops and conditional statements.",
            "Compile and execute small C programs.",
          ],
          completionCriteria: [
            "Write and compile a basic C application.",
            "Explain the role of the compiler and linker.",
          ],
        },
        {
          id: "c-pointers-memory",
          title: "Pointers and Memory Management",
          description:
            "Understand memory addresses, pointers, arrays and basic dynamic memory management.",
          difficulty: "Intermediate",
          estimatedHours: 7,
          objectives: [
            "Explain memory addresses and pointer variables.",
            "Understand the relationship between arrays and pointers.",
            "Distinguish stack and heap memory conceptually.",
            "Understand dynamic memory allocation and deallocation.",
          ],
          prerequisites: ["c-fundamentals"],
          exercises: [
            "Write programs that use pointers to access variables.",
            "Compare arrays and pointers through small examples.",
            "Draw diagrams explaining stack and heap memory.",
          ],
          completionCriteria: [
            "Explain pointer operations and memory addresses.",
            "Demonstrate responsible memory allocation and release.",
            "Recognize common memory-management mistakes.",
          ],
        },
        {
          id: "c-structures",
          title: "Structures and File Operations in C",
          description:
            "Organize related data using structures and work with files.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Define and use structures.",
            "Understand arrays of structures.",
            "Read from and write to files.",
            "Recognize basic input-validation requirements.",
          ],
          prerequisites: ["c-pointers-memory"],
          exercises: [
            "Create a student-record application.",
            "Store and retrieve structured records from a file.",
            "Validate input before processing records.",
          ],
          completionCriteria: [
            "Build a small file-based C application.",
            "Explain how structures organize related data.",
          ],
        },
      ],
    },
    {
      id: "data-structures",
      title: "Data Structures",
      description:
        "Learn how data is organized, stored and accessed efficiently.",
      topics: [
        {
          id: "arrays-linked-lists",
          title: "Arrays and Linked Lists",
          description:
            "Study sequential data structures and compare their performance and use cases.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Understand arrays and their indexing behavior.",
            "Explain linked-list nodes and references.",
            "Compare insertion, deletion and access operations.",
            "Understand basic time-complexity differences.",
          ],
          prerequisites: ["python-oop", "c-pointers-memory"],
          exercises: [
            "Implement a dynamic list in Python.",
            "Build a simple linked list.",
            "Compare operations on arrays and linked lists.",
          ],
          completionCriteria: [
            "Implement and explain both data structures.",
            "Compare their strengths and limitations.",
          ],
        },
        {
          id: "stacks-queues",
          title: "Stacks and Queues",
          description:
            "Understand two important abstract data types and their practical applications.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Explain LIFO and FIFO behavior.",
            "Implement stack operations.",
            "Implement queue operations.",
            "Identify practical applications of stacks and queues.",
          ],
          prerequisites: ["arrays-linked-lists"],
          exercises: [
            "Implement a stack and a queue.",
            "Use a stack to check balanced parentheses.",
            "Simulate a basic task-processing queue.",
          ],
          completionCriteria: [
            "Implement both data structures.",
            "Explain when each structure is appropriate.",
          ],
        },
        {
          id: "trees-hash-tables",
          title: "Trees and Hash Tables",
          description:
            "Study hierarchical data structures and efficient key-value storage.",
          difficulty: "Intermediate",
          estimatedHours: 6,
          objectives: [
            "Understand tree terminology and binary trees.",
            "Explain binary search tree operations.",
            "Understand hashing and hash-table collisions.",
            "Compare average and worst-case lookup behavior.",
          ],
          prerequisites: ["stacks-queues"],
          exercises: [
            "Draw and traverse a binary tree.",
            "Implement a basic binary search tree.",
            "Create a simple hash table.",
          ],
          completionCriteria: [
            "Explain tree traversal methods.",
            "Describe how hash tables store and retrieve values.",
          ],
        },
      ],
    },
    {
      id: "algorithms",
      title: "Algorithms and Complexity",
      description:
        "Develop problem-solving skills and analyze the efficiency of algorithms.",
      topics: [
        {
          id: "algorithm-analysis",
          title: "Algorithm Analysis and Big-O",
          description:
            "Understand how to evaluate algorithm efficiency as input size increases.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Understand time and space complexity.",
            "Explain Big-O notation.",
            "Recognize constant, logarithmic, linear and quadratic growth.",
            "Compare theoretical and practical performance.",
          ],
          prerequisites: ["arrays-linked-lists", "python-functions"],
          exercises: [
            "Analyze the complexity of simple loops.",
            "Compare two approaches to the same problem.",
            "Estimate how algorithms scale with input size.",
          ],
          completionCriteria: [
            "Determine the Big-O complexity of basic algorithms.",
            "Explain the difference between time and space complexity.",
          ],
        },
        {
          id: "searching-sorting",
          title: "Searching and Sorting Algorithms",
          description:
            "Study fundamental techniques for locating and ordering information.",
          difficulty: "Intermediate",
          estimatedHours: 6,
          objectives: [
            "Implement linear and binary search.",
            "Understand selection, insertion and merge sort.",
            "Compare algorithmic complexity.",
            "Understand the importance of input assumptions.",
          ],
          prerequisites: ["algorithm-analysis"],
          exercises: [
            "Implement linear and binary search.",
            "Implement insertion sort and merge sort.",
            "Compare their performance on different input sizes.",
          ],
          completionCriteria: [
            "Implement common searching and sorting algorithms.",
            "Explain their time complexity and limitations.",
          ],
        },
        {
          id: "recursion",
          title: "Recursion and Problem Decomposition",
          description:
            "Learn how recursive algorithms solve problems by breaking them into smaller subproblems.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Understand base cases and recursive cases.",
            "Trace recursive function execution.",
            "Understand recursion depth and stack usage.",
            "Recognize when iteration may be preferable.",
          ],
          prerequisites: ["algorithm-analysis"],
          exercises: [
            "Implement factorial and Fibonacci functions.",
            "Trace recursive calls using diagrams.",
            "Solve a simple divide-and-conquer problem.",
          ],
          completionCriteria: [
            "Design recursive solutions with correct base cases.",
            "Explain how recursive calls use the call stack.",
          ],
        },
      ],
    },
    {
      id: "databases-sql",
      title: "Databases and SQL",
      description:
        "Learn how applications store, retrieve and protect structured information.",
      topics: [
        {
          id: "relational-databases",
          title: "Relational Database Fundamentals",
          description:
            "Understand tables, records, relationships, keys and database design.",
          difficulty: "Beginner",
          estimatedHours: 4,
          objectives: [
            "Explain tables, rows and columns.",
            "Understand primary and foreign keys.",
            "Describe relationships between tables.",
            "Understand basic normalization concepts.",
          ],
          prerequisites: ["python-functions"],
          exercises: [
            "Design a small library database.",
            "Draw an entity-relationship diagram.",
            "Identify primary and foreign keys.",
          ],
          completionCriteria: [
            "Design a simple relational database schema.",
            "Explain how tables relate to one another.",
          ],
        },
        {
          id: "sql-fundamentals",
          title: "SQL Fundamentals",
          description:
            "Use SQL to create, retrieve, update and delete structured data.",
          difficulty: "Beginner",
          estimatedHours: 5,
          objectives: [
            "Write SELECT queries.",
            "Filter and sort records.",
            "Use INSERT, UPDATE and DELETE.",
            "Understand basic JOIN operations.",
          ],
          prerequisites: ["relational-databases"],
          exercises: [
            "Create a small database using SQLite.",
            "Write queries that filter and sort records.",
            "Combine related tables using JOIN.",
          ],
          completionCriteria: [
            "Write basic SQL queries independently.",
            "Explain how relational tables can be queried together.",
          ],
        },
        {
          id: "database-security",
          title: "Database Security and Transactions",
          description:
            "Understand database permissions, transactions, backups and common security principles.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Understand database authentication and authorization.",
            "Explain transaction properties at a conceptual level.",
            "Understand parameterized queries.",
            "Recognize why backups and least privilege matter.",
          ],
          prerequisites: ["sql-fundamentals"],
          exercises: [
            "Use parameterized queries in a local application.",
            "Create and restore a test database backup.",
            "Design a basic database permission model.",
          ],
          completionCriteria: [
            "Explain the purpose of database transactions.",
            "Demonstrate safe parameterized query usage.",
            "Describe basic database protection practices.",
          ],
        },
      ],
    },
    {
      id: "web-development",
      title: "Web Development Fundamentals",
      description:
        "Understand the technologies behind websites and web applications.",
      topics: [
        {
          id: "html-css",
          title: "HTML and CSS",
          description:
            "Learn how web pages are structured and styled.",
          difficulty: "Beginner",
          estimatedHours: 5,
          objectives: [
            "Understand semantic HTML elements.",
            "Create forms and accessible page structures.",
            "Use CSS selectors and layout systems.",
            "Understand responsive design fundamentals.",
          ],
          prerequisites: ["python-functions"],
          exercises: [
            "Build a simple multi-section webpage.",
            "Create an accessible form.",
            "Make the page responsive for different screen sizes.",
          ],
          completionCriteria: [
            "Create a structured and responsive webpage.",
            "Explain the roles of HTML and CSS.",
          ],
        },
        {
          id: "javascript-fundamentals",
          title: "JavaScript Fundamentals",
          description:
            "Understand browser-side programming, events and interaction.",
          difficulty: "Beginner",
          estimatedHours: 6,
          objectives: [
            "Understand JavaScript variables and data types.",
            "Use functions, arrays and objects.",
            "Understand DOM manipulation and browser events.",
            "Use asynchronous programming fundamentals.",
          ],
          prerequisites: ["html-css", "python-functions"],
          exercises: [
            "Create an interactive webpage.",
            "Validate form inputs in the browser.",
            "Fetch and display data from a public practice API.",
          ],
          completionCriteria: [
            "Build an interactive browser application.",
            "Explain how JavaScript interacts with the DOM.",
          ],
        },
        {
          id: "http-web-architecture",
          title: "HTTP and Web Application Architecture",
          description:
            "Understand how browsers and web servers communicate.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Understand HTTP requests and responses.",
            "Explain common HTTP methods and status codes.",
            "Understand headers, cookies and sessions conceptually.",
            "Describe the roles of browsers, servers and APIs.",
          ],
          prerequisites: ["javascript-fundamentals", "http-https"],
          exercises: [
            "Inspect requests to a website you own or a permitted practice service.",
            "Draw a basic client-server architecture diagram.",
            "Create a simple local HTTP request and response example.",
          ],
          completionCriteria: [
            "Explain the lifecycle of a basic HTTP request.",
            "Identify the main parts of an HTTP request and response.",
          ],
        },
      ],
    },
  ],
};
