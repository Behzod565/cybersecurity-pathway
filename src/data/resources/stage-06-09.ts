import type { LearningResource } from "@/types/curriculum";

function resource(
  id: string,
  title: string,
  provider: string,
  url: string,
  description: string,
  estimatedMinutes: number,
  type: LearningResource["type"] = "Documentation",
  requiresAccount = false,
): LearningResource {
  return {
    id,
    title,
    provider,
    url,
    type,
    access: "Free",
    description,
    estimatedMinutes,
    requiresAccount,
    language: "English",
  };
}

export const stage06Resources: Record<string, LearningResource[]> = {
  "network-security-fundamentals": [
    resource("nist-network-security", "Guidelines on Firewalls and Firewall Policy", "NIST", "https://csrc.nist.gov/pubs/sp/800/41/r1/final", "Understand firewall technologies and network security policy design.", 75),
    resource("cisco-networking-course", "Networking Basics", "Cisco Networking Academy", "https://www.cisco.com/site/us/en/learn/training-certifications/training/netacad/index.html", "Build foundational networking knowledge through Cisco's free self-paced learning platform. Check the course page for account requirements.", 360, "Course", true),
  ],
  "firewalls-access-control": [
    resource("nist-firewall-guidance", "Firewall Guidelines", "NIST", "https://csrc.nist.gov/pubs/sp/800/41/r1/final", "Study firewall architectures, policy design and security considerations.", 60),
    resource("ubuntu-firewall-guide", "Firewall Configuration", "Ubuntu Documentation", "https://ubuntu.com/server/docs/how-to/security/firewalls/", "Learn host-based firewall concepts, traffic filtering and firewall logging.", 60),
  ],
  "network-segmentation": [
    resource("nist-zero-trust", "Zero Trust Architecture", "NIST", "https://csrc.nist.gov/pubs/sp/800/207/final", "Learn zero-trust architecture principles and resource-focused access decisions.", 90),
    resource("cisa-microsegmentation", "The Journey to Zero Trust: Microsegment", "CISA", "https://www.cisa.gov/sites/default/files/2025-07/ZT-Microsegmentation-Guidance-Part-One_508c.pdf", "Understand network segmentation, microsegmentation and how isolation limits the impact of security incidents.", 75),
  ],
  "vpn-secure-tunneling": [
    resource("nist-vpn", "Guide to IPsec VPNs", "NIST", "https://csrc.nist.gov/pubs/sp/800/77/r1/final", "Understand IPsec VPN architecture and secure network communications.", 75),
    resource("wireguard-quickstart", "WireGuard Quick Start", "WireGuard", "https://www.wireguard.com/quickstart/", "Study modern VPN architecture, peer configuration concepts and secure tunneling.", 60),
  ],
  "wireless-network-security": [
    resource("nist-wireless", "Guidelines for Securing Wireless Local Area Networks", "NIST", "https://csrc.nist.gov/pubs/sp/800/153/final", "Study wireless network security design, configuration and monitoring.", 75),
    resource("microsoft-wifi-security", "Wi-Fi Protection: WPA3 and OWE", "Microsoft Learn", "https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/wi-fi-protection", "Understand modern Wi-Fi security standards, authentication and encryption.", 45),
  ],
  "ids-ips-fundamentals": [
    resource("snort-documentation", "Snort Documentation", "Cisco", "https://docs.snort.org/", "Explore an open-source network intrusion detection and prevention system from a defensive perspective.", 60),
    resource("snort-official-guides", "Snort Official Documentation and Guides", "Snort", "https://snort.org/documents", "Study IDS/IPS concepts, configuration documentation and defensive monitoring.", 60),
  ],
  "network-monitoring-analysis": [
    resource("wireshark-documentation", "Wireshark User's Guide", "Wireshark", "https://www.wireshark.org/docs/wsug_html_chunked/", "Learn network protocol analysis using authorized sample traffic and your own lab.", 90),
    resource("wireshark-sample-captures", "Wireshark Sample Captures", "Wireshark", "https://wiki.wireshark.org/SampleCaptures", "Practice identifying protocols and interpreting packets using publicly provided sample capture files.", 60, "Practice"),
  ],
};

