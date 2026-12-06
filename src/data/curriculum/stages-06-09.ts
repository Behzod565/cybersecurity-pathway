import type { Stage, Topic } from "@/types/curriculum";

function topic(
  id: string,
  title: string,
  description: string,
  difficulty: Topic["difficulty"],
  estimatedHours: number,
  prerequisites: string[],
  objectives: string[],
  exercises: string[],
): Topic {
  return {
    id,
    title,
    description,
    difficulty,
    estimatedHours,
    prerequisites,
    objectives,
    exercises,
    completionCriteria: objectives.map(
      (objective) => `Demonstrate that you can ${objective.charAt(0).toLowerCase()}${objective.slice(1).replace(/\.$/, "")}.`
    ),
  };
}

export const networkSecurityStage: Stage = {
  id: "network-security",
  number: 6,
  title: "Network Security",
  description:
    "Learn how networks are protected through security architecture, segmentation, firewalls, secure communications, monitoring and intrusion detection.",
  difficulty: "Intermediate",
  modules: [
    {
      id: "network-security-architecture",
      title: "Network Security Architecture",
      description:
        "Understand network defense principles, security boundaries and secure network design.",
      topics: [
        topic(
          "network-security-fundamentals",
          "Network Security Fundamentals",
          "Study network security objectives, common network threats, trust boundaries and layered defensive architecture.",
          "Intermediate",
          4,
          ["tcp-ip-model", "tcp-udp", "threats-vulnerabilities"],
          [
            "Explain the principles of network confidentiality, integrity and availability.",
            "Identify network trust boundaries and common security risks.",
            "Describe defense in depth and layered network protection.",
          ],
          [
            "Draw a secure network architecture for a small organization.",
            "Identify trust boundaries and defensive controls in a hypothetical network.",
          ],
        ),
        topic(
          "firewalls-access-control",
          "Firewalls and Network Access Control",
          "Understand firewall architectures, filtering policies, rule evaluation and network access control.",
          "Intermediate",
          5,
          ["network-security-fundamentals", "ipv4-addressing", "tcp-udp"],
          [
            "Explain packet filtering and stateful firewall concepts.",
            "Distinguish host-based and network-based firewalls.",
            "Design least-privilege network access policies.",
          ],
          [
            "Write a documented example firewall policy for a fictional organization.",
            "Review hypothetical firewall rules and identify overly broad permissions.",
          ],
        ),
        topic(
          "network-segmentation",
          "Network Segmentation and Zero Trust",
          "Explore network zones, segmentation, microsegmentation and zero-trust architecture.",
          "Advanced",
          5,
          ["firewalls-access-control", "authorization-access-control", "risk-management"],
          [
            "Explain the security benefits of network segmentation.",
            "Compare perimeter-based security with zero-trust principles.",
            "Design logical network zones for different trust levels.",
          ],
          [
            "Create a segmented network diagram for a school or small company.",
            "Evaluate a hypothetical network using zero-trust principles.",
          ],
        ),
      ],
    },
    {
      id: "secure-network-communications",
      title: "Secure Network Communications",
      description:
        "Study encrypted communication, secure remote access and wireless network protection.",
      topics: [
        topic(
          "vpn-secure-tunneling",
          "VPNs and Secure Tunneling",
          "Understand VPN architecture, encrypted tunnels, remote access and secure communication principles.",
          "Intermediate",
          4,
          ["network-security-fundamentals", "symmetric-asymmetric-encryption", "digital-signatures-pki"],
          [
            "Explain how VPNs protect network communications.",
            "Compare remote-access and site-to-site VPN architectures.",
            "Describe the role of encryption and authentication in secure tunnels.",
          ],
          [
            "Draw a VPN architecture for remote employees.",
            "Compare hypothetical VPN deployment models and their security trade-offs.",
          ],
        ),
        topic(
          "wireless-network-security",
          "Wireless Network Security",
          "Learn wireless security concepts, authentication, encryption and secure access point configuration.",
          "Intermediate",
          4,
          ["network-security-fundamentals", "authentication-fundamentals"],
          [
            "Explain wireless network security objectives.",
            "Compare modern wireless authentication and encryption approaches.",
            "Identify defensive configuration practices for wireless networks.",
          ],
          [
            "Create a wireless security checklist for a fictional organization.",
            "Evaluate hypothetical wireless configurations and recommend improvements.",
          ],
        ),
      ],
    },
    {
      id: "network-detection-defense",
      title: "Network Detection and Defense",
      description:
        "Understand intrusion detection, prevention and defensive traffic analysis.",
      topics: [
        topic(
          "ids-ips-fundamentals",
          "Intrusion Detection and Prevention",
          "Study IDS and IPS architectures, detection approaches, alert quality and defensive monitoring.",
          "Intermediate",
          5,
          ["network-security-fundamentals", "security-logging-monitoring"],
          [
            "Distinguish intrusion detection from intrusion prevention.",
            "Compare signature-based and anomaly-based detection.",
            "Explain false positives, false negatives and alert tuning.",
          ],
          [
            "Classify a set of fictional network security alerts.",
            "Design a basic detection policy for a hypothetical network.",
          ],
        ),
        topic(
          "network-monitoring-analysis",
          "Network Monitoring and Traffic Analysis",
          "Learn how defenders interpret network metadata, protocols and traffic patterns to identify security issues.",
          "Advanced",
          6,
          ["ids-ips-fundamentals", "dns", "http-https", "security-logging-monitoring"],
          [
            "Explain the role of network telemetry in security monitoring.",
            "Interpret basic protocol metadata and network traffic patterns.",
            "Distinguish normal network behavior from suspicious indicators in sample datasets.",
          ],
          [
            "Analyze a provided or self-generated benign sample traffic dataset.",
            "Write a short defensive network monitoring report.",
          ],
        ),
      ],
    },
  ],
};

