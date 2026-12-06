import type { TopicAssessment } from "@/types/assessment";

export const stage01Assessments: TopicAssessment[] = [
  {
    topicId: "computer-architecture",
    passingScore: 80,
    questions: [
      {
            "id": "ca-01",
            "question": "A CPU repeatedly accesses the same small set of instructions and data. Which hardware component can reduce the average time needed to access them?",
            "options": [
                  "SSD storage",
                  "CPU cache",
                  "Power supply",
                  "Network interface card"
            ],
            "correctAnswer": 1,
            "explanation": "CPU cache stores frequently used instructions and data close to the processor, reducing average access latency compared with fetching them from RAM."
      },
      {
            "id": "ca-02",
            "question": "A computer loses power while a document is open but has not been saved. Why may the latest changes disappear?",
            "options": [
                  "The CPU permanently erased the SSD",
                  "The GPU stores unsaved documents",
                  "The changes may exist only in volatile memory",
                  "The operating system converts RAM into read-only storage"
            ],
            "correctAnswer": 2,
            "explanation": "Unsaved changes may exist only in RAM or application buffers. Ordinary RAM is volatile, so its contents are not retained when power is lost."
      },
      {
            "id": "ca-03",
            "question": "A computer has a processor, RAM, an SSD, and an operating system. Which item is software rather than hardware?",
            "options": [
                  "The operating system",
                  "The processor",
                  "The RAM modules",
                  "The SSD"
            ],
            "correctAnswer": 0,
            "explanation": "The operating system is software: a collection of programs and instructions. The processor, RAM, and SSD are physical hardware components."
      },
      {
            "id": "ca-04",
            "question": "During the simplified CPU instruction cycle, what happens immediately after an instruction is fetched?",
            "options": [
                  "The computer shuts down",
                  "The instruction is decoded",
                  "The instruction is permanently saved to the SSD",
                  "The operating system is reinstalled"
            ],
            "correctAnswer": 1,
            "explanation": "In the simplified fetch-decode-execute cycle, the CPU fetches an instruction, decodes its operation, and then executes it."
      },
      {
            "id": "ca-05",
            "question": "A program is actively processing a large dataset. Why does having sufficient RAM generally help?",
            "options": [
                  "RAM replaces every CPU operation",
                  "RAM permanently stores all program files",
                  "RAM guarantees that the program contains no bugs",
                  "RAM keeps active data readily available without repeatedly retrieving it from persistent storage"
            ],
            "correctAnswer": 3,
            "explanation": "RAM provides relatively fast working storage for active programs and data. If available RAM is insufficient, the operating system may need to move less-used memory pages to storage, which is generally slower."
      }
],
  },

  {
    topicId: "operating-system-concepts",
    passingScore: 80,
    questions: [
      {
            "id": "os-01",
            "question": "Several applications are running at the same time. Which operating-system function helps share processor time among them?",
            "options": [
                  "File compression",
                  "DNS resolution",
                  "CPU scheduling",
                  "Screen rendering"
            ],
            "correctAnswer": 2,
            "explanation": "The scheduler selects which ready process or thread receives CPU time, helping the operating system share processor resources."
      },
      {
            "id": "os-02",
            "question": "A user launches two separate instances of the same text editor. How should the operating system generally represent these running instances?",
            "options": [
                  "As two processes",
                  "As two physical CPUs",
                  "As two filesystem roots",
                  "As two network protocols"
            ],
            "correctAnswer": 0,
            "explanation": "Each running instance is generally represented by its own process, with its own execution state and resource context."
      },
      {
            "id": "os-03",
            "question": "A process accesses a valid virtual-memory page that is not currently present in physical RAM. What may the operating system need to do?",
            "options": [
                  "Replace the CPU with a GPU",
                  "Format the storage device",
                  "Disable virtual addressing permanently",
                  "Handle a page fault and arrange for the page to become available"
            ],
            "correctAnswer": 3,
            "explanation": "A page fault occurs when a process accesses a page that is not currently mapped as expected in physical memory. The operating system handles the fault; the page may need to be loaded from storage or mapped through another mechanism."
      },
      {
            "id": "os-04",
            "question": "A standard user account can read a shared report but cannot modify it. Which operating-system mechanism most directly controls this distinction?",
            "options": [
                  "CPU frequency scaling",
                  "Access permissions",
                  "DNS caching",
                  "Memory compression"
            ],
            "correctAnswer": 1,
            "explanation": "Access permissions determine which operations a user or process can perform on a resource, such as reading or modifying a file."
      },
      {
            "id": "os-05",
            "question": "An application requests that the operating system read data from a file. Which mechanism does it normally use to request this protected operating-system service?",
            "options": [
                  "A screen-resolution setting",
                  "A CPU cache replacement",
                  "A system call",
                  "A Git commit"
            ],
            "correctAnswer": 2,
            "explanation": "Applications use system calls to request services from the operating-system kernel, including file operations and process management."
      }
],
  },
  {
    topicId: "linux-filesystem",
    passingScore: 80,
    questions: [
      {
            "id": "lf-01",
            "question": "A Linux administrator wants to refer to a file using a path that works regardless of the current working directory. Which kind of path should be used?",
            "options": [
                  "A relative path",
                  "A filename only",
                  "A shell alias",
                  "An absolute path"
            ],
            "correctAnswer": 3,
            "explanation": "An absolute path starts from the filesystem root and identifies a location independently of the shell's current working directory."
      },
      {
            "id": "lf-02",
            "question": "A Linux system has several ordinary user accounts. Where are their personal home directories commonly located?",
            "options": [
                  "/home",
                  "/boot",
                  "/proc",
                  "/dev"
            ],
            "correctAnswer": 0,
            "explanation": "The /home directory commonly contains individual home directories for ordinary users, although system configuration can vary."
      },
      {
            "id": "lf-03",
            "question": "A service administrator needs to inspect the system-wide configuration file for a service. Which directory is the most likely place to look?",
            "options": [
                  "/tmp",
                  "/etc",
                  "/dev",
                  "/media"
            ],
            "correctAnswer": 1,
            "explanation": "The /etc directory conventionally contains system-wide configuration files, including configuration for many services."
      },
      {
            "id": "lf-04",
            "question": "A user is currently in /home/student/projects. What location does the relative path ../Documents refer to?",
            "options": [
                  "/Documents",
                  "/home/Documents",
                  "/home/student/Documents",
                  "/home/student/projects/Documents"
            ],
            "correctAnswer": 2,
            "explanation": "The .. component moves to the parent directory. From /home/student/projects, ../Documents resolves to /home/student/Documents."
      },
      {
            "id": "lf-05",
            "question": "An administrator wants to inspect kernel and process information exposed through a virtual filesystem. Which directory is commonly used?",
            "options": [
                  "/usr/bin",
                  "/home",
                  "/var/log",
                  "/proc"
            ],
            "correctAnswer": 3,
            "explanation": "/proc is a virtual filesystem that exposes process and kernel information. Its entries are generally provided dynamically rather than stored as ordinary files on disk."
      }
],
  },
  {
    topicId: "linux-command-line",
    passingScore: 80,
    questions: [
      {
            "id": "lc-01",
            "question": "What does `grep -n 'error' application.log` do?",
            "options": [
                  "Searches for lines containing 'error' and displays their line numbers",
                  "Deletes lines containing 'error'",
                  "Counts all files in the directory",
                  "Changes the file permissions"
            ],
            "correctAnswer": 0,
            "explanation": "grep searches text for a pattern. The -n option displays matching line numbers."
      },
      {
            "id": "lc-02",
            "question": "Which command lets you inspect long terminal output one screen at a time?",
            "options": [
                  "head",
                  "less",
                  "touch",
                  "mkdir"
            ],
            "correctAnswer": 1,
            "explanation": "less is a pager that lets you navigate through long text output interactively."
      },
      {
            "id": "lc-03",
            "question": "What is the difference between `>` and `>>` when redirecting standard output?",
            "options": [
                  "Both append output",
                  "> appends while >> overwrites",
                  "> overwrites while >> appends",
                  "Neither redirects output"
            ],
            "correctAnswer": 2,
            "explanation": "The > operator replaces the destination file's contents, while >> appends to it."
      },
      {
            "id": "lc-04",
            "question": "What does `command1 && command2` mean in a shell?",
            "options": [
                  "Run command2 only if command1 succeeds",
                  "Run both commands simultaneously",
                  "Send command1 output to command2",
                  "Run command2 only if command1 fails"
            ],
            "correctAnswer": 0,
            "explanation": "The && operator runs the second command only when the first exits successfully."
      },
      {
            "id": "lc-05",
            "question": "A script needs to accept a filename containing spaces as one argument. Which practice is safest?",
            "options": [
                  "Remove all spaces from the filename",
                  "Place the variable expansion in double quotes",
                  "Use an unquoted wildcard",
                  "Split the filename manually on spaces"
            ],
            "correctAnswer": 1,
            "explanation": "Quoting variable expansions prevents the shell from splitting a filename containing spaces into multiple arguments."
      }
],
  },


  {
    topicId: "linux-permissions",
    passingScore: 80,
    questions: [
      {
            "id": "lp-01",
            "question": "In a symbolic permission string such as `-rwxr-x---`, what does the first character indicate?",
            "options": [
                  "The file type",
                  "The owner's username",
                  "The file size",
                  "The number of links"
            ],
            "correctAnswer": 0,
            "explanation": "The leading character identifies the file type, such as a regular file or directory."
      },
      {
            "id": "lp-02",
            "question": "What does execute permission allow on a directory in Linux?",
            "options": [
                  "Reading every file's contents",
                  "Searching or traversing the directory",
                  "Changing the directory owner",
                  "Automatically listing all filenames"
            ],
            "correctAnswer": 1,
            "explanation": "Execute permission on a directory allows traversal and access to entries when other required permissions are present."
      },
      {
            "id": "lp-03",
            "question": "What permission mode gives the owner read, write and execute, the group read and execute, and others no access?",
            "options": [
                  "750",
                  "640",
                  "700",
                  "754"
            ],
            "correctAnswer": 0,
            "explanation": "Seven represents read, write and execute; five represents read and execute; zero grants no permissions."
      },
      {
            "id": "lp-04",
            "question": "Which directory permission feature helps new files inherit the directory's group?",
            "options": [
                  "The sticky bit",
                  "The setgid bit",
                  "The immutable attribute",
                  "The read-only flag"
            ],
            "correctAnswer": 1,
            "explanation": "The setgid bit on a directory causes newly created entries to inherit the directory's group on typical Linux filesystems."
      },
      {
            "id": "lp-05",
            "question": "Why is granting mode 777 to a sensitive script usually a poor security choice?",
            "options": [
                  "It prevents the owner from running it",
                  "It makes the file invisible",
                  "It gives every local user read, write and execute permissions",
                  "It disables file ownership"
            ],
            "correctAnswer": 2,
            "explanation": "Mode 777 grants all permission bits to owner, group and others, allowing unnecessary access and modification."
      }
],
  },
  {
    topicId: "python-fundamentals",
    passingScore: 80,
    questions: [
      {
            "id": "py-01",
            "question": "What is the value of `bool([])` in Python?",
            "options": [
                  "True",
                  "False",
                  "None",
                  "It raises a TypeError"
            ],
            "correctAnswer": 1,
            "explanation": "An empty list is falsy in Python, so bool([]) evaluates to False."
      },
      {
            "id": "py-02",
            "question": "What does `enumerate(['a', 'b'])` provide when iterated over?",
            "options": [
                  "Only the list values",
                  "Pairs containing an index and a value",
                  "The values in reverse order",
                  "A sorted copy of the list"
            ],
            "correctAnswer": 1,
            "explanation": "enumerate produces index-value pairs, which are useful when a loop needs both."
      },
      {
            "id": "py-03",
            "question": "What is the difference between `==` and `is` in Python?",
            "options": [
                  "They are always interchangeable",
                  "== compares values while is checks object identity",
                  "is compares strings only",
                  "== checks object identity while is compares values"
            ],
            "correctAnswer": 1,
            "explanation": "Equality checks whether values compare equal; identity checks whether two references point to the same object."
      },
      {
            "id": "py-04",
            "question": "A function calls `append()` on a list passed to it. What happens to the caller's list?",
            "options": [
                  "It remains unchanged because arguments are always copied",
                  "It is modified because the function operates on the same list object",
                  "It becomes a tuple",
                  "Python raises an error"
            ],
            "correctAnswer": 1,
            "explanation": "Lists are mutable objects. A function receiving a reference to a list can modify that same object."
      },
      {
            "id": "py-05",
            "question": "Which approach checks whether a dictionary contains a key without risking a KeyError?",
            "options": [
                  "Use `key in my_dict`",
                  "Use `my_dict[key] == None`",
                  "Use `del my_dict[key]`",
                  "Use `my_dict.sort()`"
            ],
            "correctAnswer": 0,
            "explanation": "The in operator checks key membership without attempting to retrieve a missing value."
      }
],
  },
  {
    topicId: "python-file-processing",
    passingScore: 80,
    questions: [
      {
            "id": "pf-01",
            "question": "Why is a `with open(...)` statement useful?",
            "options": [
                  "It permanently stores the file in memory",
                  "It closes the file automatically when the block exits",
                  "It prevents all file-reading errors",
                  "It opens the file in write mode"
            ],
            "correctAnswer": 1,
            "explanation": "A context manager handles file cleanup, including when an exception occurs."
      },
      {
            "id": "pf-02",
            "question": "Which file mode appends content without deleting existing content?",
            "options": [
                  "`w`",
                  "`r`",
                  "`x`",
                  "`a`"
            ],
            "correctAnswer": 3,
            "explanation": "Append mode writes at the end of an existing file, creating it if necessary."
      },
      {
            "id": "pf-03",
            "question": "What does `json.load(file_object)` do?",
            "options": [
                  "Reads JSON from a file and converts it to Python objects",
                  "Converts a Python object into a JSON string",
                  "Checks whether a file is encrypted",
                  "Reads a file as raw binary only"
            ],
            "correctAnswer": 0,
            "explanation": "`json.load` parses JSON data from a file-like object."
      },
      {
            "id": "pf-04",
            "question": "Which exception commonly occurs when a requested file does not exist?",
            "options": [
                  "`ZeroDivisionError`",
                  "`KeyError`",
                  "`FileNotFoundError`",
                  "`IndentationError`"
            ],
            "correctAnswer": 2,
            "explanation": "A missing path commonly raises FileNotFoundError, a subclass of OSError."
      },
      {
            "id": "pf-05",
            "question": "Why should a program validate a file path received from a user?",
            "options": [
                  "To make every file publicly readable",
                  "To reduce path traversal and unintended file access risks",
                  "To disable operating-system permissions",
                  "To guarantee the file contains valid JSON"
            ],
            "correctAnswer": 1,
            "explanation": "Path validation and controlled directories help prevent access outside intended locations."
      }
],
  },
  {
    topicId: "git-fundamentals",
    passingScore: 80,
    questions: [
      {
            "id": "git-01",
            "question": "What is the purpose of the Git staging area?",
            "options": [
                  "To permanently publish changes to a remote repository",
                  "To select changes for the next commit",
                  "To store deleted files outside the repository",
                  "To execute project tests automatically"
            ],
            "correctAnswer": 1,
            "explanation": "The index separates selected changes from the working tree before committing."
      },
      {
            "id": "git-02",
            "question": "Which command creates a commit from staged changes?",
            "options": [
                  "`git status`",
                  "`git clone`",
                  "`git fetch`",
                  "`git commit`"
            ],
            "correctAnswer": 3,
            "explanation": "A commit records the staged snapshot in repository history."
      },
      {
            "id": "git-03",
            "question": "What is a Git branch primarily used for?",
            "options": [
                  "Developing a separate line of work",
                  "Encrypting repository contents",
                  "Replacing the remote server",
                  "Compressing every file in the project"
            ],
            "correctAnswer": 0,
            "explanation": "Branches allow work to progress independently before changes are integrated."
      },
      {
            "id": "git-04",
            "question": "What is the difference between `git fetch` and `git pull`?",
            "options": [
                  "`fetch` deletes local commits; `pull` restores them",
                  "`fetch` creates a branch; `pull` deletes one",
                  "`fetch` downloads remote updates; `pull` also integrates them",
                  "There is no difference"
            ],
            "correctAnswer": 2,
            "explanation": "Pull generally performs a fetch followed by integration, such as merge or rebase."
      },
      {
            "id": "git-05",
            "question": "Where should API keys and passwords normally be kept?",
            "options": [
                  "In a committed source file",
                  "Outside version control, using protected secrets or environment configuration",
                  "In a public README",
                  "In a Git commit message"
            ],
            "correctAnswer": 1,
            "explanation": "Secrets should not be committed; use an appropriate secret store and rotate exposed credentials."
      }
],
  },

];