export const stage07Resources: Record<string, LearningResource[]> = {
  "web-security-principles": [
    resource("owasp-web-security", "OWASP Web Security Testing Guide", "OWASP", "https://owasp.org/www-project-web-security-testing-guide/", "Understand web application security concepts and structured testing methodology.", 90),
    resource("owasp-top-10-2025", "OWASP Top 10: 2025", "OWASP", "https://top10.owasp.org/", "Study the latest major categories of web application security risks and their defensive implications.", 90),
  ],
  "secure-authentication-sessions": [
    resource("owasp-session", "Session Management Cheat Sheet", "OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html", "Study secure session handling, cookies and session lifecycle protections.", 60),
    resource("mdn-cookies", "HTTP Cookies Guide", "MDN", "https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies", "Understand cookie security attributes, browser behavior and secure cookie configuration.", 45),
  ],
  "input-validation-data-security": [
    resource("owasp-input-validation", "Input Validation Cheat Sheet", "OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html", "Learn input validation principles and safe handling of untrusted data.", 50),
    resource("owasp-sql-injection-prevention", "SQL Injection Prevention Cheat Sheet", "OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html", "Learn parameterized queries, safe database interaction and defensive SQL coding practices.", 60),
  ],
  "api-security": [
    resource("owasp-api-top-ten", "OWASP API Security Top 10", "OWASP", "https://owasp.org/www-project-api-security/", "Explore common API security risks and defensive design recommendations.", 75),
    resource("owasp-rest-security", "REST Security Cheat Sheet", "OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html", "Study secure REST API design, authentication, authorization and defensive configuration.", 60),
  ],
  "secure-coding-review": [
    resource("owasp-secure-coding", "OWASP Cheat Sheet Series", "OWASP", "https://cheatsheetseries.owasp.org/", "Use practical secure development guidance for application design and code review.", 90),
    resource("owasp-secure-code-review", "Secure Code Review Cheat Sheet", "OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Secure_Code_Review_Cheat_Sheet.html", "Follow a structured review process covering application logic, dependencies, configuration and common security weaknesses.", 60),
  ],
  "web-security-testing": [
    resource("owasp-testing-guide", "Web Security Testing Guide", "OWASP", "https://owasp.org/www-project-web-security-testing-guide/", "Follow a structured methodology for authorized web application security assessments.", 90),
    resource("portswigger-web-academy", "Web Security Academy", "PortSwigger", "https://portswigger.net/web-security/", "Practice web security concepts through free interactive labs in PortSwigger's authorized training environment.", 180, "Interactive Lab"),
  ],
};

export const stage08Resources: Record<string, LearningResource[]> = {
  "soc-fundamentals": [
    resource("cisa-soc-guidance", "Cybersecurity Best Practices", "CISA", "https://www.cisa.gov/resources-tools/resources/cybersecurity-best-practices", "Explore defensive security practices relevant to monitoring and security operations.", 60),
    resource("microsoft-student-soc", "Introduction to Student Security Operations Centers", "Microsoft Learn", "https://learn.microsoft.com/en-us/training/paths/introduction-student-security-operations-centers/", "Learn SOC roles, workflows, security tools and ethical responsibilities through a student-focused learning path.", 125, "Course"),
  ],
  "siem-log-analysis": [
    resource("splunk-security-learning", "Splunk Security Learning Resources", "Splunk", "https://www.splunk.com/en_us/training.html", "Explore security monitoring and SIEM learning materials; check individual course access terms.", 60),
    resource("splunk-free-courses", "Splunk Free Training Courses", "Splunk", "https://www.splunk.com/en_us/training/free-courses/overview.html", "Study Splunk fundamentals, searching, dashboards and security use cases through self-paced courses.", 120, "Course", true),
  ],
  "detection-engineering": [
    resource("sigma-specification", "Sigma Rules Specification", "Sigma", "https://sigmahq.io/docs/", "Learn a generic format for describing and sharing defensive detection rules.", 75),
    resource("sigma-rule-repository", "Sigma Detection Rule Repository", "SigmaHQ", "https://github.com/SigmaHQ/sigma", "Study community-maintained defensive detection rules and understand how detection logic is documented.", 90, "Practice"),
  ],
  "threat-intelligence": [
    resource("mitre-attack", "MITRE ATT&CK Knowledge Base", "MITRE", "https://attack.mitre.org/", "Study a structured knowledge base of adversary behaviors for defensive analysis and detection.", 90),
    resource("cisa-threat-advisories", "Cybersecurity Advisories", "CISA", "https://www.cisa.gov/news-events/cybersecurity-advisories", "Analyze public defensive advisories and extract affected systems, indicators, context and recommended mitigations.", 60),
  ],
  "threat-hunting": [
    resource("elastic-threat-hunting", "Threat Hunting Documentation", "Elastic", "https://www.elastic.co/guide/index.html", "Explore defensive search, investigation and analytics concepts using documented sample environments.", 75),
    resource("cyberdefenders-blue-team-labs", "Blue Team Training Labs", "CyberDefenders", "https://cyberdefenders.org/", "Practice defensive investigation and threat-hunting skills using guided blue-team challenges and datasets.", 180, "Interactive Lab", true),
  ],
  "incident-handling": [
    resource("nist-incident-response-guide", "Incident Response Recommendations", "NIST", "https://csrc.nist.gov/pubs/sp/800/61/r3/final", "Study incident response preparation, detection, response and recovery.", 90),
    resource("cisa-incident-response-playbook", "Incident Response Playbook", "CISA", "https://www.cisa.gov/sites/default/files/2024-08/Federal_Government_Cybersecurity_Incident_and_Vulnerability_Response_Playbooks_508C.pdf", "Review a structured incident response playbook covering preparation, detection, analysis, containment, recovery and follow-up.", 90, "Documentation"),
  ],
};