export const webApplicationSecurityStage: Stage = {
  id: "web-application-security",
  number: 7,
  title: "Web & Application Security",
  description:
    "Understand web application architecture, secure coding, identity and session protection, API security and defensive application testing.",
  difficulty: "Advanced",
  modules: [
    {
      id: "web-security-foundations",
      title: "Web Security Foundations",
      description:
        "Understand how web applications work and where application security controls belong.",
      topics: [
        topic(
          "web-security-principles",
          "Web Security Principles",
          "Study browser-server communication, application trust boundaries and common web security design principles.",
          "Intermediate",
          4,
          ["http-web-architecture", "http-https", "network-security-fundamentals"],
          [
            "Explain the main components of a web application.",
            "Identify trust boundaries between browsers, servers and databases.",
            "Explain secure-by-design principles for web applications.",
          ],
          [
            "Draw the architecture and data flow of a simple web application.",
            "Identify sensitive data flows and trust boundaries in a sample application.",
          ],
        ),
        topic(
          "secure-authentication-sessions",
          "Secure Authentication and Session Management",
          "Explore secure login design, session lifecycle, cookie protection and account security.",
          "Advanced",
          5,
          ["web-security-principles", "authentication-fundamentals", "authorization-access-control"],
          [
            "Explain secure session lifecycle management.",
            "Identify protective cookie attributes and session security controls.",
            "Evaluate authentication designs using least privilege and secure defaults.",
          ],
          [
            "Review a fictional authentication design against an OWASP checklist.",
            "Create a session security requirements document for a sample application.",
          ],
        ),
        topic(
          "input-validation-data-security",
          "Input Validation and Data Security",
          "Understand input validation, output encoding, data handling and common application security weaknesses.",
          "Advanced",
          5,
          ["web-security-principles", "sql-fundamentals", "database-security"],
          [
            "Distinguish input validation from output encoding.",
            "Explain how secure data handling reduces application risk.",
            "Describe parameterized queries and safe database interaction.",
          ],
          [
            "Review sample code and identify missing validation or unsafe data handling.",
            "Create a secure input-handling checklist for a small application.",
          ],
        ),
      ],
    },
    {
      id: "api-and-secure-development",
      title: "API Security and Secure Development",
      description:
        "Learn to design and review secure APIs and integrate security into software development.",
      topics: [
        topic(
          "api-security",
          "API Security",
          "Study API authentication, authorization, data exposure, rate limiting and secure API design.",
          "Advanced",
          5,
          ["web-security-principles", "secure-authentication-sessions", "authorization-access-control"],
          [
            "Explain common API security requirements.",
            "Identify authorization and excessive data exposure risks.",
            "Design API access policies using least privilege.",
          ],
          [
            "Review a fictional API specification for security weaknesses.",
            "Create an API security checklist using OWASP guidance.",
          ],
        ),
        topic(
          "secure-coding-review",
          "Secure Coding and Code Review",
          "Learn secure development principles, dependency management, code review and security-focused software quality.",
          "Advanced",
          6,
          ["python-fundamentals", "javascript-fundamentals", "input-validation-data-security"],
          [
            "Explain secure coding principles and common implementation risks.",
            "Review dependencies and identify outdated or risky components.",
            "Apply a structured security checklist during code review.",
          ],
          [
            "Perform a defensive review of your own small application.",
            "Document findings and propose secure code improvements.",
          ],
        ),
      ],
    },
    {
      id: "application-security-assurance",
      title: "Application Security Assurance",
      description:
        "Understand application security verification, testing methodology and remediation.",
      topics: [
        topic(
          "web-security-testing",
          "Web Application Security Testing",
          "Study safe, authorized application security testing in local labs and intentionally vulnerable training applications.",
          "Advanced",
          6,
          ["api-security", "secure-coding-review", "threats-vulnerabilities"],
          [
            "Explain the stages of an authorized application security assessment.",
            "Map application security checks to recognized testing standards.",
            "Document findings with evidence, impact and remediation recommendations.",
          ],
          [
            "Assess an intentionally vulnerable local training application within its permitted scope.",
            "Write a concise application security assessment report.",
          ],
        ),
      ],
    },
  ],
};

