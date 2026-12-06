import type { Stage } from "@/types/curriculum";

export const operatingSystemsSecurityStage: Stage = {
  id: "operating-systems-security",
  number: 5,
  title: "Operating Systems & System Security",
  description:
    "Understand operating system architecture, Linux and Windows internals, system security controls, virtualization and isolation.",
  difficulty: "Intermediate",
  modules: [
    {
      id: "os-architecture",
      title: "Operating System Architecture",
      description:
        "Study the core components of operating systems and how software interacts with hardware.",
      topics: [
        {
          id: "os-kernel-architecture",
          title: "Kernel Architecture",
          description:
            "Understand the role of the kernel, kernel space, user space and major operating system architectures.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Explain the role and responsibilities of an operating system kernel.",
            "Distinguish kernel space from user space.",
            "Compare monolithic, microkernel and hybrid architectures.",
            "Understand how operating systems manage hardware resources.",
          ],
          prerequisites: ["operating-system-concepts", "computer-architecture"],
          exercises: [
            "Compare Linux and Windows kernel architecture at a conceptual level.",
            "Create a diagram showing interactions between applications, system calls and the kernel.",
            "Identify which operating system responsibilities require kernel privileges.",
          ],
          completionCriteria: [
            "Explain the main responsibilities of an operating system kernel.",
            "Distinguish kernel mode and user mode.",
            "Compare major kernel architecture approaches.",
          ],
        },
        {
          id: "system-calls",
          title: "System Calls and APIs",
          description:
            "Learn how applications request operating system services through system calls and APIs.",
          difficulty: "Intermediate",
          estimatedHours: 3,
          objectives: [
            "Explain why applications need system calls.",
            "Understand the relationship between APIs and system calls.",
            "Recognize common file, process and memory system calls.",
            "Understand privilege transitions between user and kernel mode.",
          ],
          prerequisites: ["os-kernel-architecture", "c-fundamentals"],
          exercises: [
            "Explore basic system-call documentation.",
            "Observe system-call activity in a harmless local program.",
            "Map common application operations to operating system services.",
          ],
          completionCriteria: [
            "Explain how a system call works.",
            "Distinguish an API from a system call.",
            "Identify common categories of system calls.",
          ],
        },
        {
          id: "processes-threads",
          title: "Processes and Threads",
          description:
            "Understand process creation, execution states, scheduling and multithreading.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Distinguish processes and threads.",
            "Explain process states and context switching.",
            "Understand process scheduling.",
            "Recognize common inter-process communication methods.",
          ],
          prerequisites: ["os-kernel-architecture", "python-oop"],
          exercises: [
            "Inspect process information using standard operating system tools.",
            "Create a simple program that demonstrates concurrent tasks.",
            "Draw a process state transition diagram.",
          ],
          completionCriteria: [
            "Explain the lifecycle of a process.",
            "Compare processes and threads.",
            "Describe scheduling and context switching.",
          ],
        },
        {
          id: "memory-management",
          title: "Memory Management",
          description:
            "Study virtual memory, address spaces, paging, memory allocation and memory protection.",
          difficulty: "Advanced",
          estimatedHours: 6,
          objectives: [
            "Explain virtual and physical memory.",
            "Understand paging and page tables.",
            "Describe memory allocation and address spaces.",
            "Explain memory isolation and protection.",
          ],
          prerequisites: ["os-kernel-architecture", "c-pointers-memory"],
          exercises: [
            "Draw a simplified virtual memory translation diagram.",
            "Inspect memory usage using operating system monitoring tools.",
            "Compare stack, heap and static memory regions.",
          ],
          completionCriteria: [
            "Explain virtual memory and paging.",
            "Distinguish major memory regions.",
            "Describe how operating systems isolate process memory.",
          ],
        },
      ],
    },
    {
      id: "linux-internals-security",
      title: "Linux Internals & Security",
      description:
        "Develop a deeper understanding of Linux administration, system services, permissions and defensive security.",
      topics: [
        {
          id: "linux-users-groups",
          title: "Linux Users and Groups",
          description:
            "Understand Linux account management, groups, privileged accounts and identity-related configuration.",
          difficulty: "Intermediate",
          estimatedHours: 3,
          objectives: [
            "Explain Linux users, groups and account identifiers.",
            "Understand privileged and regular accounts.",
            "Describe account configuration files.",
            "Apply least privilege to account management.",
          ],
          prerequisites: ["linux-permissions", "identity-management"],
          exercises: [
            "Inspect user and group information on your own Linux environment.",
            "Design a user and group structure for a hypothetical organization.",
            "Evaluate account privileges using least-privilege principles.",
          ],
          completionCriteria: [
            "Explain Linux user and group management.",
            "Identify privileged account configurations.",
            "Design a basic least-privilege account structure.",
          ],
        },
        {
          id: "linux-process-management",
          title: "Linux Process Management",
          description:
            "Learn how Linux represents, monitors and manages running processes and system resources.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Understand Linux process identifiers and states.",
            "Interpret process information.",
            "Understand signals and process lifecycle management.",
            "Explain process ownership and permissions.",
          ],
          prerequisites: ["processes-threads", "linux-command-line"],
          exercises: [
            "Inspect running processes on your own Linux system.",
            "Compare process ownership and resource usage.",
            "Document the lifecycle of a harmless test process.",
          ],
          completionCriteria: [
            "Interpret basic process information.",
            "Explain process states and signals.",
            "Describe how Linux manages running processes.",
          ],
        },
        {
          id: "linux-services-logging",
          title: "Linux Services and Logging",
          description:
            "Understand service management, systemd, system logs and the role of logging in system security.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Explain services and background processes.",
            "Understand systemd and service units.",
            "Identify common Linux log locations.",
            "Explain how logs support troubleshooting and security monitoring.",
          ],
          prerequisites: ["linux-process-management", "security-logging-monitoring"],
          exercises: [
            "Inspect service status on your own Linux environment.",
            "Explore system logs using standard read-only commands.",
            "Create a simple system monitoring checklist.",
          ],
          completionCriteria: [
            "Explain Linux service management.",
            "Identify important system log sources.",
            "Describe how logs support incident detection.",
          ],
        },
        {
          id: "linux-system-hardening",
          title: "Linux System Hardening",
          description:
            "Study defensive configuration practices that reduce attack surface and improve Linux security.",
          difficulty: "Advanced",
          estimatedHours: 5,
          objectives: [
            "Explain attack surface reduction.",
            "Understand secure configuration and patch management.",
            "Apply least privilege and service minimization concepts.",
            "Understand firewall and security update fundamentals.",
          ],
          prerequisites: ["linux-users-groups", "linux-services-logging", "risk-management"],
          exercises: [
            "Develop a defensive hardening checklist for a personal test VM.",
            "Review system update and configuration practices.",
            "Evaluate a hypothetical Linux configuration against least-privilege principles.",
          ],
          completionCriteria: [
            "Explain major Linux hardening principles.",
            "Create a practical defensive hardening checklist.",
            "Justify configuration recommendations using security principles.",
          ],
        },
      ],
    },
    {
      id: "windows-internals-security",
      title: "Windows Internals & Security",
      description:
        "Understand Windows architecture, account management, permissions and built-in security mechanisms.",
      topics: [
        {
          id: "windows-architecture",
          title: "Windows Architecture",
          description:
            "Study Windows system architecture, user mode, kernel mode, processes and core operating system components.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Identify major Windows operating system components.",
            "Explain user mode and kernel mode.",
            "Understand Windows processes and services.",
            "Compare key architectural concepts in Windows and Linux.",
          ],
          prerequisites: ["os-kernel-architecture", "processes-threads"],
          exercises: [
            "Create a diagram of major Windows architectural components.",
            "Explore process and service information on an authorized Windows system.",
            "Compare Windows and Linux system architecture.",
          ],
          completionCriteria: [
            "Explain major Windows architecture components.",
            "Describe the relationship between user mode and kernel mode.",
            "Compare basic Windows and Linux architecture.",
          ],
        },
        {
          id: "windows-accounts-permissions",
          title: "Windows Accounts and Permissions",
          description:
            "Understand Windows accounts, security identifiers, groups and access control mechanisms.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Understand local and organizational accounts.",
            "Explain security identifiers and access tokens.",
            "Understand NTFS permissions.",
            "Apply least privilege to Windows account configuration.",
          ],
          prerequisites: ["windows-architecture", "authorization-access-control"],
          exercises: [
            "Review account and group settings in an authorized Windows environment.",
            "Compare NTFS permission examples.",
            "Create a basic Windows access-control policy.",
          ],
          completionCriteria: [
            "Explain Windows account and permission concepts.",
            "Interpret basic NTFS permissions.",
            "Describe how least privilege applies to Windows.",
          ],
        },
        {
          id: "windows-security-controls",
          title: "Windows Security Controls",
          description:
            "Study built-in Windows security mechanisms, security updates, endpoint protection and defensive configuration.",
          difficulty: "Advanced",
          estimatedHours: 5,
          objectives: [
            "Understand Windows Defender and endpoint protection.",
            "Explain User Account Control.",
            "Understand Windows Firewall and security updates.",
            "Recognize the importance of secure configuration and monitoring.",
          ],
          prerequisites: ["windows-accounts-permissions", "risk-management", "security-logging-monitoring"],
          exercises: [
            "Review security settings on an authorized Windows installation.",
            "Create a Windows endpoint security checklist.",
            "Evaluate a hypothetical endpoint configuration against defensive best practices.",
          ],
          completionCriteria: [
            "Explain major built-in Windows security controls.",
            "Create a basic endpoint hardening checklist.",
            "Justify defensive configuration recommendations.",
          ],
        },
      ],
    },
    {
      id: "virtualization-isolation",
      title: "Virtualization & System Isolation",
      description:
        "Understand virtual machines, containers and isolation mechanisms used in modern computing environments.",
      topics: [
        {
          id: "virtual-machines-hypervisors",
          title: "Virtual Machines and Hypervisors",
          description:
            "Study virtualization, hypervisor architecture and the security considerations of virtual machines.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Explain hardware virtualization.",
            "Distinguish Type 1 and Type 2 hypervisors.",
            "Understand virtual machine isolation.",
            "Recognize common VM security considerations.",
          ],
          prerequisites: ["os-kernel-architecture", "memory-management"],
          exercises: [
            "Draw a diagram of a host, hypervisor and guest operating systems.",
            "Compare Type 1 and Type 2 hypervisors.",
            "Create a safe virtual machine configuration checklist.",
          ],
          completionCriteria: [
            "Explain how hypervisors work.",
            "Compare major hypervisor types.",
            "Describe basic virtual machine security considerations.",
          ],
        },
        {
          id: "containers-isolation",
          title: "Containers and Isolation",
          description:
            "Understand container architecture, namespaces, resource controls and differences between containers and virtual machines.",
          difficulty: "Advanced",
          estimatedHours: 5,
          objectives: [
            "Explain containerization.",
            "Compare containers and virtual machines.",
            "Understand namespaces and control groups conceptually.",
            "Recognize container isolation and configuration risks.",
          ],
          prerequisites: ["virtual-machines-hypervisors", "linux-system-hardening"],
          exercises: [
            "Compare a container architecture with a virtual machine architecture.",
            "Study container isolation concepts using official documentation.",
            "Create a defensive container configuration checklist.",
          ],
          completionCriteria: [
            "Explain container architecture.",
            "Compare container and VM isolation.",
            "Identify common container security considerations.",
          ],
        },
      ],
    },
  ],
};
