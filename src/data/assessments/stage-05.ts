import type { TopicAssessment } from "@/types/assessment";

export const stage05Assessments: TopicAssessment[] = [
  {
  "topicId": "os-kernel-architecture",
  "passingScore": 80,
  "questions": [
    {
      "id": "os-kernel-architecture-q1",
      "question": "What is the primary responsibility of an operating system kernel?",
      "options": [
        "Managing core hardware resources and providing essential services to software",
        "Rendering every application interface",
        "Replacing the computer's firmware",
        "Storing all user documents"
      ],
      "correctAnswer": 0,
      "explanation": "The kernel manages resources such as CPU time, memory, devices, and process execution while providing core operating-system services."
    },
    {
      "id": "os-kernel-architecture-q2",
      "question": "Which CPU execution mode normally allows the kernel to execute privileged instructions?",
      "options": [
        "User mode",
        "Kernel mode",
        "Guest mode",
        "Compatibility mode"
      ],
      "correctAnswer": 1,
      "explanation": "Kernel mode has elevated privileges that permit the operating system to perform protected operations."
    },
    {
      "id": "os-kernel-architecture-q3",
      "question": "What is the purpose of a device driver?",
      "options": [
        "To translate application documents",
        "To provide an interface between the operating system and a hardware device",
        "To replace the CPU scheduler",
        "To store user passwords"
      ],
      "correctAnswer": 1,
      "explanation": "Drivers allow the operating system to communicate with and control particular hardware devices."
    },
    {
      "id": "os-kernel-architecture-q4",
      "question": "Why does an operating system separate user mode from kernel mode?",
      "options": [
        "To prevent applications from directly performing unrestricted privileged operations",
        "To make all applications run as administrators",
        "To eliminate memory management",
        "To prevent the kernel from accessing hardware"
      ],
      "correctAnswer": 0,
      "explanation": "Privilege separation limits the damage a faulty or malicious user application can cause to the system."
    },
    {
      "id": "os-kernel-architecture-q5",
      "question": "What is a key characteristic of a monolithic kernel?",
      "options": [
        "Most core operating-system services execute within kernel space",
        "All services run as independent web applications",
        "It contains no device drivers",
        "It cannot manage memory"
      ],
      "correctAnswer": 0,
      "explanation": "A monolithic kernel includes many core services, such as drivers and filesystem components, in kernel space."
    }
  ]
},
  {
  "topicId": "system-calls",
  "passingScore": 80,
  "questions": [
    {
      "id": "system-calls-q1",
      "question": "What is a system call?",
      "options": [
        "A request by a program for a service provided by the operating-system kernel",
        "A command that always restarts the computer",
        "A hardware component that stores instructions",
        "A network protocol for browsing websites"
      ],
      "correctAnswer": 0,
      "explanation": "System calls provide a controlled interface through which applications request kernel services."
    },
    {
      "id": "system-calls-q2",
      "question": "Which operation commonly requires a system call?",
      "options": [
        "Opening a file through the operating system",
        "Changing text color inside an editor",
        "Calculating a local variable",
        "Comparing two integers"
      ],
      "correctAnswer": 0,
      "explanation": "File operations such as opening, reading, and writing files commonly require operating-system services accessed through system calls."
    },
    {
      "id": "system-calls-q3",
      "question": "Why do system calls involve a transition from user mode to kernel mode?",
      "options": [
        "The requested operation may require privileged access to protected resources",
        "Applications cannot perform arithmetic in user mode",
        "The CPU must switch to another physical computer",
        "Every system call installs a device driver"
      ],
      "correctAnswer": 0,
      "explanation": "The transition lets the kernel validate and perform privileged operations on behalf of an application."
    },
    {
      "id": "system-calls-q4",
      "question": "What is the difference between an API and a system call?",
      "options": [
        "An API is an interface available to programmers; it may use one or more system calls internally",
        "An API is hardware, while a system call is a file",
        "They are always exactly the same thing",
        "A system call is used only for network communication"
      ],
      "correctAnswer": 0,
      "explanation": "An API provides a programming interface. Its implementation may invoke system calls, but not every API call requires one."
    },
    {
      "id": "system-calls-q5",
      "question": "A program attempts to read a file for which it has no permission. What should the operating system normally do?",
      "options": [
        "Allow access because the program requested it",
        "Reject the operation and report an appropriate error",
        "Grant the program administrator privileges",
        "Disable the filesystem"
      ],
      "correctAnswer": 1,
      "explanation": "The kernel enforces access permissions and rejects unauthorized file operations."
    }
  ]
},
  {
  "topicId": "processes-threads",
  "passingScore": 80,
  "questions": [
    {
      "id": "processes-threads-q1",
      "question": "What is a process?",
      "options": [
        "A program in execution with its own managed resources and execution state",
        "A file that cannot run",
        "A physical CPU core",
        "A network cable"
      ],
      "correctAnswer": 0,
      "explanation": "A process is an executing program with an associated address space, resources, and operating-system-managed state."
    },
    {
      "id": "processes-threads-q2",
      "question": "How do threads within the same process generally differ from separate processes?",
      "options": [
        "Threads share the process's address space and resources, while separate processes have isolated address spaces by default",
        "Threads always run on separate computers",
        "Separate processes cannot execute concurrently",
        "Threads each require a separate operating-system installation"
      ],
      "correctAnswer": 0,
      "explanation": "Threads in one process share memory and many resources, whereas separate processes normally have separate virtual address spaces."
    },
    {
      "id": "processes-threads-q3",
      "question": "What information does an operating system need to save when switching the CPU from one process or thread to another?",
      "options": [
        "Execution context such as registers and program counter",
        "Only the desktop wallpaper",
        "The complete contents of every disk",
        "The user's browser history"
      ],
      "correctAnswer": 0,
      "explanation": "A context switch saves the current execution state so the scheduled process or thread can resume later."
    },
    {
      "id": "processes-threads-q4",
      "question": "What is a race condition?",
      "options": [
        "A situation where the result depends on the timing or ordering of concurrent operations",
        "A process that uses too much disk space",
        "A failure caused only by a slow internet connection",
        "A type of CPU cooling system"
      ],
      "correctAnswer": 0,
      "explanation": "Race conditions occur when concurrent operations access shared state and their ordering affects the outcome."
    },
    {
      "id": "processes-threads-q5",
      "question": "Why might a program use multiple threads?",
      "options": [
        "To support concurrent tasks and improve responsiveness or resource utilization",
        "To guarantee that every task runs faster",
        "To eliminate the need for synchronization",
        "To give each thread its own separate computer"
      ],
      "correctAnswer": 0,
      "explanation": "Multithreading can improve responsiveness and allow work to overlap, although synchronization and scheduling overhead must be considered."
    }
  ]
},
  {
  "topicId": "memory-management",
  "passingScore": 80,
  "questions": [
    {
      "id": "memory-management-q1",
      "question": "What is virtual memory?",
      "options": [
        "A memory-management abstraction that gives processes their own virtual address spaces",
        "A type of permanent storage that replaces every disk",
        "A CPU instruction set",
        "A method for disabling RAM"
      ],
      "correctAnswer": 0,
      "explanation": "Virtual memory provides each process with a logical address space that the operating system and hardware map to physical memory."
    },
    {
      "id": "memory-management-q2",
      "question": "What is the purpose of paging?",
      "options": [
        "To divide virtual and physical memory into fixed-size blocks for memory management",
        "To encrypt every file on disk",
        "To schedule network packets",
        "To replace CPU registers"
      ],
      "correctAnswer": 0,
      "explanation": "Paging divides memory into pages and frames, allowing flexible allocation and mapping of virtual memory."
    },
    {
      "id": "memory-management-q3",
      "question": "What happens when a process accesses a valid virtual-memory page that is not currently in physical memory?",
      "options": [
        "A page fault occurs, allowing the operating system to resolve the access",
        "The computer must always shut down",
        "The process automatically gains administrator privileges",
        "The page is permanently deleted"
      ],
      "correctAnswer": 0,
      "explanation": "A page fault signals that the requested page needs handling. The operating system may load it into RAM and update the page tables."
    },
    {
      "id": "memory-management-q4",
      "question": "Why is memory protection important between processes?",
      "options": [
        "It helps prevent one process from accessing another process's memory without authorization",
        "It makes all processes share one writable address space",
        "It removes the need for user accounts",
        "It prevents applications from using RAM"
      ],
      "correctAnswer": 0,
      "explanation": "Memory isolation limits unintended or unauthorized access between processes and helps contain application faults."
    },
    {
      "id": "memory-management-q5",
      "question": "What is thrashing in a virtual-memory system?",
      "options": [
        "Excessive paging activity that leaves little time for useful execution",
        "A process using a single CPU register",
        "A filesystem reaching its maximum filename length",
        "A network interface changing its address"
      ],
      "correctAnswer": 0,
      "explanation": "Thrashing occurs when memory pressure causes frequent page transfers, significantly reducing system performance."
    }
  ]
},
  {
  "topicId": "linux-users-groups",
  "passingScore": 80,
  "questions": [
    {
      "id": "linux-users-groups-q1",
      "question": "Which Linux file stores local user account information such as usernames and user IDs?",
      "options": [
        "/etc/passwd",
        "/etc/hosts",
        "/etc/fstab",
        "/var/log/syslog"
      ],
      "correctAnswer": 0,
      "explanation": "The /etc/passwd file contains account information, including usernames and UIDs. Modern systems generally store password hashes separately."
    },
    {
      "id": "linux-users-groups-q2",
      "question": "What is the main purpose of Linux groups?",
      "options": [
        "To organize users and manage shared permissions",
        "To assign a separate kernel to every user",
        "To encrypt all files automatically",
        "To replace process scheduling"
      ],
      "correctAnswer": 0,
      "explanation": "Groups let administrators assign permissions to collections of users rather than configuring every user independently."
    },
    {
      "id": "linux-users-groups-q3",
      "question": "What does a file's owner permission determine?",
      "options": [
        "What the owning user is allowed to do with the file",
        "Which network port the file uses",
        "How much CPU time the owner receives",
        "Whether the file is automatically backed up"
      ],
      "correctAnswer": 0,
      "explanation": "Linux permissions separately define access for the owner, group, and others."
    },
    {
      "id": "linux-users-groups-q4",
      "question": "A file has permissions rw-r----- . What access does the group receive?",
      "options": [
        "Read only",
        "Read and write",
        "Read and execute",
        "No access"
      ],
      "correctAnswer": 0,
      "explanation": "The middle three permission characters represent the group. In rw-r-----, they are r--, meaning read only."
    },
    {
      "id": "linux-users-groups-q5",
      "question": "Why should routine accounts avoid unnecessary sudo privileges?",
      "options": [
        "To reduce the impact of mistakes or compromised accounts",
        "To make every command run more slowly",
        "To prevent users from reading public files",
        "To disable audit records"
      ],
      "correctAnswer": 0,
      "explanation": "Limiting administrative privileges follows least privilege and reduces the potential impact of misuse or compromise."
    }
  ]
},
  {
  "topicId": "linux-process-management",
  "passingScore": 80,
  "questions": [
    {
      "id": "linux-process-management-q1",
      "question": "Which command is commonly used to display currently running processes in Linux?",
      "options": [
        "ps",
        "mkdir",
        "pwd",
        "touch"
      ],
      "correctAnswer": 0,
      "explanation": "The ps command displays information about active processes. Its options control the scope and format of the output."
    },
    {
      "id": "linux-process-management-q2",
      "question": "What does the PID identify in Linux?",
      "options": [
        "A process",
        "A filesystem",
        "A network cable",
        "A user group"
      ],
      "correctAnswer": 0,
      "explanation": "A process ID (PID) is a numeric identifier assigned to a process by the operating system."
    },
    {
      "id": "linux-process-management-q3",
      "question": "What is the purpose of the Linux process scheduler?",
      "options": [
        "To decide which runnable process or thread gets CPU time",
        "To assign IP addresses to network devices",
        "To encrypt user files",
        "To manage monitor brightness"
      ],
      "correctAnswer": 0,
      "explanation": "The scheduler allocates CPU execution time among runnable tasks according to scheduling policies."
    },
    {
      "id": "linux-process-management-q4",
      "question": "What is the difference between a process in a running state and one in a sleeping state?",
      "options": [
        "A running process is executing or eligible to execute, while a sleeping process is waiting for an event or resource",
        "A sleeping process has been permanently deleted",
        "A running process cannot be interrupted",
        "A sleeping process always has administrator privileges"
      ],
      "correctAnswer": 0,
      "explanation": "Process states describe execution and waiting conditions. A sleeping process is typically waiting for an event, such as I/O completion."
    },
    {
      "id": "linux-process-management-q5",
      "question": "Why should an administrator investigate a process consuming unusually high CPU for a long period?",
      "options": [
        "It may indicate a faulty application, excessive workload, or suspicious activity",
        "It proves the process is harmless",
        "It means the system has no active users",
        "It automatically indicates a hardware failure"
      ],
      "correctAnswer": 0,
      "explanation": "Unusually high CPU usage can have legitimate or suspicious causes. Administrators should investigate process identity, behavior, and context."
    }
  ]
},
  {
  "topicId": "linux-services-logging",
  "passingScore": 80,
  "questions": [
    {
      "id": "linux-services-logging-q1",
      "question": "What is the primary role of systemd on many modern Linux distributions?",
      "options": [
        "To initialize and manage system services and other system resources",
        "To compile every application automatically",
        "To replace the Linux kernel",
        "To manage only web browser tabs"
      ],
      "correctAnswer": 0,
      "explanation": "systemd is an init system and service manager that starts and supervises services and other system resources."
    },
    {
      "id": "linux-services-logging-q2",
      "question": "Which command is commonly used to inspect the status of a systemd service?",
      "options": [
        "systemctl status",
        "chmod status",
        "grep service",
        "fdisk status"
      ],
      "correctAnswer": 0,
      "explanation": "systemctl status displays the state and recent information about a specified service."
    },
    {
      "id": "linux-services-logging-q3",
      "question": "What is the purpose of journald?",
      "options": [
        "To collect and manage system and service log messages",
        "To assign user IDs",
        "To format storage devices",
        "To configure CPU scheduling"
      ],
      "correctAnswer": 0,
      "explanation": "systemd-journald collects and stores logs from the kernel, services, and other sources."
    },
    {
      "id": "linux-services-logging-q4",
      "question": "A service repeatedly fails to start. Which action is most useful as an initial diagnostic step?",
      "options": [
        "Inspect its service status and relevant logs",
        "Delete all system logs",
        "Give every user administrator privileges",
        "Disable the system firewall"
      ],
      "correctAnswer": 0,
      "explanation": "Service status and logs can reveal failure messages, dependencies, configuration errors, and other useful diagnostic information."
    },
    {
      "id": "linux-services-logging-q5",
      "question": "Why should important system logs be protected and retained according to an organization's policy?",
      "options": [
        "They support troubleshooting, security investigations, and accountability",
        "They make all software vulnerabilities disappear",
        "They replace the need for backups",
        "They guarantee that every service stays online"
      ],
      "correctAnswer": 0,
      "explanation": "Protected logs provide evidence of system activity and help administrators investigate failures and security events."
    }
  ]
},
  {
  "topicId": "linux-system-hardening",
  "passingScore": 80,
  "questions": [
    {
      "id": "linux-system-hardening-q1",
      "question": "What is the principle of least functionality in system hardening?",
      "options": [
        "Disable or remove unnecessary services, features, and software",
        "Enable every available network service",
        "Give all accounts root access",
        "Avoid installing security updates"
      ],
      "correctAnswer": 0,
      "explanation": "Reducing unnecessary functionality decreases the attack surface and limits exposed components."
    },
    {
      "id": "linux-system-hardening-q2",
      "question": "Why are timely security updates important for a Linux system?",
      "options": [
        "They can fix known vulnerabilities and improve software security",
        "They automatically encrypt every user file",
        "They remove the need for authentication",
        "They guarantee that no future vulnerability will exist"
      ],
      "correctAnswer": 0,
      "explanation": "Security updates often address known vulnerabilities. Organizations should apply them through a tested patch-management process."
    },
    {
      "id": "linux-system-hardening-q3",
      "question": "What is the security benefit of configuring a host firewall?",
      "options": [
        "It restricts network traffic according to defined rules",
        "It replaces all application permissions",
        "It guarantees that every incoming file is safe",
        "It prevents local users from executing programs"
      ],
      "correctAnswer": 0,
      "explanation": "A host firewall can reduce exposure by allowing only required network communications."
    },
    {
      "id": "linux-system-hardening-q4",
      "question": "Why should SSH password authentication often be restricted or replaced with stronger authentication methods where practical?",
      "options": [
        "To reduce exposure to password guessing and stolen-password attacks",
        "To make remote administration impossible",
        "To allow anonymous administrator access",
        "To disable encrypted connections"
      ],
      "correctAnswer": 0,
      "explanation": "Stronger SSH authentication options, combined with access restrictions and monitoring, reduce the risks associated with password-based remote access."
    },
    {
      "id": "linux-system-hardening-q5",
      "question": "An organization discovers that a server has an unnecessary service listening on a network interface. What is the most appropriate hardening response?",
      "options": [
        "Review its business need and disable it if unnecessary",
        "Expose it to every network",
        "Ignore it because the service is installed by the operating system",
        "Grant it unrestricted administrator access"
      ],
      "correctAnswer": 0,
      "explanation": "Services should be enabled only when required. Changes should be reviewed and tested to avoid disrupting legitimate operations."
    }
  ]
},
  {
  "topicId": "windows-architecture",
  "passingScore": 80,
  "questions": [
    {
      "id": "windows-architecture-q1",
      "question": "Which Windows component is responsible for core operating-system functions such as scheduling and memory management?",
      "options": [
        "The Windows kernel",
        "File Explorer",
        "The desktop wallpaper service",
        "The Recycle Bin"
      ],
      "correctAnswer": 0,
      "explanation": "The Windows kernel manages fundamental operating-system functions, including scheduling, memory, and low-level hardware interaction."
    },
    {
      "id": "windows-architecture-q2",
      "question": "What is the purpose of the Windows Registry?",
      "options": [
        "To store configuration settings for Windows and applications",
        "To store only user-created documents",
        "To replace the filesystem",
        "To manage physical network cables"
      ],
      "correctAnswer": 0,
      "explanation": "The Registry is a hierarchical database used by Windows and applications to store configuration information."
    },
    {
      "id": "windows-architecture-q3",
      "question": "What is the main purpose of Windows services?",
      "options": [
        "To provide background functionality, often without direct user interaction",
        "To display only desktop icons",
        "To replace all user applications",
        "To store CPU instructions permanently"
      ],
      "correctAnswer": 0,
      "explanation": "Windows services perform background tasks such as networking, updates, and other system functions."
    },
    {
      "id": "windows-architecture-q4",
      "question": "What is the role of the Windows Security Reference Monitor?",
      "options": [
        "To enforce access-control decisions for protected system objects",
        "To render graphical windows",
        "To compress all user files",
        "To assign Wi-Fi frequencies"
      ],
      "correctAnswer": 0,
      "explanation": "The Security Reference Monitor is part of Windows security architecture and helps enforce access checks on protected objects."
    },
    {
      "id": "windows-architecture-q5",
      "question": "Why is understanding Windows architecture useful for security analysis?",
      "options": [
        "It helps analysts understand security boundaries, processes, services, and access-control mechanisms",
        "It allows analysts to bypass every security control",
        "It eliminates the need for event logs",
        "It makes all applications run with identical privileges"
      ],
      "correctAnswer": 0,
      "explanation": "Understanding the architecture helps defenders interpret system behavior, investigate events, and configure security controls appropriately."
    }
  ]
},
  {
    "topicId": "windows-accounts-permissions",
    "passingScore": 80,
    "questions": [
      {
            "id": "windows-accounts-permissions-q1",
            "question": "What is the main purpose of a Windows user account?",
            "options": [
                  "To identify a user and associate activity with that identity",
                  "To automatically encrypt every file on the computer",
                  "To replace the operating system kernel",
                  "To assign an IP address to the computer"
            ],
            "correctAnswer": 0,
            "explanation": "User accounts provide identities used for authentication, authorization, and accountability."
      },
      {
            "id": "windows-accounts-permissions-q2",
            "question": "Which principle should guide assignment of Windows permissions?",
            "options": [
                  "Give every user full control",
                  "Grant only the access needed for assigned tasks",
                  "Use the same account for all employees",
                  "Disable permission checks for trusted users"
            ],
            "correctAnswer": 1,
            "explanation": "Least privilege limits the impact of mistakes or compromised accounts."
      },
      {
            "id": "windows-accounts-permissions-q3",
            "question": "What is the purpose of a Windows security group?",
            "options": [
                  "To group users or computers so permissions can be assigned collectively",
                  "To store browser history",
                  "To replace individual user identities",
                  "To automatically install operating-system updates"
            ],
            "correctAnswer": 0,
            "explanation": "Groups simplify access administration by allowing permissions to be assigned to a set of accounts."
      },
      {
            "id": "windows-accounts-permissions-q4",
            "question": "A user can read a shared folder but cannot modify its files. What does this most likely indicate?",
            "options": [
                  "The user has read access but lacks the required write or modify permission",
                  "The user's account has been deleted",
                  "The computer has no network connection",
                  "The folder is necessarily encrypted"
            ],
            "correctAnswer": 0,
            "explanation": "Read and modify are distinct permissions; access depends on the permissions that apply to the user."
      },
      {
            "id": "windows-accounts-permissions-q5",
            "question": "Why should administrators avoid using a shared administrator account?",
            "options": [
                  "It makes activity harder to attribute to a specific person",
                  "It prevents Windows from creating user profiles",
                  "It disables all file permissions",
                  "It makes password policies unnecessary"
            ],
            "correctAnswer": 0,
            "explanation": "Individual accounts improve accountability and make auditing and access revocation more reliable."
      }
]
  },
  {
    "topicId": "windows-security-controls",
    "passingScore": 80,
    "questions": [
      {
            "id": "windows-security-controls-q1",
            "question": "What is the primary role of Microsoft Defender Firewall?",
            "options": [
                  "To control network traffic according to configured rules",
                  "To manage user profile pictures",
                  "To replace disk encryption",
                  "To create system restore points automatically"
            ],
            "correctAnswer": 0,
            "explanation": "A host firewall filters network connections based on rules such as direction, protocol, and application."
      },
      {
            "id": "windows-security-controls-q2",
            "question": "What security benefit does BitLocker provide?",
            "options": [
                  "Full-volume encryption that helps protect data if a device is lost or stolen",
                  "Automatic removal of malicious email",
                  "Centralized password sharing",
                  "Detection of every possible software vulnerability"
            ],
            "correctAnswer": 0,
            "explanation": "BitLocker encrypts supported storage volumes, helping protect data at rest."
      },
      {
            "id": "windows-security-controls-q3",
            "question": "Why are operating-system security updates important?",
            "options": [
                  "They can fix known vulnerabilities and security defects",
                  "They guarantee that phishing emails cannot arrive",
                  "They remove the need for backups",
                  "They make every application trustworthy"
            ],
            "correctAnswer": 0,
            "explanation": "Security updates often address vulnerabilities that could otherwise be exploited."
      },
      {
            "id": "windows-security-controls-q4",
            "question": "What is the purpose of User Account Control (UAC)?",
            "options": [
                  "To help prevent unauthorized changes by prompting for approval or elevation",
                  "To encrypt network traffic between all websites",
                  "To automatically approve every administrator action",
                  "To manage wireless network channels"
            ],
            "correctAnswer": 0,
            "explanation": "UAC helps ensure that actions requiring elevated privileges receive appropriate approval."
      },
      {
            "id": "windows-security-controls-q5",
            "question": "A workstation should allow remote administration only from an approved management network. Which control best supports this?",
            "options": [
                  "A narrowly scoped firewall rule restricting the permitted source network",
                  "Disabling all local user accounts",
                  "Making every folder publicly readable",
                  "Turning off security logging"
            ],
            "correctAnswer": 0,
            "explanation": "Restricting remote access by source network reduces unnecessary exposure."
      }
]
  },
  {
    "topicId": "virtual-machines-hypervisors",
    "passingScore": 80,
    "questions": [
      {
            "id": "virtual-machines-hypervisors-q1",
            "question": "What is a hypervisor?",
            "options": [
                  "Software or firmware that creates and manages virtual machines",
                  "A tool used only to edit source code",
                  "A type of encrypted file format",
                  "A protocol for sending email"
            ],
            "correctAnswer": 0,
            "explanation": "A hypervisor allocates and manages physical resources for virtual machines."
      },
      {
            "id": "virtual-machines-hypervisors-q2",
            "question": "What is a key difference between a Type 1 and Type 2 hypervisor?",
            "options": [
                  "Type 1 runs directly on host hardware; Type 2 runs on a host operating system",
                  "Type 1 supports only Linux; Type 2 supports only Windows",
                  "Type 1 is always free; Type 2 is always paid",
                  "Type 1 cannot run multiple virtual machines"
            ],
            "correctAnswer": 0,
            "explanation": "Type 1 hypervisors run on hardware, while Type 2 hypervisors run as applications on a host OS."
      },
      {
            "id": "virtual-machines-hypervisors-q3",
            "question": "Why should a virtual machine used for testing be kept isolated from sensitive systems?",
            "options": [
                  "To reduce the chance that test activity affects production systems or data",
                  "To make the virtual machine use more memory",
                  "To prevent the host from starting",
                  "To eliminate the need for software updates"
            ],
            "correctAnswer": 0,
            "explanation": "Isolation helps contain mistakes and limits unintended access to other systems."
      },
      {
            "id": "virtual-machines-hypervisors-q4",
            "question": "What is a snapshot commonly used for in a virtual-machine environment?",
            "options": [
                  "To capture a point-in-time state that can help with rollback",
                  "To permanently increase the physical CPU speed",
                  "To replace all system backups",
                  "To publish the virtual machine to the internet"
            ],
            "correctAnswer": 0,
            "explanation": "Snapshots can preserve a VM state for testing and recovery, but they are not a substitute for independent backups."
      },
      {
            "id": "virtual-machines-hypervisors-q5",
            "question": "Which practice improves the security of a virtual-machine host?",
            "options": [
                  "Keep the hypervisor updated and restrict administrative access",
                  "Share the host administrator password with all users",
                  "Disable host security monitoring",
                  "Connect every virtual machine to every network by default"
            ],
            "correctAnswer": 0,
            "explanation": "A patched host with tightly controlled administration reduces risks to the virtualization environment."
      }
]
  },
  {
    "topicId": "containers-isolation",
    "passingScore": 80,
    "questions": [
  {
    "question": "What provides the primary isolation boundary between ordinary containers running on the same host?",
    "options": [
      "Each container has its own independent physical CPU",
      "Kernel mechanisms such as namespaces and control groups",
      "A separate operating-system kernel for every container",
      "The container image's package manager"
    ],
    "correctAnswer": 1,
    "explanation": "Containers commonly share the host kernel. Namespaces isolate views of system resources, while control groups manage and limit resource usage.",
    "id": "containers-isolation-q1"
  },
  {
    "question": "Which statement best distinguishes a virtual machine from a typical container?",
    "options": [
      "A virtual machine normally runs its own guest operating-system kernel",
      "A container always requires a separate physical computer",
      "A virtual machine cannot run applications",
      "Containers always include a complete guest operating system"
    ],
    "correctAnswer": 0,
    "explanation": "A VM virtualizes hardware and runs a guest operating system. Containers generally isolate processes while sharing the host kernel.",
    "id": "containers-isolation-q2"
  },
  {
    "question": "Why should an organization avoid running an application container as root when it does not need elevated privileges?",
    "options": [
      "Root automatically encrypts every file in the container",
      "It prevents the container from using network connections",
      "It can reduce the impact of a compromise by limiting available privileges",
      "It gives the container a separate kernel"
    ],
    "correctAnswer": 2,
    "explanation": "Running with the minimum required privileges reduces the potential impact of application vulnerabilities or configuration mistakes.",
    "id": "containers-isolation-q3"
  },
  {
    "question": "A team discovers that an API key was copied into a container image during its build. What is the best corrective approach?",
    "options": [
      "Rename the image so the key is harder to find",
      "Move the key into a properly managed runtime secret and rotate the exposed key",
      "Make the image publicly readable",
      "Store another copy of the key in the application's source code"
    ],
    "correctAnswer": 1,
    "explanation": "Secrets should not be embedded in images. Remove the exposed secret, rotate it, and provide credentials through an appropriate secret-management mechanism.",
    "id": "containers-isolation-q4"
  },
  {
    "question": "What is the main security benefit of using a read-only container filesystem when an application supports it?",
    "options": [
      "It prevents all possible vulnerabilities",
      "It gives the application unrestricted administrator access",
      "It eliminates the need for software updates",
      "It reduces opportunities for unauthorized changes to the container's filesystem"
    ],
    "correctAnswer": 3,
    "explanation": "A read-only filesystem limits persistent modifications and can reduce the impact of compromised application processes. It is one layer of defense, not a complete security solution.",
    "id": "containers-isolation-q5"
  }
]
  }
];
