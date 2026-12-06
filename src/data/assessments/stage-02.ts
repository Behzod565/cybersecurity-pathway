import type { TopicAssessment } from "@/types/assessment";

export const stage02Assessments: TopicAssessment[] = [
  {
    topicId: "network-types",
    passingScore: 80,
    questions: [
      {
            "id": "nt-01",
            "question": "A company connects computers within one office building. Which network type is appropriate?",
            "options": [
                  "WAN",
                  "LAN",
                  "The public Internet",
                  "PAN only"
            ],
            "correctAnswer": 1,
            "explanation": "A local area network connects devices across a limited geographic area."
      },
      {
            "id": "nt-02",
            "question": "Which description best matches a WAN?",
            "options": [
                  "A network limited to one desk",
                  "A single computer communicating with its keyboard",
                  "A network that must use Bluetooth",
                  "A network connecting sites across large geographic distances"
            ],
            "correctAnswer": 3,
            "explanation": "Wide area networks connect geographically separated networks or locations."
      },
      {
            "id": "nt-03",
            "question": "What is the main purpose of a network switch in a typical Ethernet LAN?",
            "options": [
                  "Forward frames using MAC-address information",
                  "Resolve domain names",
                  "Assign public IP addresses to websites",
                  "Encrypt every application message"
            ],
            "correctAnswer": 0,
            "explanation": "A Layer 2 switch learns MAC addresses and forwards frames within a LAN."
      },
      {
            "id": "nt-04",
            "question": "Which device commonly routes traffic between different IP networks?",
            "options": [
                  "Repeater",
                  "Unmanaged hub",
                  "Router",
                  "Keyboard"
            ],
            "correctAnswer": 2,
            "explanation": "Routers forward packets between networks using routing information."
      },
      {
            "id": "nt-05",
            "question": "A phone connects to wireless headphones over a short range. Which network category is this?",
            "options": [
                  "WAN",
                  "PAN",
                  "MAN",
                  "Enterprise backbone"
            ],
            "correctAnswer": 1,
            "explanation": "A personal area network connects an individual’s nearby devices."
      }
]
  },
  {
    topicId: "osi-model",
    passingScore: 80,
    questions: [
      {
            "id": "osi-01",
            "question": "At which OSI layer does IP routing primarily operate?",
            "options": [
                  "Physical layer",
                  "Network layer",
                  "Session layer",
                  "Presentation layer"
            ],
            "correctAnswer": 1,
            "explanation": "The Network layer handles logical addressing and packet routing."
      },
      {
            "id": "osi-02",
            "question": "Which OSI layer is responsible for reliable end-to-end transport using TCP?",
            "options": [
                  "Data Link layer",
                  "Physical layer",
                  "Application layer",
                  "Transport layer"
            ],
            "correctAnswer": 3,
            "explanation": "TCP is a Layer 4 transport protocol."
      },
      {
            "id": "osi-03",
            "question": "Ethernet MAC addressing is associated with which OSI layer?",
            "options": [
                  "Data Link layer",
                  "Network layer",
                  "Transport layer",
                  "Presentation layer"
            ],
            "correctAnswer": 0,
            "explanation": "The Data Link layer handles frames and local-link addressing."
      },
      {
            "id": "osi-04",
            "question": "A web browser uses HTTP to request a page. HTTP belongs to which OSI layer?",
            "options": [
                  "Physical layer",
                  "Data Link layer",
                  "Application layer",
                  "Network layer"
            ],
            "correctAnswer": 2,
            "explanation": "HTTP provides application-level communication."
      },
      {
            "id": "osi-05",
            "question": "Which OSI layer converts bits into electrical, optical, or radio signals?",
            "options": [
                  "Session layer",
                  "Physical layer",
                  "Transport layer",
                  "Application layer"
            ],
            "correctAnswer": 1,
            "explanation": "The Physical layer transmits raw bits over a medium."
      }
]
  },
  {
    topicId: "tcp-ip-model",
    passingScore: 80,
    questions: [
      {
            "id": "ti-01",
            "question": "Which TCP/IP layer includes IP addressing and routing?",
            "options": [
                  "Application layer",
                  "Internet layer",
                  "Transport layer",
                  "Link layer"
            ],
            "correctAnswer": 1,
            "explanation": "The Internet layer carries IP packets between networks."
      },
      {
            "id": "ti-02",
            "question": "In the TCP/IP model, HTTP belongs to which layer?",
            "options": [
                  "Internet layer",
                  "Link layer",
                  "Physical-only layer",
                  "Application layer"
            ],
            "correctAnswer": 3,
            "explanation": "HTTP is an application protocol."
      },
      {
            "id": "ti-03",
            "question": "Which TCP/IP layer provides services through TCP and UDP?",
            "options": [
                  "Transport layer",
                  "Link layer",
                  "Application layer",
                  "Internet layer"
            ],
            "correctAnswer": 0,
            "explanation": "TCP and UDP provide transport services to applications."
      },
      {
            "id": "ti-04",
            "question": "What is the closest TCP/IP equivalent to the OSI Physical and Data Link layers combined?",
            "options": [
                  "Application layer",
                  "Transport layer",
                  "Link layer",
                  "Internet layer"
            ],
            "correctAnswer": 2,
            "explanation": "The TCP/IP Link layer covers local network access and transmission."
      },
      {
            "id": "ti-05",
            "question": "Why are protocol layers useful?",
            "options": [
                  "They eliminate the need for addressing",
                  "They separate responsibilities and allow interoperable implementations",
                  "They ensure every network uses one physical medium",
                  "They prevent all communication failures"
            ],
            "correctAnswer": 1,
            "explanation": "Layering makes network systems modular and easier to troubleshoot."
      }
]
  },
  {
    topicId: "ipv4-addressing",
    passingScore: 80,
    questions: [
      {
            "id": "ip4-01",
            "question": "How many bits are in an IPv4 address?",
            "options": [
                  "16 bits",
                  "32 bits",
                  "64 bits",
                  "128 bits"
            ],
            "correctAnswer": 1,
            "explanation": "IPv4 addresses contain 32 bits, commonly written as four decimal octets."
      },
      {
            "id": "ip4-02",
            "question": "What does subnet mask `255.255.255.0` correspond to?",
            "options": [
                  "`/8`",
                  "`/16`",
                  "`/32`",
                  "`/24`"
            ],
            "correctAnswer": 3,
            "explanation": "The first 24 bits are network-prefix bits."
      },
      {
            "id": "ip4-03",
            "question": "Which address is in a private IPv4 range?",
            "options": [
                  "`192.168.1.20`",
                  "`8.8.8.8`",
                  "`1.1.1.1`",
                  "`203.0.113.10`"
            ],
            "correctAnswer": 0,
            "explanation": "192.168.0.0/16 is reserved for private networks."
      },
      {
            "id": "ip4-04",
            "question": "What is the purpose of the default gateway on a host?",
            "options": [
                  "To assign a MAC address to the host",
                  "To store browser history",
                  "To forward traffic destined for other networks",
                  "To replace the subnet mask"
            ],
            "correctAnswer": 2,
            "explanation": "The default gateway is the next-hop router for destinations outside the local subnet."
      },
      {
            "id": "ip4-05",
            "question": "What does IPv4 loopback address `127.0.0.1` refer to?",
            "options": [
                  "The default public gateway",
                  "The local host",
                  "The broadcast address of every LAN",
                  "A DNS root server"
            ],
            "correctAnswer": 1,
            "explanation": "Loopback traffic is directed back to the same device."
      }
]
  },
  {
    topicId: "subnetting",
    passingScore: 80,
    questions: [
      {
            "id": "sub-01",
            "question": "How many total IPv4 addresses are in a `/24` subnet?",
            "options": [
                  "64",
                  "256",
                  "128",
                  "512"
            ],
            "correctAnswer": 1,
            "explanation": "A /24 leaves 8 host bits, giving 2^8 = 256 total addresses."
      },
      {
            "id": "sub-02",
            "question": "How many host bits remain in an IPv4 `/26` prefix?",
            "options": [
                  "2",
                  "8",
                  "26",
                  "6"
            ],
            "correctAnswer": 3,
            "explanation": "IPv4 has 32 bits; 32 − 26 = 6 host bits."
      },
      {
            "id": "sub-03",
            "question": "How many total addresses are in a `/30` IPv4 subnet?",
            "options": [
                  "4",
                  "2",
                  "8",
                  "30"
            ],
            "correctAnswer": 0,
            "explanation": "A /30 leaves 2 host bits, giving 4 total addresses."
      },
      {
            "id": "sub-04",
            "question": "What does a longer CIDR prefix generally mean?",
            "options": [
                  "A larger address block with fewer network bits",
                  "That the address is IPv6",
                  "A smaller address block with more network bits",
                  "That the subnet has no network address"
            ],
            "correctAnswer": 2,
            "explanation": "Increasing the prefix length reduces the number of host bits and addresses."
      },
      {
            "id": "sub-05",
            "question": "Two devices have addresses in different IP subnets. What is normally needed for them to communicate?",
            "options": [
                  "Only a longer Ethernet cable",
                  "A router or Layer 3 forwarding function",
                  "A DNS record for each MAC address",
                  "A change to their hostnames"
            ],
            "correctAnswer": 1,
            "explanation": "Traffic between distinct IP networks must be routed."
      }
]
  },
  {
    topicId: "ipv6-fundamentals",
    passingScore: 80,
    questions: [
      {
            "id": "v6-01",
            "question": "How many bits are in an IPv6 address?",
            "options": [
                  "32 bits",
                  "128 bits",
                  "48 bits",
                  "64 bits"
            ],
            "correctAnswer": 1,
            "explanation": "IPv6 uses 128-bit addresses."
      },
      {
            "id": "v6-02",
            "question": "Which notation is commonly used to represent an IPv6 address?",
            "options": [
                  "Four decimal octets separated by dots",
                  "Six hexadecimal pairs separated by hyphens",
                  "A single decimal integer only",
                  "Eight groups of hexadecimal digits separated by colons"
            ],
            "correctAnswer": 3,
            "explanation": "IPv6 addresses are conventionally written in colon-separated hexadecimal groups."
      },
      {
            "id": "v6-03",
            "question": "What does `::` do in IPv6 notation?",
            "options": [
                  "Compresses one or more consecutive groups of zero",
                  "Marks the broadcast address",
                  "Separates the network from a TCP port",
                  "Indicates an encrypted address"
            ],
            "correctAnswer": 0,
            "explanation": "Double-colon compression can replace a single consecutive run of zero groups."
      },
      {
            "id": "v6-04",
            "question": "Which IPv6 address type is intended for communication on the local link?",
            "options": [
                  "Global unicast only",
                  "Multicast only",
                  "Link-local",
                  "Loopback only"
            ],
            "correctAnswer": 2,
            "explanation": "Link-local addresses are used on the local network segment and are not routed globally."
      },
      {
            "id": "v6-05",
            "question": "Which statement about IPv6 broadcast is correct?",
            "options": [
                  "IPv6 requires broadcast for neighbor discovery",
                  "IPv6 uses multicast rather than broadcast",
                  "IPv6 has the same broadcast address as IPv4",
                  "IPv6 broadcast is always `ffff:ffff`"
            ],
            "correctAnswer": 1,
            "explanation": "IPv6 replaces broadcast with multicast and other mechanisms."
      }
]
  },
  {
    topicId: "tcp-udp",
    passingScore: 80,
    questions: [
      {
            "id": "tu-01",
            "question": "Which TCP feature helps ensure data arrives reliably and in order?",
            "options": [
                  "DNS caching",
                  "Sequence numbers and acknowledgments",
                  "MAC address learning",
                  "IP address translation only"
            ],
            "correctAnswer": 1,
            "explanation": "TCP uses sequencing, acknowledgments, and retransmission to provide reliable ordered delivery."
      },
      {
            "id": "tu-02",
            "question": "Which statement best describes UDP?",
            "options": [
                  "A protocol that guarantees ordered delivery",
                  "A protocol used only for email",
                  "A routing protocol that replaces IP",
                  "A connectionless transport protocol with low overhead"
            ],
            "correctAnswer": 3,
            "explanation": "UDP provides datagrams without TCP-style delivery guarantees."
      },
      {
            "id": "tu-03",
            "question": "Which transport protocol is commonly preferred for real-time voice where low latency matters?",
            "options": [
                  "UDP",
                  "TCP only",
                  "ARP",
                  "ICMP"
            ],
            "correctAnswer": 0,
            "explanation": "Real-time media often uses UDP to avoid retransmission delays."
      },
      {
            "id": "tu-04",
            "question": "What is the purpose of a TCP three-way handshake?",
            "options": [
                  "To resolve a hostname",
                  "To encrypt a disk",
                  "To establish and synchronize a TCP connection",
                  "To assign a subnet mask"
            ],
            "correctAnswer": 2,
            "explanation": "SYN, SYN-ACK, and ACK establish the connection and synchronize sequence numbers."
      },
      {
            "id": "tu-05",
            "question": "What identifies a particular application endpoint on a host?",
            "options": [
                  "A subnet mask",
                  "A transport-layer port number",
                  "A DNS zone file",
                  "An Ethernet frame checksum"
            ],
            "correctAnswer": 1,
            "explanation": "Port numbers distinguish application services on a device."
      }
]
  },
  {
    topicId: "dns",
    passingScore: 80,
    questions: [
      {
            "id": "dns-01",
            "question": "What is the primary purpose of DNS?",
            "options": [
                  "Encrypt all web traffic",
                  "Translate domain names into resource records such as IP addresses",
                  "Assign MAC addresses",
                  "Route packets between subnets"
            ],
            "correctAnswer": 1,
            "explanation": "DNS is a distributed naming system that stores different types of resource records."
      },
      {
            "id": "dns-02",
            "question": "Which DNS record type maps a hostname to an IPv4 address?",
            "options": [
                  "AAAA record",
                  "MX record",
                  "PTR record",
                  "A record"
            ],
            "correctAnswer": 3,
            "explanation": "An A record contains an IPv4 address."
      },
      {
            "id": "dns-03",
            "question": "Which DNS record type is used for IPv6 address mapping?",
            "options": [
                  "AAAA record",
                  "A record",
                  "TXT record",
                  "NS record"
            ],
            "correctAnswer": 0,
            "explanation": "An AAAA record associates a hostname with an IPv6 address."
      },
      {
            "id": "dns-04",
            "question": "What is the purpose of an MX record?",
            "options": [
                  "Specify a web server certificate",
                  "Map a hostname to an IPv4 address",
                  "Identify mail servers for a domain",
                  "Define a subnet boundary"
            ],
            "correctAnswer": 2,
            "explanation": "Mail exchange records identify mail-handling servers and their priorities."
      },
      {
            "id": "dns-05",
            "question": "Why can DNS caching improve performance?",
            "options": [
                  "It removes the need for authoritative DNS servers",
                  "It reduces repeated queries by temporarily storing answers",
                  "It encrypts DNS responses automatically",
                  "It guarantees that records never change"
            ],
            "correctAnswer": 1,
            "explanation": "Cached answers reduce lookup latency, subject to their TTL."
      }
]
  },
  {
    topicId: "http-https",
    passingScore: 80,
    questions: [
      {
            "id": "hh-01",
            "question": "What additional protection does HTTPS provide over HTTP?",
            "options": [
                  "Automatic malware removal",
                  "TLS encryption and server authentication",
                  "Guaranteed anonymity",
                  "Faster CPU execution"
            ],
            "correctAnswer": 1,
            "explanation": "HTTPS uses TLS to protect data in transit and authenticate the server."
      },
      {
            "id": "hh-02",
            "question": "Which HTTP method is generally intended to retrieve a resource?",
            "options": [
                  "POST",
                  "DELETE",
                  "PATCH",
                  "GET"
            ],
            "correctAnswer": 3,
            "explanation": "GET requests a resource representation and is defined as a safe method."
      },
      {
            "id": "hh-03",
            "question": "What does HTTP status code `404` indicate?",
            "options": [
                  "The requested resource was not found",
                  "The request succeeded",
                  "The server requires authentication",
                  "The server encountered an internal error"
            ],
            "correctAnswer": 0,
            "explanation": "404 means the server did not find a current representation for the target resource."
      },
      {
            "id": "hh-04",
            "question": "What does a `301` HTTP response indicate?",
            "options": [
                  "The request was unauthorized",
                  "The server is temporarily unavailable",
                  "A resource has been permanently redirected",
                  "The request body is malformed"
            ],
            "correctAnswer": 2,
            "explanation": "301 is a permanent redirection status."
      },
      {
            "id": "hh-05",
            "question": "Why should a website avoid sending sensitive information over plain HTTP?",
            "options": [
                  "HTTP cannot transmit text",
                  "HTTP does not provide TLS encryption for the connection",
                  "HTTP always deletes server logs",
                  "HTTP requires every user to share one password"
            ],
            "correctAnswer": 1,
            "explanation": "Without TLS, network observers may be able to read or alter traffic."
      }
]
  }
];
