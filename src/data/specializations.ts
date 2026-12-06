export type Specialization = {
  slug: string;
  number: string;
  title: string;
  description: string;
  overview: string;
  focus: string[];
  concepts: string[];
  projects: { title: string; description: string }[];
};

export const specializations: Specialization[] = [
  {
    slug: "offensive-security",
    number: "01",
    title: "Offensive Security",
    description: "Understand vulnerabilities through authorized security testing.",
    overview: "Learn how security professionals assess systems with explicit permission, document weaknesses and help organizations improve their defenses.",
    focus: ["Security testing methodology", "Networking and operating-system fundamentals", "Vulnerability assessment", "Responsible disclosure and reporting"],
    concepts: ["Networking fundamentals", "Linux fundamentals", "Web security concepts", "Security assessment methodology"],
    projects: [
      { title: "Local security lab", description: "Build an isolated practice environment and document security observations from systems you own or are explicitly authorized to test." },
      { title: "Security assessment report", description: "Write a professional report explaining scope, methodology, findings, risk and remediation for a deliberately vulnerable training application." }
    ]
  },
  {
    slug: "defensive-security",
    number: "02",
    title: "Defensive Security",
    description: "Learn monitoring, detection, incident response and defense.",
    overview: "Explore how defenders monitor systems, recognize suspicious activity, investigate alerts and strengthen the security of an organization's infrastructure.",
    focus: ["Security monitoring", "Log analysis", "Incident response principles", "System hardening and recovery"],
    concepts: ["Operating-system logs", "Network monitoring", "Threat detection", "Security policies"],
    projects: [
      { title: "Log analysis dashboard", description: "Create a dashboard that summarizes sample system logs and highlights unusual patterns using a clearly documented dataset." },
      { title: "System hardening checklist", description: "Develop and test a defensive configuration checklist for a local virtual machine." }
    ]
  },
  {
    slug: "security-research",
    number: "03",
    title: "Security Research",
    description: "Investigate security problems and develop original solutions.",
    overview: "Develop the scientific and technical skills needed to investigate security questions, evaluate evidence and communicate reproducible findings.",
    focus: ["Research methodology", "Reading technical papers", "Experimental design", "Reproducible results"],
    concepts: ["Probability and statistics", "Algorithms and data structures", "Formal reasoning", "Scientific writing"],
    projects: [
      { title: "Reproducible security study", description: "Choose a narrow defensive security question, define a measurable hypothesis and publish your methodology and results." },
      { title: "Security paper review", description: "Compare published approaches to one security problem and summarize their assumptions, strengths and limitations." }
    ]
  },
  {
    slug: "cryptography",
    number: "04",
    title: "Cryptography",
    description: "Explore encryption, mathematical foundations and secure protocols.",
    overview: "Study the mathematics and design principles behind confidentiality, integrity, authentication and secure communication.",
    focus: ["Symmetric and public-key cryptography", "Hash functions and digital signatures", "Mathematical foundations", "Protocol design and analysis"],
    concepts: ["Modular arithmetic", "Number theory", "Probability", "Computational complexity"],
    projects: [
      { title: "Cryptography learning toolkit", description: "Build educational demonstrations of classical ciphers, hashing concepts and modular arithmetic. Clearly label demonstrations that are not secure for real-world use." },
      { title: "Protocol explainer", description: "Create a visual educational explanation of how a well-documented secure communication protocol establishes trust." }
    ]
  },
  {
    slug: "application-security",
    number: "05",
    title: "Application Security",
    description: "Design, assess and improve the security of software.",
    overview: "Learn to build safer applications by understanding common software weaknesses, secure development practices, testing and remediation.",
    focus: ["Secure software development", "Input validation and access control", "Application security testing", "Dependency and configuration management"],
    concepts: ["HTTP and web architecture", "Authentication and authorization", "Databases", "Secure coding principles"],
    projects: [
      { title: "Secure web application", description: "Build a small application with carefully implemented authentication, authorization, validation and documented security decisions." },
      { title: "Dependency risk report", description: "Audit dependencies in your own project, explain identified risks and document safe updates." }
    ]
  },
  {
    slug: "ai-cybersecurity",
    number: "06",
    title: "AI & Cybersecurity",
    description: "Study machine learning applications and security challenges.",
    overview: "Explore how machine learning can support defensive security while understanding model limitations, evaluation quality and risks to AI systems.",
    focus: ["Machine learning fundamentals", "Anomaly detection", "Dataset quality and evaluation", "AI system security and robustness"],
    concepts: ["Linear algebra", "Probability and statistics", "Machine learning", "Data preprocessing and evaluation"],
    projects: [
      { title: "Network anomaly research", description: "Evaluate a model on a public, appropriately licensed network-security dataset and report precision, recall and limitations." },
      { title: "AI security analysis", description: "Study a documented AI security risk and develop a defensive evaluation checklist with reproducible tests." }
    ]
  }
];

export function getSpecialization(slug: string) {
  return specializations.find((item) => item.slug === slug);
}
