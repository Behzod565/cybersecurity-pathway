import type { Stage } from "@/types/curriculum";

export const foundationStages: Stage[] = [
  {
    id: "computing-foundations",
    number: 1,
    title: "Computing Foundations",
    description:
      "Understand computer systems, operating systems, command-line environments, scripting and development tools.",
    difficulty: "Beginner",
    modules: [
      {
        id: "computer-systems",
        title: "Computer Systems",
        description: "Learn how computer hardware and software work together.",
        topics: [
          {
            id: "computer-architecture",
            title: "Computer Architecture",
            description: "Understand the main components and organization of a computer system.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Identify the roles of the CPU, RAM and storage.",
              "Explain the difference between hardware and software.",
              "Understand the basic fetch-decode-execute cycle.",
            ],
            prerequisites: [],
            exercises: [
              "Draw a basic computer architecture diagram.",
              "Explain how a program is executed by a CPU.",
            ],
            completionCriteria: [
              "Correctly explain the function of major computer components.",
              "Complete a basic computer architecture assessment.",
            ],
          },
          {
            id: "operating-system-concepts",
            title: "Operating System Concepts",
            description: "Explore processes, memory management, filesystems and user permissions.",
            difficulty: "Beginner",
            estimatedHours: 4,
            objectives: [
              "Explain the role of an operating system.",
              "Understand processes and threads.",
              "Describe basic memory and filesystem management.",
              "Explain users, groups and permissions.",
            ],
            prerequisites: ["computer-architecture"],
            exercises: [
              "Compare the main features of Linux and Windows.",
              "Identify running processes on your own computer.",
            ],
            completionCriteria: [
              "Explain the purpose of an operating system.",
              "Distinguish processes from files and threads.",
            ],
          },
        ],
      },
      {
        id: "linux-fundamentals",
        title: "Linux Fundamentals",
        description: "Develop confidence using Linux and its command-line environment.",
        topics: [
          {
            id: "linux-filesystem",
            title: "Linux Filesystem",
            description: "Understand directories, file organization and filesystem navigation.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Understand the Linux directory hierarchy.",
              "Navigate directories using the terminal.",
              "Understand absolute and relative paths.",
            ],
            prerequisites: ["operating-system-concepts"],
            exercises: [
              "Explore your home directory.",
              "Navigate through the Linux filesystem.",
              "Identify important system directories.",
            ],
            completionCriteria: [
              "Navigate directories independently.",
              "Explain the purpose of common Linux directories.",
            ],
          },
          {
            id: "linux-command-line",
            title: "Linux Command Line",
            description: "Learn essential commands for everyday system administration and file management.",
            difficulty: "Beginner",
            estimatedHours: 5,
            objectives: [
              "Understand command syntax and arguments.",
              "Use commands to inspect files and directories.",
              "Understand standard input, output and error.",
              "Understand basic command pipelines.",
            ],
            prerequisites: ["linux-filesystem"],
            exercises: [
              "Practice listing and inspecting files in your own environment.",
              "Use command pipelines to organize command output.",
              "Create and manage a small personal project directory.",
            ],
            completionCriteria: [
              "Complete basic filesystem tasks using the terminal.",
              "Explain how command pipelines work.",
            ],
          },
          {
            id: "linux-permissions",
            title: "Linux Users and Permissions",
            description: "Understand ownership, groups and access-control permissions.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Explain users and groups.",
              "Interpret read, write and execute permissions.",
              "Understand file ownership.",
              "Explain the principle of least privilege.",
            ],
            prerequisites: ["linux-command-line"],
            exercises: [
              "Inspect permissions on files in your own home directory.",
              "Compare permissions for files and directories.",
            ],
            completionCriteria: [
              "Interpret common Linux permission representations.",
              "Explain why least privilege matters.",
            ],
          },
        ],
      },
      {
        id: "programming-foundations",
        title: "Programming Foundations",
        description: "Develop the basic programming skills needed for security engineering.",
        topics: [
          {
            id: "python-fundamentals",
            title: "Python Fundamentals",
            description: "Learn Python syntax, variables, data types and control flow.",
            difficulty: "Beginner",
            estimatedHours: 6,
            objectives: [
              "Understand variables and data types.",
              "Use conditions and loops.",
              "Write and call functions.",
              "Work with lists and dictionaries.",
            ],
            prerequisites: [],
            exercises: [
              "Build a simple command-line calculator.",
              "Write a program that analyzes a small text file.",
            ],
            completionCriteria: [
              "Write a small Python program independently.",
              "Demonstrate correct use of functions and data structures.",
            ],
          },
          {
            id: "python-file-processing",
            title: "Python File Processing",
            description: "Work with files, structured data and exceptions.",
            difficulty: "Beginner",
            estimatedHours: 4,
            objectives: [
              "Read and write text files.",
              "Understand CSV and JSON formats.",
              "Handle common exceptions.",
              "Organize code into reusable functions.",
            ],
            prerequisites: ["python-fundamentals"],
            exercises: [
              "Build a program that summarizes a sample log file.",
              "Read and process a small JSON dataset.",
            ],
            completionCriteria: [
              "Successfully process a sample file.",
              "Handle invalid input without unexpected program failure.",
            ],
          },
        ],
      },
      {
        id: "development-tools",
        title: "Development Tools",
        description: "Learn the tools used to develop, manage and document software projects.",
        topics: [
          {
            id: "git-fundamentals",
            title: "Git and Version Control",
            description: "Understand version control and manage your own software projects.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Understand repositories and commits.",
              "Explain branches and merging.",
              "Use Git to track project changes.",
              "Understand the purpose of a .gitignore file.",
            ],
            prerequisites: ["python-fundamentals"],
            exercises: [
              "Create a local Git repository.",
              "Make several commits to a practice project.",
              "Create a branch and merge it.",
            ],
            completionCriteria: [
              "Manage a small project using Git.",
              "Explain the difference between a commit and a branch.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "computer-networking",
    number: 2,
    title: "Computer Networking",
    description:
      "Understand how devices communicate, how networks are structured and how internet protocols work.",
    difficulty: "Beginner",
    modules: [
      {
        id: "networking-fundamentals",
        title: "Networking Fundamentals",
        description: "Learn network structures, communication models and common terminology.",
        topics: [
          {
            id: "network-types",
            title: "Network Types and Topologies",
            description: "Explore LAN, WAN and common network topologies.",
            difficulty: "Beginner",
            estimatedHours: 2,
            objectives: [
              "Distinguish LAN, WAN and other network types.",
              "Understand common network topologies.",
              "Explain the roles of clients and servers.",
            ],
            prerequisites: [],
            exercises: [
              "Draw a simple home or school network diagram.",
              "Identify the network devices in your diagram.",
            ],
            completionCriteria: [
              "Explain differences between LAN and WAN.",
              "Identify common network topologies.",
            ],
          },
          {
            id: "osi-model",
            title: "OSI Model",
            description: "Understand the seven-layer model of network communication.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Identify all seven OSI layers.",
              "Explain the responsibilities of each layer.",
              "Understand encapsulation and decapsulation.",
            ],
            prerequisites: ["network-types"],
            exercises: [
              "Create a diagram of the seven OSI layers.",
              "Classify common networking protocols by layer.",
            ],
            completionCriteria: [
              "Recall all seven layers in order.",
              "Explain the purpose of each layer.",
            ],
          },
          {
            id: "tcp-ip-model",
            title: "TCP/IP Model",
            description: "Understand the practical networking model used by the internet.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Identify the TCP/IP model layers.",
              "Compare the TCP/IP and OSI models.",
              "Understand how protocols operate across layers.",
            ],
            prerequisites: ["osi-model"],
            exercises: [
              "Map TCP/IP layers to OSI layers.",
              "Explain how a web request moves through the networking stack.",
            ],
            completionCriteria: [
              "Compare both networking models accurately.",
              "Explain basic protocol encapsulation.",
            ],
          },
        ],
      },
      {
        id: "network-addressing",
        title: "Network Addressing",
        description: "Learn how devices are identified and addressed on networks.",
        topics: [
          {
            id: "ipv4-addressing",
            title: "IPv4 Addressing",
            description: "Understand IPv4 addresses, subnet masks and network identification.",
            difficulty: "Beginner",
            estimatedHours: 4,
            objectives: [
              "Understand IPv4 address structure.",
              "Distinguish private and public IPv4 addresses.",
              "Explain the purpose of subnet masks.",
            ],
            prerequisites: ["tcp-ip-model"],
            exercises: [
              "Identify private and public addresses in practice examples.",
              "Interpret basic subnet masks.",
            ],
            completionCriteria: [
              "Explain IPv4 addressing.",
              "Correctly classify common private address ranges.",
            ],
          },
          {
            id: "subnetting",
            title: "Subnetting Fundamentals",
            description: "Understand how networks are divided into smaller address spaces.",
            difficulty: "Intermediate",
            estimatedHours: 5,
            objectives: [
              "Understand CIDR notation.",
              "Calculate basic network and host ranges.",
              "Explain why subnetting is useful.",
            ],
            prerequisites: ["ipv4-addressing"],
            exercises: [
              "Solve basic subnetting practice problems.",
              "Determine the network address of a given IPv4 prefix.",
            ],
            completionCriteria: [
              "Solve basic subnetting exercises accurately.",
              "Explain the relationship between prefix length and host capacity.",
            ],
          },
          {
            id: "ipv6-fundamentals",
            title: "IPv6 Fundamentals",
            description: "Explore IPv6 addressing and its role in modern networks.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Understand IPv6 address notation.",
              "Explain differences between IPv4 and IPv6.",
              "Recognize common IPv6 address types.",
            ],
            prerequisites: ["ipv4-addressing"],
            exercises: [
              "Read and interpret example IPv6 addresses.",
              "Compare IPv4 and IPv6 address representations.",
            ],
            completionCriteria: [
              "Identify basic IPv6 address types.",
              "Explain why IPv6 was developed.",
            ],
          },
        ],
      },
      {
        id: "network-protocols",
        title: "Network Protocols",
        description: "Understand the protocols that enable communication across networks.",
        topics: [
          {
            id: "tcp-udp",
            title: "TCP and UDP",
            description: "Compare connection-oriented and connectionless transport protocols.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Explain the purpose of TCP and UDP.",
              "Understand reliability and connection management.",
              "Compare typical use cases.",
            ],
            prerequisites: ["tcp-ip-model"],
            exercises: [
              "Classify common applications by their transport protocol.",
              "Compare TCP and UDP using a comparison table.",
            ],
            completionCriteria: [
              "Explain the main differences between TCP and UDP.",
              "Identify suitable use cases for both protocols.",
            ],
          },
          {
            id: "dns",
            title: "Domain Name System",
            description: "Understand how domain names are translated into network addresses.",
            difficulty: "Beginner",
            estimatedHours: 2,
            objectives: [
              "Explain the purpose of DNS.",
              "Understand basic DNS record types.",
              "Describe the general DNS resolution process.",
            ],
            prerequisites: ["tcp-udp"],
            exercises: [
              "Identify common DNS record types.",
              "Draw a simplified DNS resolution diagram.",
            ],
            completionCriteria: [
              "Explain how DNS resolution works.",
              "Distinguish common DNS records.",
            ],
          },
          {
            id: "http-https",
            title: "HTTP and HTTPS",
            description: "Understand web communication, requests, responses and encrypted transport.",
            difficulty: "Beginner",
            estimatedHours: 3,
            objectives: [
              "Understand HTTP request and response structure.",
              "Identify common HTTP methods and status codes.",
              "Explain the role of HTTPS and TLS.",
            ],
            prerequisites: ["tcp-udp", "dns"],
            exercises: [
              "Inspect the structure of example HTTP requests.",
              "Compare HTTP and HTTPS at a conceptual level.",
            ],
            completionCriteria: [
              "Explain the request-response model.",
              "Describe how HTTPS protects communication.",
            ],
          },
        ],
      },
    ],
  },
];
