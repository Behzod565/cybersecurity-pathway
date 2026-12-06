import type { TopicAssessment } from "@/types/assessment";

export const stage06Assessments: TopicAssessment[] = [
  {
    "topicId": "network-security-fundamentals",
    "passingScore": 80,
    "questions": [
  {
    "id": "network-security-fundamentals-q1",
    "question": "What is the primary purpose of a network protocol?",
    "options": [
      "To define rules for communication between devices",
      "To encrypt every file on a computer",
      "To assign physical locations to servers",
      "To replace network hardware"
    ],
    "correctAnswer": 0,
    "explanation": "Protocols define agreed formats and procedures that allow networked systems to communicate."
  },
  {
    "id": "network-security-fundamentals-q2",
    "question": "Which statement best describes the difference between TCP and UDP?",
    "options": [
      "UDP guarantees delivery while TCP does not",
      "TCP provides reliable ordered delivery; UDP does not guarantee it",
      "TCP is only used on wireless networks",
      "UDP always encrypts traffic"
    ],
    "correctAnswer": 1,
    "explanation": "TCP provides connection-oriented, reliable, ordered delivery. UDP is connectionless and has lower overhead."
  },
  {
    "id": "network-security-fundamentals-q3",
    "question": "What does DNS primarily do?",
    "options": [
      "Assigns MAC addresses",
      "Encrypts network sessions",
      "Translates domain names into IP addresses",
      "Filters malicious email attachments"
    ],
    "correctAnswer": 2,
    "explanation": "DNS resolves human-readable domain names to records such as IP addresses."
  },
  {
    "id": "network-security-fundamentals-q4",
    "question": "What is the purpose of the default gateway on a host?",
    "options": [
      "Store passwords",
      "Provide local file backups",
      "Assign the host its MAC address",
      "Forward traffic destined for other networks"
    ],
    "correctAnswer": 3,
    "explanation": "A default gateway forwards traffic when the destination is outside the host's local subnet."
  },
  {
    "id": "network-security-fundamentals-q5",
    "question": "Why is network documentation important for security?",
    "options": [
      "It helps identify expected devices, services, and communication paths",
      "It guarantees that no vulnerabilities exist",
      "It automatically blocks unknown traffic",
      "It removes the need for monitoring"
    ],
    "correctAnswer": 0,
    "explanation": "Accurate network documentation supports asset inventory, risk analysis, and detection of unexpected changes."
  }
]
  },
  {
    "topicId": "firewalls-access-control",
    "passingScore": 80,
    "questions": [
  {
    "id": "firewalls-access-control-q1",
    "question": "What is the main function of a network firewall?",
    "options": [
      "Compress network traffic",
      "Enforce rules controlling network traffic",
      "Assign usernames to employees",
      "Replace endpoint antivirus"
    ],
    "correctAnswer": 1,
    "explanation": "A firewall permits or denies traffic according to configured security rules."
  },
  {
    "id": "firewalls-access-control-q2",
    "question": "What does a default-deny firewall policy mean?",
    "options": [
      "All traffic is permitted unless logged",
      "Only encrypted traffic is blocked",
      "Traffic is denied unless explicitly permitted",
      "Only inbound traffic is inspected"
    ],
    "correctAnswer": 2,
    "explanation": "Default deny reduces exposure by requiring explicit authorization for permitted communication."
  },
  {
    "id": "firewalls-access-control-q3",
    "question": "Why should firewall rules be reviewed periodically?",
    "options": [
      "To increase the number of open ports",
      "To remove all logging",
      "To make every service publicly reachable",
      "To identify obsolete, overly broad, or conflicting rules"
    ],
    "correctAnswer": 3,
    "explanation": "Periodic reviews help remove unnecessary access and keep rules aligned with current requirements."
  },
  {
    "id": "firewalls-access-control-q4",
    "question": "Which rule follows the principle of least privilege?",
    "options": [
      "Allow only the required source, destination, protocol, and port",
      "Allow every internal subnet to reach every server",
      "Permit all traffic temporarily and leave it enabled",
      "Disable filtering for trusted users"
    ],
    "correctAnswer": 0,
    "explanation": "Least privilege limits access to the minimum required communication."
  },
  {
    "id": "firewalls-access-control-q5",
    "question": "What is a stateful firewall designed to track?",
    "options": [
      "The physical location of a laptop",
      "The state of network connections",
      "The content of every stored document",
      "User attendance records"
    ],
    "correctAnswer": 1,
    "explanation": "Stateful firewalls track connection context to make decisions about related traffic."
  }
]
  },
  {
    "topicId": "network-segmentation",
    "passingScore": 80,
    "questions": [
  {
    "id": "network-segmentation-q1",
    "question": "What is the main security benefit of network segmentation?",
    "options": [
      "It makes every device use the same permissions",
      "It eliminates the need for firewalls",
      "It limits unnecessary communication between network zones",
      "It guarantees that malware cannot spread"
    ],
    "correctAnswer": 2,
    "explanation": "Segmentation restricts communication paths and can reduce lateral movement."
  },
  {
    "id": "network-segmentation-q2",
    "question": "What is a VLAN commonly used for?",
    "options": [
      "Encrypting files on endpoints",
      "Replacing IP addressing",
      "Managing application passwords",
      "Creating logically separate Layer 2 network segments"
    ],
    "correctAnswer": 3,
    "explanation": "VLANs logically separate broadcast domains on compatible network infrastructure."
  },
  {
    "id": "network-segmentation-q3",
    "question": "Why should guest Wi-Fi be separated from internal business systems?",
    "options": [
      "To reduce the possibility of guest devices reaching sensitive resources",
      "To give guests administrative access",
      "To disable all wireless encryption",
      "To make internal services publicly accessible"
    ],
    "correctAnswer": 0,
    "explanation": "Separating guest access reduces exposure of internal systems to unmanaged devices."
  },
  {
    "id": "network-segmentation-q4",
    "question": "What is a common risk of poorly configured segmentation?",
    "options": [
      "All traffic becomes encrypted automatically",
      "Unintended paths allow access between supposedly isolated zones",
      "Devices receive no IP addresses anywhere",
      "Logging becomes impossible"
    ],
    "correctAnswer": 1,
    "explanation": "Incorrect routing or permissive access rules can undermine intended network boundaries."
  },
  {
    "id": "network-segmentation-q5",
    "question": "Which design best supports separation of sensitive server systems?",
    "options": [
      "Place all servers and guest devices in one unrestricted subnet",
      "Use identical access rules for every zone",
      "Create separate zones and permit only necessary inter-zone traffic",
      "Disable network monitoring between zones"
    ],
    "correctAnswer": 2,
    "explanation": "Separate security zones with narrowly defined communication rules reduce unnecessary access."
  }
]
  },
  {
    "topicId": "vpn-secure-tunneling",
    "passingScore": 80,
    "questions": [
  {
    "id": "vpn-secure-tunneling-q1",
    "question": "What is the primary purpose of a VPN?",
    "options": [
      "Increase storage capacity",
      "Replace endpoint updates",
      "Assign permanent public IP addresses to all users",
      "Protect traffic across an untrusted network using a secure tunnel"
    ],
    "correctAnswer": 3,
    "explanation": "A VPN creates a protected communication tunnel across an underlying network."
  },
  {
    "id": "vpn-secure-tunneling-q2",
    "question": "What security property does encryption provide to VPN traffic?",
    "options": [
      "Confidentiality of data in transit",
      "Guaranteed availability during outages",
      "Proof that endpoints are malware-free",
      "Automatic authorization for every user"
    ],
    "correctAnswer": 0,
    "explanation": "Encryption helps prevent unauthorized parties from reading intercepted traffic."
  },
  {
    "id": "vpn-secure-tunneling-q3",
    "question": "Why is multi-factor authentication valuable for remote VPN access?",
    "options": [
      "It removes the need for account management",
      "It adds another verification factor beyond a password",
      "It makes all network traffic anonymous",
      "It prevents every phishing attempt"
    ],
    "correctAnswer": 1,
    "explanation": "MFA makes a stolen password alone less likely to be sufficient for account access."
  },
  {
    "id": "vpn-secure-tunneling-q4",
    "question": "What is split tunneling?",
    "options": [
      "Sending all traffic through two physical routers",
      "Encrypting data twice with the same key",
      "Routing some traffic through the VPN while other traffic uses a different route",
      "Disabling remote access"
    ],
    "correctAnswer": 2,
    "explanation": "Split tunneling sends selected traffic through the VPN and other traffic outside it."
  },
  {
    "id": "vpn-secure-tunneling-q5",
    "question": "What should an organization do when a VPN account is no longer needed?",
    "options": [
      "Keep it active indefinitely",
      "Share it with another employee",
      "Disable logging for the account",
      "Revoke access and remove associated credentials"
    ],
    "correctAnswer": 3,
    "explanation": "Promptly removing unnecessary access reduces the risk of abandoned accounts being misused."
  }
]
  },
  {
    "topicId": "wireless-network-security",
    "passingScore": 80,
    "questions": [
  {
    "id": "wireless-network-security-q1",
    "question": "Which Wi-Fi security standard is generally preferred for modern networks?",
    "options": [
      "WEP",
      "WPA3 where supported",
      "Open authentication",
      "WPA with obsolete TKIP"
    ],
    "correctAnswer": 1,
    "explanation": "WPA3 provides modern protections and is preferred where client compatibility allows."
  },
  {
    "id": "wireless-network-security-q2",
    "question": "Why is WEP considered insecure?",
    "options": [
      "It requires too many authentication factors",
      "It prevents wireless devices from communicating",
      "Its cryptographic design has serious weaknesses",
      "It is only available on fiber networks"
    ],
    "correctAnswer": 2,
    "explanation": "WEP uses obsolete cryptography and should not be used to protect modern wireless networks."
  },
  {
    "id": "wireless-network-security-q3",
    "question": "What is the purpose of a separate guest wireless network?",
    "options": [
      "Give visitors access to internal administrative systems",
      "Disable authentication for employees",
      "Make the main network easier to monitor",
      "Isolate visitor devices from sensitive internal resources"
    ],
    "correctAnswer": 3,
    "explanation": "Guest network isolation limits access from unmanaged visitor devices."
  },
  {
    "id": "wireless-network-security-q4",
    "question": "Why should organizations change default wireless administrator credentials?",
    "options": [
      "Default credentials are often publicly known or easily discovered",
      "Changing them increases radio signal strength",
      "They otherwise encrypt traffic twice",
      "Default credentials prevent firmware updates"
    ],
    "correctAnswer": 0,
    "explanation": "Unique strong credentials reduce the risk of unauthorized access to wireless equipment."
  },
  {
    "id": "wireless-network-security-q5",
    "question": "What can wireless network monitoring help identify?",
    "options": [
      "The exact thoughts of nearby users",
      "Unexpected access points and unusual connection activity",
      "All vulnerabilities in every endpoint",
      "Whether a device has a valid warranty"
    ],
    "correctAnswer": 1,
    "explanation": "Monitoring can reveal rogue access points, unusual associations, and suspicious wireless behavior."
  }
]
  },
  {
    "topicId": "ids-ips-fundamentals",
    "passingScore": 80,
    "questions": [
  {
    "id": "ids-ips-fundamentals-q1",
    "question": "What is the main difference between an IDS and an IPS?",
    "options": [
      "An IDS encrypts traffic while an IPS decrypts it",
      "An IDS assigns addresses while an IPS assigns names",
      "An IDS detects and alerts; an IPS can actively block traffic",
      "An IDS works only on laptops"
    ],
    "correctAnswer": 2,
    "explanation": "An IDS primarily detects suspicious activity, while an IPS can take preventive action inline."
  },
  {
    "id": "ids-ips-fundamentals-q2",
    "question": "What is a signature-based detection system best suited to identify?",
    "options": [
      "Every possible new attack",
      "Normal user activity",
      "Unknown behavior without prior patterns",
      "Activity matching known indicators or patterns"
    ],
    "correctAnswer": 3,
    "explanation": "Signature detection compares observed activity with known patterns, so new threats may be missed."
  },
  {
    "id": "ids-ips-fundamentals-q3",
    "question": "What is a false positive in intrusion detection?",
    "options": [
      "Benign activity incorrectly classified as suspicious",
      "A real attack that is correctly detected",
      "An alert that was successfully investigated",
      "A system that has no network connection"
    ],
    "correctAnswer": 0,
    "explanation": "False positives are legitimate events incorrectly flagged as threats."
  },
  {
    "id": "ids-ips-fundamentals-q4",
    "question": "Why is tuning IDS/IPS rules important?",
    "options": [
      "To guarantee zero alerts",
      "To reduce irrelevant alerts while retaining useful detection",
      "To disable security monitoring",
      "To allow every detected connection"
    ],
    "correctAnswer": 1,
    "explanation": "Careful tuning improves signal quality and helps analysts focus on meaningful alerts."
  },
  {
    "id": "ids-ips-fundamentals-q5",
    "question": "Why should an organization test an IPS rule before broad deployment?",
    "options": [
      "To remove all network documentation",
      "To ensure every packet is blocked",
      "To check that legitimate traffic is not disrupted",
      "To avoid recording security events"
    ],
    "correctAnswer": 2,
    "explanation": "Testing helps identify false positives and operational impact before a rule affects production."
  }
]
  },
  {
    "topicId": "network-monitoring-analysis",
    "passingScore": 80,
    "questions": [
  {
    "id": "network-monitoring-analysis-q1",
    "question": "What is the purpose of a network baseline?",
    "options": [
      "To define the normal patterns of network activity",
      "To store all user passwords",
      "To replace incident response",
      "To guarantee that no attacks occur"
    ],
    "correctAnswer": 0,
    "explanation": "A baseline provides a reference for identifying unusual traffic or behavior."
  },
  {
    "id": "network-monitoring-analysis-q2",
    "question": "Which observation may indicate unusual network activity?",
    "options": [
      "A documented routine backup",
      "Traffic volume or destinations that differ significantly from normal patterns",
      "A scheduled software update",
      "An approved internal service connection"
    ],
    "correctAnswer": 1,
    "explanation": "Unexpected deviations from established patterns can warrant investigation."
  },
  {
    "id": "network-monitoring-analysis-q3",
    "question": "What is NetFlow commonly used for?",
    "options": [
      "Encrypting endpoint storage",
      "Managing user identities",
      "Summarizing network traffic flows and metadata",
      "Replacing DNS"
    ],
    "correctAnswer": 2,
    "explanation": "Flow records provide metadata about communication patterns without necessarily capturing full packet contents."
  },
  {
    "id": "network-monitoring-analysis-q4",
    "question": "Why should network logs use synchronized timestamps?",
    "options": [
      "To increase wireless range",
      "To reduce file sizes to zero",
      "To hide the order of events",
      "To correlate events across different systems accurately"
    ],
    "correctAnswer": 3,
    "explanation": "Consistent time references make it easier to reconstruct and correlate activity."
  },
  {
    "id": "network-monitoring-analysis-q5",
    "question": "What is a useful first step when investigating an unexpected outbound connection?",
    "options": [
      "Identify the source host, destination, timing, and business context",
      "Immediately delete all network logs",
      "Assume the connection is malicious without checking",
      "Disable all network monitoring"
    ],
    "correctAnswer": 0,
    "explanation": "Contextual investigation helps distinguish legitimate activity from possible compromise."
  }
]
  }
];