export const stage09Resources: Record<string, LearningResource[]> = {
  "security-assessment-planning": [
    resource("nist-assessment-guide", "Technical Guide to Information Security Testing and Assessment", "NIST", "https://csrc.nist.gov/pubs/sp/800/115/final", "Understand assessment planning, scope, testing methodology and reporting.", 90),
    resource("owasp-testing-framework", "Web Security Testing Framework", "OWASP", "https://wstg.owasp.org/latest/03-The_OWASP_Testing_Framework/0-The_Web_Security_Testing_Framework/", "Explore how security testing activities fit into requirements, architecture, development and ongoing assessment.", 60),
  ],
  "asset-threat-modeling": [
    resource("owasp-threat-modeling", "Threat Modeling", "OWASP", "https://owasp.org/www-community/Threat_Modeling", "Learn structured threat modeling and security design analysis.", 60),
    resource("owasp-threat-modeling-cheatsheet", "Threat Modeling Cheat Sheet", "OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html", "Follow a repeatable process for modeling systems, identifying threats and selecting mitigations.", 60),
  ],
  "vulnerability-management": [
    resource("cisa-kev", "Known Exploited Vulnerabilities Catalog", "CISA", "https://www.cisa.gov/known-exploited-vulnerabilities-catalog", "Study vulnerability prioritization using a public catalog of exploited vulnerabilities.", 45),
    resource("first-cvss-v4", "CVSS v4.0 User Guide", "FIRST", "https://www.first.org/cvss/user-guide", "Learn to interpret vulnerability severity and understand how threat and environmental context affect prioritization.", 75),
  ],
  "security-control-validation": [
    resource("nist-security-assessment", "Assessing Security and Privacy Controls", "NIST", "https://csrc.nist.gov/pubs/sp/800/53a/r5/final", "Learn how to assess security controls and evaluate supporting evidence.", 90),
    resource("nist-rmf-assess", "Risk Management Framework: Assess Step", "NIST", "https://csrc.nist.gov/Projects/risk-management/about-rmf/assess-step", "Understand assessment planning, evidence review, control evaluation and remediation actions.", 60),
  ],
  "remediation-reporting": [
    resource("nist-risk-assessment", "Guide for Conducting Risk Assessments", "NIST", "https://csrc.nist.gov/pubs/sp/800/30/r1/final", "Study risk assessment, impact analysis and communicating risk.", 75),
    resource("owasp-vulnerability-disclosure", "Vulnerability Disclosure Cheat Sheet", "OWASP", "https://cheatsheetseries.owasp.org/cheatsheets/Vulnerability_Disclosure_Cheat_Sheet.html", "Learn how to communicate vulnerability findings responsibly and structure clear disclosure information.", 45),
  ],
  "security-capstone": [
    resource("nist-ssdf", "Secure Software Development Framework", "NIST", "https://csrc.nist.gov/pubs/sp/800/218/final", "Use a recognized framework to plan, implement and evaluate secure software development practices.", 90),
    resource("nist-csf", "Cybersecurity Framework 2.0", "NIST", "https://www.nist.gov/cyberframework", "Use a widely recognized framework to organize cybersecurity outcomes and evaluate the purpose and impact of your capstone.", 90),
  ],
};
