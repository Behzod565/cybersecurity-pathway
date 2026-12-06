import type { Stage } from "@/types/curriculum";

export const cybersecurityFundamentalsStage: Stage = {
  id: "cybersecurity-fundamentals",
  number: 4,
  title: "Cybersecurity Fundamentals",
  description:
    "Develop a strong foundation in cybersecurity principles, security controls, identity management, cryptography and security operations.",
  difficulty: "Intermediate",
  modules: [
    {
      id: "security-principles",
      title: "Security Principles",
      description:
        "Understand the fundamental concepts used to protect information systems and manage security risks.",
      topics: [
        {
          id: "cia-triad",
          title: "The CIA Triad",
          description:
            "Understand confidentiality, integrity and availability as the core objectives of information security.",
          difficulty: "Beginner",
          estimatedHours: 3,
          objectives: [
            "Explain confidentiality, integrity and availability.",
            "Identify security requirements in practical scenarios.",
            "Understand how security controls support the CIA triad.",
          ],
          prerequisites: ["computer-architecture", "network-types"],
          exercises: [
            "Classify security scenarios according to the CIA triad.",
            "Analyze how different incidents affect confidentiality, integrity and availability.",
            "Design basic security controls for a hypothetical information system.",
          ],
          completionCriteria: [
            "Explain all three CIA principles with examples.",
            "Analyze security scenarios using the CIA triad.",
            "Propose appropriate controls for common security requirements.",
          ],
        },
        {
          id: "threats-vulnerabilities",
          title: "Threats, Vulnerabilities and Exploits",
          description:
            "Learn the differences between threats, vulnerabilities, exploits and security weaknesses.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Distinguish threats, vulnerabilities and exploits.",
            "Understand common categories of security threats.",
            "Explain how vulnerabilities can affect information systems.",
            "Understand the importance of vulnerability management.",
          ],
          prerequisites: ["cia-triad", "operating-system-concepts"],
          exercises: [
            "Classify hypothetical security scenarios.",
            "Review publicly documented vulnerabilities at a conceptual level.",
            "Create a basic vulnerability classification table.",
          ],
          completionCriteria: [
            "Correctly distinguish threats, vulnerabilities and exploits.",
            "Explain how vulnerabilities create security risks.",
            "Describe a responsible vulnerability management process.",
          ],
        },
        {
          id: "risk-management",
          title: "Security Risk Management",
          description:
            "Understand how organizations identify, assess, prioritize and manage cybersecurity risks.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Define assets, threats, vulnerabilities and risk.",
            "Understand qualitative and quantitative risk assessment.",
            "Explain risk likelihood and impact.",
            "Compare risk mitigation, acceptance, transfer and avoidance.",
          ],
          prerequisites: ["threats-vulnerabilities"],
          exercises: [
            "Create a risk register for a hypothetical organization.",
            "Evaluate risks using likelihood and impact.",
            "Recommend appropriate risk treatment strategies.",
          ],
          completionCriteria: [
            "Complete a basic cybersecurity risk assessment.",
            "Prioritize risks using a consistent methodology.",
            "Justify appropriate risk treatment decisions.",
          ],
        },
      ],
    },
    {
      id: "identity-access-management",
      title: "Identity and Access Management",
      description:
        "Understand how systems identify users, authenticate identities and enforce access permissions.",
      topics: [
        {
          id: "authentication-fundamentals",
          title: "Authentication Fundamentals",
          description:
            "Study authentication methods and the principles used to verify digital identities.",
          difficulty: "Beginner",
          estimatedHours: 4,
          objectives: [
            "Distinguish identification, authentication and authorization.",
            "Understand knowledge, possession and inherence factors.",
            "Explain multi-factor authentication.",
            "Compare password-based and passwordless authentication.",
          ],
          prerequisites: ["linux-permissions", "cia-triad"],
          exercises: [
            "Compare authentication methods used in common systems.",
            "Design an authentication policy for a hypothetical application.",
            "Evaluate the security benefits of multi-factor authentication.",
          ],
          completionCriteria: [
            "Explain common authentication factors.",
            "Distinguish authentication from authorization.",
            "Design a basic multi-factor authentication policy.",
          ],
        },
        {
          id: "authorization-access-control",
          title: "Authorization and Access Control",
          description:
            "Learn how systems determine which resources authenticated users are allowed to access.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Understand discretionary and mandatory access control.",
            "Explain role-based and attribute-based access control.",
            "Understand access control lists.",
            "Apply the principle of least privilege.",
          ],
          prerequisites: ["authentication-fundamentals"],
          exercises: [
            "Create a role-based access control matrix.",
            "Evaluate permissions in a hypothetical organization.",
            "Identify excessive privileges in example access policies.",
          ],
          completionCriteria: [
            "Compare major access control models.",
            "Create a basic access control policy.",
            "Explain and apply least privilege.",
          ],
        },
        {
          id: "identity-management",
          title: "Identity Lifecycle Management",
          description:
            "Understand how organizations create, maintain, review and revoke digital identities and permissions.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Understand identity provisioning and deprovisioning.",
            "Explain account lifecycle management.",
            "Understand privileged account management.",
            "Recognize the importance of periodic access reviews.",
          ],
          prerequisites: ["authorization-access-control"],
          exercises: [
            "Design an employee account lifecycle process.",
            "Create an access review checklist.",
            "Analyze account management risks in a hypothetical organization.",
          ],
          completionCriteria: [
            "Describe the identity lifecycle.",
            "Design a basic account management policy.",
            "Explain how access reviews reduce security risks.",
          ],
        },
      ],
    },
    {
      id: "cryptography-fundamentals",
      title: "Cryptography Fundamentals",
      description:
        "Learn the mathematical and practical foundations of cryptography and how cryptographic systems protect information.",
      topics: [
        {
          id: "cryptographic-hashing",
          title: "Cryptographic Hash Functions",
          description:
            "Understand cryptographic hashing, integrity verification and secure password storage concepts.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Explain the purpose of cryptographic hash functions.",
            "Understand preimage and collision resistance.",
            "Distinguish hashing from encryption.",
            "Understand password hashing and salting.",
          ],
          prerequisites: ["python-fundamentals", "cia-triad"],
          exercises: [
            "Calculate and compare hashes of sample files.",
            "Demonstrate how a small input change affects a hash.",
            "Compare general-purpose hashes with password-hashing functions.",
          ],
          completionCriteria: [
            "Explain the main security properties of hash functions.",
            "Distinguish hashing, encryption and encoding.",
            "Explain why password storage requires specialized hashing.",
          ],
        },
        {
          id: "symmetric-asymmetric-encryption",
          title: "Symmetric and Asymmetric Encryption",
          description:
            "Study encryption models, key management and the differences between symmetric and asymmetric cryptography.",
          difficulty: "Intermediate",
          estimatedHours: 6,
          objectives: [
            "Explain symmetric encryption.",
            "Understand public-key and private-key cryptography.",
            "Compare symmetric and asymmetric encryption.",
            "Understand basic key management principles.",
          ],
          prerequisites: ["cryptographic-hashing"],
          exercises: [
            "Compare common encryption use cases.",
            "Illustrate public-key encryption with a conceptual example.",
            "Analyze key management requirements for a hypothetical application.",
          ],
          completionCriteria: [
            "Explain how symmetric and asymmetric encryption work.",
            "Compare their strengths and limitations.",
            "Describe basic cryptographic key management.",
          ],
        },
        {
          id: "digital-signatures-pki",
          title: "Digital Signatures and Public Key Infrastructure",
          description:
            "Understand digital signatures, certificates, certificate authorities and trust relationships.",
          difficulty: "Advanced",
          estimatedHours: 6,
          objectives: [
            "Explain digital signatures and their security properties.",
            "Understand digital certificates.",
            "Describe the role of certificate authorities.",
            "Explain the purpose of public key infrastructure.",
          ],
          prerequisites: ["symmetric-asymmetric-encryption"],
          exercises: [
            "Inspect the certificate information of a public website.",
            "Diagram a simplified certificate trust chain.",
            "Compare digital signatures with electronic signatures.",
          ],
          completionCriteria: [
            "Explain how digital signatures provide authenticity and integrity.",
            "Describe the purpose of certificate authorities.",
            "Explain the basic structure of a PKI system.",
          ],
        },
      ],
    },
    {
      id: "security-operations",
      title: "Security Operations",
      description:
        "Understand how security teams monitor systems, investigate incidents and establish organizational security policies.",
      topics: [
        {
          id: "security-logging-monitoring",
          title: "Security Logging and Monitoring",
          description:
            "Learn how logs and monitoring systems support security visibility, investigation and detection.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Understand the purpose of system and security logs.",
            "Identify common log sources.",
            "Explain centralized logging.",
            "Understand basic security monitoring concepts.",
          ],
          prerequisites: ["linux-command-line", "tcp-udp"],
          exercises: [
            "Inspect system logs in a personal Linux environment.",
            "Identify important fields in example authentication logs.",
            "Create a basic log monitoring plan.",
          ],
          completionCriteria: [
            "Identify common security log sources.",
            "Explain how logs support security investigations.",
            "Create a basic monitoring plan.",
          ],
        },
        {
          id: "incident-response",
          title: "Incident Response Fundamentals",
          description:
            "Understand the processes organizations use to prepare for, identify, contain and recover from security incidents.",
          difficulty: "Intermediate",
          estimatedHours: 5,
          objectives: [
            "Explain the purpose of incident response.",
            "Understand preparation, detection, containment, eradication and recovery.",
            "Recognize the importance of evidence preservation.",
            "Understand post-incident reviews.",
          ],
          prerequisites: ["security-logging-monitoring", "risk-management"],
          exercises: [
            "Analyze a hypothetical security incident.",
            "Create a basic incident response checklist.",
            "Write a post-incident review for a simulated organizational scenario.",
          ],
          completionCriteria: [
            "Describe the incident response lifecycle.",
            "Create a basic incident response plan.",
            "Explain the importance of documentation and lessons learned.",
          ],
        },
        {
          id: "security-policies-governance",
          title: "Security Policies and Governance",
          description:
            "Understand how organizations establish security policies, responsibilities, standards and governance processes.",
          difficulty: "Intermediate",
          estimatedHours: 4,
          objectives: [
            "Explain the purpose of information security policies.",
            "Understand security standards and procedures.",
            "Identify organizational security responsibilities.",
            "Understand security awareness and policy compliance.",
          ],
          prerequisites: ["risk-management", "identity-management"],
          exercises: [
            "Draft a basic acceptable-use policy.",
            "Create a security awareness checklist.",
            "Map organizational security responsibilities.",
          ],
          completionCriteria: [
            "Explain the relationship between policies, standards and procedures.",
            "Draft a basic information security policy.",
            "Describe how governance supports organizational security.",
          ],
        },
      ],
    },
  ],
};