export const securityOperationsStage: Stage = {
  id: "security-operations",
  number: 8,
  title: "Security Operations & Threat Intelligence",
  description:
    "Learn how security teams monitor systems, analyze logs, build detections, understand threat intelligence and coordinate incident response.",
  difficulty: "Advanced",
  modules: [
    {
      id: "security-operations-center",
      title: "Security Operations Center",
      description:
        "Understand SOC responsibilities, security monitoring and log analysis.",
      topics: [
        topic(
          "soc-fundamentals",
          "Security Operations Center Fundamentals",
          "Explore SOC responsibilities, monitoring workflows, analyst roles, alert triage and escalation.",
          "Intermediate",
          4,
          ["security-logging-monitoring", "incident-response"],
          [
            "Explain the purpose and responsibilities of a SOC.",
            "Describe alert triage and incident escalation workflows.",
            "Distinguish monitoring, detection and response activities.",
          ],
          [
            "Map a fictional security alert through a SOC workflow.",
            "Design a basic SOC responsibility and escalation chart.",
          ],
        ),
        topic(
          "siem-log-analysis",
          "SIEM and Log Analysis",
          "Understand security information and event management, log sources, event correlation and investigation workflows.",
          "Advanced",
          6,
          ["soc-fundamentals", "linux-services-logging", "network-monitoring-analysis"],
          [
            "Explain how SIEM platforms collect and correlate security events.",
            "Identify useful endpoint, network and application log sources.",
            "Interpret sample security events and construct an investigation timeline.",
          ],
          [
            "Analyze a benign sample log dataset and summarize notable events.",
            "Design a basic event correlation rule using fictional events.",
          ],
        ),
      ],
    },
    {
      id: "detection-threat-intelligence",
      title: "Detection Engineering and Threat Intelligence",
      description:
        "Study defensive detection logic, intelligence sources and structured threat knowledge.",
      topics: [
        topic(
          "detection-engineering",
          "Detection Engineering",
          "Learn how defenders design, test, document and improve security detections.",
          "Advanced",
          6,
          ["siem-log-analysis", "ids-ips-fundamentals"],
          [
            "Explain the lifecycle of a security detection.",
            "Distinguish useful detection logic from noisy alert rules.",
            "Evaluate detection coverage and document tuning decisions.",
          ],
          [
            "Write a conceptual detection specification for a fictional security event.",
            "Evaluate sample detection rules for false positives and missing coverage.",
          ],
        ),
        topic(
          "threat-intelligence",
          "Cyber Threat Intelligence",
          "Understand threat intelligence sources, indicators, context, confidence and responsible intelligence use.",
          "Advanced",
          5,
          ["threats-vulnerabilities", "security-logging-monitoring"],
          [
            "Distinguish strategic, operational and tactical threat intelligence.",
            "Explain indicators of compromise and their limitations.",
            "Evaluate intelligence reliability, context and confidence.",
          ],
          [
            "Analyze a public defensive threat report and summarize its key findings.",
            "Create a structured threat intelligence brief using public information.",
          ],
        ),
        topic(
          "threat-hunting",
          "Defensive Threat Hunting",
          "Learn hypothesis-driven investigation using authorized telemetry and benign datasets.",
          "Advanced",
          6,
          ["detection-engineering", "threat-intelligence", "siem-log-analysis"],
          [
            "Explain the purpose of proactive defensive threat hunting.",
            "Develop testable hypotheses from security context.",
            "Document investigation scope, evidence and conclusions.",
          ],
          [
            "Develop a threat-hunting hypothesis using a public sample dataset.",
            "Write a defensive investigation summary with supporting evidence.",
          ],
        ),
      ],
    },
    {
      id: "incident-response-practice",
      title: "Incident Handling and Recovery",
      description:
        "Study incident coordination, investigation records, containment planning and recovery.",
      topics: [
        topic(
          "incident-handling",
          "Incident Handling and Recovery",
          "Apply structured incident response principles to fictional and controlled defensive scenarios.",
          "Advanced",
          6,
          ["soc-fundamentals", "siem-log-analysis", "incident-response"],
          [
            "Explain preparation, detection, response and recovery activities.",
            "Develop an incident timeline from provided evidence.",
            "Recommend proportionate containment and recovery measures.",
          ],
          [
            "Work through a fictional incident-response tabletop scenario.",
            "Prepare an incident report with timeline, impact and lessons learned.",
          ],
        ),
      ],
    },
  ],
};

