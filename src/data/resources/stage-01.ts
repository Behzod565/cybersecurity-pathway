
import type { LearningResource } from "@/types/curriculum";

export const stage01Resources: Record<string, LearningResource[]> = {
  "computer-architecture": [
    {
      id: "cs50-computer-systems",
      title: "CS50's Introduction to Computer Science",
      provider: "Harvard University",
      url: "https://cs50.harvard.edu/x/",
      type: "Course",
      access: "Free",
      description:
        "Learn how computers work, how programs execute and how hardware and software interact.",
      estimatedMinutes: 120,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "mit-computation-structures",
      title: "Computation Structures",
      provider: "MIT",
      url: "https://computationstructures.org/",
      type: "Course",
      access: "Free",
      description:
        "Explore digital logic, processors, computer architecture and the relationship between hardware and software.",
      estimatedMinutes: 120,
      requiresAccount: false,
      language: "English",
    },
  ],

  "operating-system-concepts": [
    {
      id: "ostep-book",
      title: "Operating Systems: Three Easy Pieces",
      provider: "University of Wisconsin–Madison",
      url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
      type: "Book",
      access: "Free",
      description:
        "A comprehensive introduction to operating-system concepts, including processes, memory and storage.",
      estimatedMinutes: 180,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "uic-operating-systems-notes",
      title: "Operating Systems Course Notes",
      provider: "University of Illinois Chicago",
      url: "https://www.cs.uic.edu/~jbell/CourseNotes/OperatingSystems/",
      type: "Documentation",
      access: "Free",
      description:
        "Complement OSTEP with university-level notes on processes, memory, storage and operating-system design.",
      estimatedMinutes: 90,
      requiresAccount: false,
      language: "English",
    },
  ],

  "linux-filesystem": [
    {
      id: "linux-filesystem-hierarchy",
      title: "Filesystem Hierarchy Standard",
      provider: "Linux Foundation",
      url: "https://refspecs.linuxfoundation.org/FHS_3.0/fhs/index.html",
      type: "Documentation",
      access: "Free",
      description:
        "Understand the standard Linux directory hierarchy and the purpose of important directories.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "linux-hier-manual",
      title: "Linux Filesystem Hierarchy Manual",
      provider: "Linux man-pages Project",
      url: "https://man7.org/linux/man-pages/man7/hier.7.html",
      type: "Documentation",
      access: "Free",
      description:
        "Consult the Linux manual for the standard filesystem hierarchy and the purpose of system directories.",
      estimatedMinutes: 30,
      requiresAccount: false,
      language: "English",
    },
  ],

  "linux-command-line": [
    {
      id: "linux-command-line-tutorial",
      title: "The Linux Command Line",
      provider: "William Shotts",
      url: "https://linuxcommand.org/tlcl.php",
      type: "Book",
      access: "Free",
      description:
        "Learn shell commands, filesystem navigation, pipelines and command-line fundamentals.",
      estimatedMinutes: 120,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "overthewire-bandit",
      title: "Bandit Wargame",
      provider: "OverTheWire",
      url: "https://overthewire.org/wargames/bandit/",
      type: "Interactive Lab",
      access: "Free",
      description:
        "Practice Linux command-line fundamentals through beginner-friendly, authorized terminal challenges.",
      estimatedMinutes: 120,
      requiresAccount: false,
      language: "English",
    },
  ],

  "linux-permissions": [
    {
      id: "linux-permissions-guide",
      title: "Linux File Permissions",
      provider: "Linux Documentation Project",
      url: "https://tldp.org/LDP/GNU-Linux-Tools-Summary/html/x9543.htm",
      type: "Documentation",
      access: "Free",
      description:
        "Study Linux file ownership, permission bits and access-control fundamentals.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "linux-chmod-manual",
      title: "chmod Manual",
      provider: "Linux man-pages Project",
      url: "https://man7.org/linux/man-pages/man1/chmod.1.html",
      type: "Documentation",
      access: "Free",
      description:
        "Understand symbolic and numeric permission modes and how chmod changes file permissions.",
      estimatedMinutes: 30,
      requiresAccount: false,
      language: "English",
    },
  ],

  "python-fundamentals": [
    {
      id: "python-for-everybody",
      title: "Python for Everybody",
      provider: "University of Michigan",
      url: "https://www.py4e.com/lessons/",
      type: "Course",
      access: "Free",
      description:
        "Learn Python fundamentals through lessons, programming exercises and assessments.",
      estimatedMinutes: 120,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "python-official-tutorial",
      title: "The Python Tutorial",
      provider: "Python Software Foundation",
      url: "https://docs.python.org/3/tutorial/",
      type: "Documentation",
      access: "Free",
      description:
        "Use the official Python tutorial to study syntax, data structures, functions, modules and exceptions.",
      estimatedMinutes: 120,
      requiresAccount: false,
      language: "English",
    },
  ],

  "python-file-processing": [
    {
      id: "python-file-io",
      title: "Reading and Writing Files",
      provider: "Python Software Foundation",
      url: "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files",
      type: "Documentation",
      access: "Free",
      description:
        "Learn how to open, read, write and manage files using Python.",
      estimatedMinutes: 60,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "python-csv",
      title: "CSV File Reading and Writing",
      provider: "Python Software Foundation",
      url: "https://docs.python.org/3/library/csv.html",
      type: "Documentation",
      access: "Free",
      description:
        "Practice processing structured data using Python's built-in CSV module.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
  ],

  "git-fundamentals": [
    {
      id: "pro-git-book",
      title: "Pro Git",
      provider: "Scott Chacon and Ben Straub",
      url: "https://git-scm.com/book/en/v2",
      type: "Book",
      access: "Free",
      description:
        "Learn version control, repositories, commits, branches and collaboration workflows.",
      estimatedMinutes: 120,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "git-official-tutorial",
      title: "Git Tutorial",
      provider: "Git Project",
      url: "https://git-scm.com/docs/gittutorial",
      type: "Documentation",
      access: "Free",
      description:
        "Reinforce Git fundamentals with the official tutorial covering repositories, commits and basic workflows.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
  ],
};
