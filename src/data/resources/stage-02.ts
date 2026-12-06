import type { LearningResource } from "@/types/curriculum";

export const stage02Resources: Record<string, LearningResource[]> = {
  "network-types": [
    {
      id: "cisco-networking-basics",
      title: "Networking Basics",
      provider: "Cisco Networking Academy",
      url: "https://www.netacad.com/courses/networking-basics",
      type: "Course",
      access: "Free",
      description:
        "Explore network components, network types, topologies and fundamental networking concepts.",
      estimatedMinutes: 120,
      requiresAccount: true,
      language: "English",
    },
    {
      id: "cloudflare-computer-network",
      title: "Fundamentals of Computer Networking",
      provider: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/training/modules/network-fundamentals/",
      type: "Documentation",
      access: "Free",
      description:
        "Review how computer networks connect devices and support communication across different network environments.",
      estimatedMinutes: 40,
      requiresAccount: false,
      language: "English",
    },
  ],

  "osi-model": [
    {
      id: "cloudflare-osi-model",
      title: "What Is the OSI Model?",
      provider: "Cloudflare",
      url: "https://www.cloudflare.com/learning/ddos/glossary/open-systems-interconnection-model-osi/",
      type: "Documentation",
      access: "Free",
      description:
        "Understand the seven OSI layers and how network communication is organized.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "cisco-osi-model",
      title: "Networking Fundamentals: The OSI Model",
      provider: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/shows/networking-fundamentals/02",
      type: "Documentation",
      access: "Free",
      description:
        "Study the OSI reference model from a networking vendor's technical perspective.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
  ],

  "tcp-ip-model": [
    {
      id: "cloudflare-tcp-ip",
      title: "What Is TCP/IP?",
      provider: "Cloudflare",
      url: "https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/",
      type: "Documentation",
      access: "Free",
      description:
        "Study the TCP/IP model, its layers and how protocols enable communication across networks.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "rfc-1122-host-requirements",
      title: "RFC 1122: Requirements for Internet Hosts",
      provider: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc1122",
      type: "Documentation",
      access: "Free",
      description:
        "Read the Internet host requirements specification to understand core TCP/IP architecture and protocols.",
      estimatedMinutes: 60,
      requiresAccount: false,
      language: "English",
    },
  ],

  "ipv4-addressing": [
    {
      id: "cisco-ip-addressing",
      title: "Understand TCP/IP Addressing and Subnetting Basics",
      provider: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/tcpip-addressing-and-subnetting",
      type: "Documentation",
      access: "Free",
      description:
        "Learn how IP addresses identify devices and support communication between networks.",
      estimatedMinutes: 60,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "rfc-791-ipv4",
      title: "RFC 791: Internet Protocol",
      provider: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc791",
      type: "Documentation",
      access: "Free",
      description:
        "Consult the original IPv4 specification to understand addressing and packet structure.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
  ],

  "subnetting": [
    {
      id: "subnetting-practice",
      title: "Subnetting Practice",
      provider: "Practical Networking",
      url: "https://www.practicalnetworking.net/",
      type: "Practice",
      access: "Free",
      description:
        "Develop subnetting skills through networking explanations and practical examples.",
      estimatedMinutes: 90,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "subnetipv4-practice",
      title: "IPv4 Subnetting Practice",
      provider: "SubnetIPv4",
      url: "https://subnetipv4.com/",
      type: "Practice",
      access: "Free",
      description:
        "Reinforce subnet masks, network addresses and host ranges through interactive subnetting exercises.",
      estimatedMinutes: 60,
      requiresAccount: false,
      language: "English",
    },
  ],

  "ipv6-fundamentals": [
    {
      id: "cloudflare-ipv6",
      title: "IPv6 Fundamentals",
      provider: "RIPE NCC Academy",
      url: "https://academy.ripe.net/course/info.php?id=13",
      type: "Documentation",
      access: "Free",
      description:
        "Understand IPv6 addressing, notation and the differences between IPv4 and IPv6.",
      estimatedMinutes: 45,
      requiresAccount: true,
      language: "English",
    },
    {
      id: "ripe-ipv6-training",
      title: "IPv6 Fundamentals",
      provider: "RIPE NCC",
      url: "https://academy.ripe.net/course/info.php?id=13",
      type: "Course",
      access: "Free",
      description:
        "Explore IPv6 addressing, deployment and configuration through training materials from a regional Internet registry.",
      estimatedMinutes: 90,
      requiresAccount: true,
      language: "English",
    },
  ],

  "tcp-udp": [
    {
      id: "cloudflare-udp",
      title: "What Is UDP?",
      provider: "Cloudflare",
      url: "https://www.cloudflare.com/learning/ddos/glossary/user-datagram-protocol-udp/",
      type: "Documentation",
      access: "Free",
      description:
        "Compare UDP and TCP, focusing on connection behavior, reliability and practical use cases.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "rfc-9293-tcp",
      title: "RFC 9293: Transmission Control Protocol",
      provider: "RFC Editor",
      url: "https://www.rfc-editor.org/rfc/rfc9293",
      type: "Documentation",
      access: "Free",
      description:
        "Study the current TCP specification as a technical reference for connection-oriented communication.",
      estimatedMinutes: 60,
      requiresAccount: false,
      language: "English",
    },
  ],

  "dns": [
    {
      id: "cloudflare-dns",
      title: "What Is DNS?",
      provider: "Cloudflare",
      url: "https://www.cloudflare.com/learning/dns/what-is-dns/",
      type: "Documentation",
      access: "Free",
      description:
        "Learn how DNS translates domain names into IP addresses and how DNS resolution works.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "icann-dns-introduction",
      title: "An Introduction to DNS",
      provider: "ICANN",
      url: "https://www.icann.org/resources/pages/dns-2022-09-13-en",
      type: "Documentation",
      access: "Free",
      description:
        "Learn about the Domain Name System, domain names and the organizations involved in DNS coordination.",
      estimatedMinutes: 40,
      requiresAccount: false,
      language: "English",
    },
  ],

  "http-https": [
    {
      id: "mdn-http",
      title: "An Overview of HTTP",
      provider: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
      type: "Documentation",
      access: "Free",
      description:
        "Understand HTTP requests, responses, methods, headers and the foundations of HTTPS.",
      estimatedMinutes: 60,
      requiresAccount: false,
      language: "English",
    },
    {
      id: "mdn-https-guide",
      title: "HTTPS Guide",
      provider: "MDN Web Docs",
      url: "https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security",
      type: "Documentation",
      access: "Free",
      description:
        "Understand how HTTPS protects HTTP communication using TLS and why secure transport matters.",
      estimatedMinutes: 45,
      requiresAccount: false,
      language: "English",
    },
  ],
};