export const securityAssessmentCapstoneStage: Stage = {
  id: "security-assessment-capstone",
  number: 9,
  title: "Security Assessment & Capstone",
  description:
    "Bring together technical knowledge, risk analysis, authorized security assessment, remediation and professional reporting in a substantial defensive project.",
  difficulty: "Expert",
  modules: [
    {
      id: "assessment-methodology",
      title: "Security Assessment Methodology",
      description:
        "Learn how to plan and conduct scoped, authorized security reviews.",
      topics: [
        topic(
          "security-assessment-planning",
          "Security Assessment Planning and Scope",
          "Understand authorization, rules of engagement, assessment scope, safety boundaries and responsible reporting.",
          "Advanced",
          4,
          ["risk-management", "network-security-fundamentals", "web-security-principles"],
          [
            "Define scope, objectives and authorization requirements for an assessment.",
            "Explain rules of engagement and assessment safety boundaries.",
            "Create a repeatable assessment plan with clear deliverables.",
          ],
          [
            "Write a scope and authorization document for a fictional organization.",
            "Create a checklist for a controlled local security assessment.",
          ],
        ),
        topic(
          "asset-threat-modeling",
          "Asset Inventory and Threat Modeling",
          "Learn to identify assets, trust boundaries, threats and security requirements before an assessment.",
          "Advanced",
          5,
          ["security-assessment-planning", "network-segmentation", "web-security-principles"],
          [
            "Identify assets and their security requirements.",
            "Create threat models using structured methodologies.",
            "Prioritize threats using likelihood and impact.",
          ],
          [
            "Build an asset inventory for a fictional organization.",
            "Create a threat model and document proposed mitigations.",
          ],
        ),
        topic(
          "vulnerability-management",
          "Vulnerability Management and Prioritization",
          "Study vulnerability identification, validation, risk prioritization, remediation tracking and verification.",
          "Advanced",
          5,
          ["asset-threat-modeling", "threats-vulnerabilities", "risk-management"],
          [
            "Explain the vulnerability management lifecycle.",
            "Prioritize findings using severity, exposure and business context.",
            "Track remediation and verify corrective actions.",
          ],
          [
            "Prioritize a fictional vulnerability register using risk criteria.",
            "Create a remediation tracking report for a sample environment.",
          ],
        ),
      ],
    },
    {
      id: "security-validation-remediation",
      title: "Security Validation and Remediation",
      description:
        "Evaluate defensive controls, document weaknesses and communicate actionable improvements.",
      topics: [
        topic(
          "security-control-validation",
          "Security Control Validation",
          "Understand how to verify that security controls work as intended using safe, documented tests.",
          "Advanced",
          5,
          ["vulnerability-management", "windows-security-controls", "linux-system-hardening"],
          [
            "Explain the difference between control design and operating effectiveness.",
            "Develop safe validation criteria for selected security controls.",
            "Document test evidence and control gaps.",
          ],
          [
            "Create a control validation plan for a fictional system.",
            "Evaluate sample control evidence and document conclusions.",
          ],
        ),
        topic(
          "remediation-reporting",
          "Remediation and Professional Reporting",
          "Learn to communicate security findings clearly, prioritize recommendations and verify remediation.",
          "Advanced",
          4,
          ["security-control-validation", "incident-handling"],
          [
            "Write clear findings with evidence, impact and context.",
            "Recommend practical remediation actions based on risk.",
            "Communicate technical results to technical and nontechnical audiences.",
          ],
          [
            "Write a professional report based on a fictional assessment.",
            "Convert technical findings into an executive summary and remediation plan.",
          ],
        ),
      ],
    },
    {
      id: "final-capstone",
      title: "Final Security Capstone",
      description:
        "Integrate networking, application security, system security and security operations in a documented defensive project.",
      topics: [
        topic(
          "security-capstone",
          "Integrated Cybersecurity Capstone Project",
          "Design, implement and evaluate a defensive security solution in an owned or explicitly authorized environment.",
          "Expert",
          20,
          [
            "security-assessment-planning",
            "asset-threat-modeling",
            "vulnerability-management",
            "security-control-validation",
            "remediation-reporting",
            "threat-hunting",
            "web-security-testing",
          ],
          [
            "Define a meaningful cybersecurity problem, scope and measurable objectives.",
            "Build and evaluate a working defensive solution with reproducible evidence.",
            "Present limitations, security implications, results and future improvements in a professional report.",
          ],
          [
            "Build a defensive security tool, monitoring solution or secure application in a controlled environment.",
            "Publish documentation, architecture, tests, evaluation results and a responsible-use statement.",
            "Present the project and reflect on its limitations and possible improvements.",
          ],
        ),
      ],
    },
  ],
};
