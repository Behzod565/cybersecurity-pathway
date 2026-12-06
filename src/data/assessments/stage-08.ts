import type { TopicAssessment } from "@/types/assessment";

export const stage08Assessments: TopicAssessment[] = [
  {
    "topicId": "soc-fundamentals",
    "passingScore": 80,
    "questions": [
  {
    "id": "soc-fundamentals-q1",
    "question": "What is the primary role of a Security Operations Center (SOC)?",
    "options": [
      "Design office furniture",
      "Manage employee payroll",
      "Monitor, detect, investigate, and coordinate responses to security events",
      "Replace software development"
    ],
    "correctAnswer": 2,
    "explanation": "A SOC provides ongoing security monitoring and incident coordination."
  },
  {
    "id": "soc-fundamentals-q2",
    "question": "What is a security event?",
    "options": [
      "Any observable occurrence relevant to a system or network",
      "Always a confirmed data breach",
      "Only a successful attack",
      "A routine software license"
    ],
    "correctAnswer": 0,
    "explanation": "Events include normal and unusual activity; investigation determines whether they indicate an incident."
  },
  {
    "id": "soc-fundamentals-q3",
    "question": "Why do SOC teams use alert prioritization?",
    "options": [
      "To investigate alerts in alphabetical order",
      "To suppress every low-volume event",
      "To avoid documenting decisions",
      "To focus attention on events with the greatest potential risk"
    ],
    "correctAnswer": 3,
    "explanation": "Prioritization helps analysts allocate limited time according to severity and context."
  },
  {
    "id": "soc-fundamentals-q4",
    "question": "What is an escalation procedure?",
    "options": [
      "A way to delete alerts automatically",
      "A defined process for transferring an issue to the appropriate team or authority",
      "A method for disabling endpoint security",
      "A schedule for changing IP addresses"
    ],
    "correctAnswer": 1,
    "explanation": "Escalation ensures that incidents requiring additional expertise or authority reach the right responders."
  },
  {
    "id": "soc-fundamentals-q5",
    "question": "Why are shift handover notes important in a SOC?",
    "options": [
      "They remove the need for incident records",
      "They guarantee that alerts are false positives",
      "They preserve investigation context and outstanding tasks between analysts",
      "They expose passwords to the next shift"
    ],
    "correctAnswer": 2,
    "explanation": "Clear handovers maintain continuity and prevent important investigative work from being lost."
  }
]
  },
  {
    "topicId": "siem-log-analysis",
    "passingScore": 80,
    "questions": [
  {
    "id": "siem-log-analysis-q1",
    "question": "What is the main purpose of a SIEM platform?",
    "options": [
      "Aggregate and analyze security-relevant events from multiple sources",
      "Replace every endpoint operating system",
      "Automatically prove user identity",
      "Provide unlimited network bandwidth"
    ],
    "correctAnswer": 0,
    "explanation": "SIEM platforms centralize logs and support correlation, alerting, and investigation."
  },
  {
    "id": "siem-log-analysis-q2",
    "question": "Why is log normalization useful?",
    "options": [
      "It removes timestamps",
      "It converts events into a consistent structure for analysis",
      "It prevents every false positive",
      "It hides the original event source"
    ],
    "correctAnswer": 1,
    "explanation": "Consistent fields make it easier to search and correlate events from different systems."
  },
  {
    "id": "siem-log-analysis-q3",
    "question": "What can repeated failed logins followed by a successful login suggest?",
    "options": [
      "A guaranteed system update",
      "A normal backup process",
      "A possible account compromise that needs contextual investigation",
      "A DNS configuration change"
    ],
    "correctAnswer": 2,
    "explanation": "This sequence may indicate password guessing or credential misuse, but must be investigated in context."
  },
  {
    "id": "siem-log-analysis-q4",
    "question": "Why should SIEM alerts include asset and identity context?",
    "options": [
      "To make every alert critical",
      "To remove the need for analysts",
      "To hide event sources",
      "To help analysts assess ownership, importance, and potential impact"
    ],
    "correctAnswer": 3,
    "explanation": "Context helps determine whether an event affects a critical system or sensitive account."
  },
  {
    "id": "siem-log-analysis-q5",
    "question": "What is a log retention policy intended to define?",
    "options": [
      "How long logs are kept and how they are protected or disposed of",
      "Which users may invent timestamps",
      "How to disable all audit records",
      "How to remove security controls"
    ],
    "correctAnswer": 0,
    "explanation": "Retention policies balance investigative needs, compliance requirements, storage, and privacy."
  }
]
  },
  {
    "topicId": "detection-engineering",
    "passingScore": 80,
    "questions": [
  {
    "id": "detection-engineering-q1",
    "question": "What is the goal of detection engineering?",
    "options": [
      "Create as many alerts as possible",
      "Design, test, and improve detections for meaningful suspicious behavior",
      "Replace incident response teams",
      "Disable security telemetry"
    ],
    "correctAnswer": 1,
    "explanation": "Detection engineering develops reliable ways to identify relevant threats using available telemetry."
  },
  {
    "id": "detection-engineering-q2",
    "question": "What is a detection use case?",
    "options": [
      "A list of employee holidays",
      "A network hardware warranty",
      "A defined suspicious behavior or scenario that monitoring should identify",
      "A software installation license"
    ],
    "correctAnswer": 2,
    "explanation": "A use case describes a behavior of interest and the logic or evidence used to detect it."
  },
  {
    "id": "detection-engineering-q3",
    "question": "Why should detection rules be tested with known benign activity?",
    "options": [
      "To ensure they never produce alerts",
      "To remove all event data",
      "To make every event appear malicious",
      "To assess false positives and operational impact"
    ],
    "correctAnswer": 3,
    "explanation": "Testing with benign activity helps reveal noisy or overly broad detection logic."
  },
  {
    "id": "detection-engineering-q4",
    "question": "What is detection coverage?",
    "options": [
      "The extent to which relevant threats or behaviors can be observed and detected",
      "The number of monitors in an office",
      "The size of a log archive",
      "The number of passwords reset each month"
    ],
    "correctAnswer": 0,
    "explanation": "Coverage describes how well detection capabilities address the organization's threat scenarios."
  },
  {
    "id": "detection-engineering-q5",
    "question": "Why should detection rules be version-controlled?",
    "options": [
      "To prevent analysts from reviewing changes",
      "To track changes, support review, and allow controlled rollback",
      "To make alerts invisible",
      "To remove the need for testing"
    ],
    "correctAnswer": 1,
    "explanation": "Version control provides history and supports reliable collaboration and change management."
  }
]
  },
  {
    "topicId": "threat-intelligence",
    "passingScore": 80,
    "questions": [
  {
    "id": "threat-intelligence-q1",
    "question": "What is the purpose of cyber threat intelligence?",
    "options": [
      "Collect information about threats to support security decisions",
      "Guarantee that attacks never occur",
      "Replace all technical controls",
      "Publish private user data"
    ],
    "correctAnswer": 0,
    "explanation": "Threat intelligence provides analyzed information about threats, adversaries, and relevant risks."
  },
  {
    "id": "threat-intelligence-q2",
    "question": "What is an indicator of compromise (IOC)?",
    "options": [
      "A guarantee that a system is safe",
      "A general software feature",
      "An observable artifact that may indicate malicious activity",
      "A user interface preference"
    ],
    "correctAnswer": 2,
    "explanation": "Examples include suspicious file hashes, domains, or IP addresses, which require contextual assessment."
  },
  {
    "id": "threat-intelligence-q3",
    "question": "Why does threat intelligence require context?",
    "options": [
      "Every indicator is malicious forever",
      "Context is only useful for marketing",
      "An indicator always identifies one attacker",
      "The same indicator can be benign, outdated, or shared by unrelated activity"
    ],
    "correctAnswer": 3,
    "explanation": "Context helps analysts assess relevance, confidence, freshness, and potential false positives."
  },
  {
    "id": "threat-intelligence-q4",
    "question": "What does the confidence level of an intelligence report communicate?",
    "options": [
      "The certainty or reliability of an assessment",
      "The number of computers in an office",
      "The physical size of a network",
      "The encryption key length"
    ],
    "correctAnswer": 0,
    "explanation": "Confidence communicates how strongly the available evidence supports an intelligence judgment."
  },
  {
    "id": "threat-intelligence-q5",
    "question": "Why should threat intelligence be mapped to an organization's assets and risks?",
    "options": [
      "To collect every indicator without filtering",
      "To identify which information is relevant to the organization's environment",
      "To replace asset inventory",
      "To automatically block all external traffic"
    ],
    "correctAnswer": 1,
    "explanation": "Mapping intelligence to the environment helps prioritize threats that could affect actual systems."
  }
]
  },
  {
    "topicId": "threat-hunting",
    "passingScore": 80,
    "questions": [
  {
    "id": "threat-hunting-q1",
    "question": "What distinguishes threat hunting from routine alert monitoring?",
    "options": [
      "It only reviews software licenses",
      "It assumes every employee is malicious",
      "It proactively investigates hypotheses about threats that may not have generated alerts",
      "It disables detection systems"
    ],
    "correctAnswer": 2,
    "explanation": "Threat hunting proactively searches for suspicious activity using hypotheses and available evidence."
  },
  {
    "id": "threat-hunting-q2",
    "question": "What is a hunting hypothesis?",
    "options": [
      "A verified conclusion that needs no evidence",
      "A firewall configuration",
      "A list of random IP addresses",
      "A testable idea about possible suspicious behavior in an environment"
    ],
    "correctAnswer": 3,
    "explanation": "A hypothesis guides a focused investigation and can be supported or rejected by evidence."
  },
  {
    "id": "threat-hunting-q3",
    "question": "Why is endpoint telemetry valuable during threat hunting?",
    "options": [
      "It can provide process, identity, and host activity context",
      "It always reveals an attacker's identity",
      "It replaces network logs",
      "It guarantees complete visibility"
    ],
    "correctAnswer": 0,
    "explanation": "Endpoint telemetry can help analysts understand what processes and users were doing on a host."
  },
  {
    "id": "threat-hunting-q4",
    "question": "What should a hunter do when a hypothesis is not supported by evidence?",
    "options": [
      "Invent supporting evidence",
      "Record the result and refine or reject the hypothesis",
      "Delete all collected data",
      "Declare a confirmed incident"
    ],
    "correctAnswer": 1,
    "explanation": "A disciplined hunt documents negative results and avoids conclusions unsupported by evidence."
  },
  {
    "id": "threat-hunting-q5",
    "question": "Why should threat-hunting queries be validated before operational use?",
    "options": [
      "To increase the number of unrelated results",
      "To remove all timestamps",
      "To check correctness, performance, and expected results",
      "To bypass access controls"
    ],
    "correctAnswer": 2,
    "explanation": "Validation reduces misleading results and unnecessary load on monitoring systems."
  }
]
  },
  {
    "topicId": "incident-handling",
    "passingScore": 80,
    "questions": [
  {
    "id": "incident-handling-q1",
    "question": "What is the purpose of incident triage?",
    "options": [
      "Determine initial severity, scope, and response priority",
      "Delete all evidence immediately",
      "Publish incident details publicly",
      "Disable every system in the organization"
    ],
    "correctAnswer": 0,
    "explanation": "Triage assesses urgency and helps determine the appropriate response."
  },
  {
    "id": "incident-handling-q2",
    "question": "Why is evidence handling important during an incident?",
    "options": [
      "It makes investigation unnecessary",
      "It guarantees attribution",
      "It allows logs to be edited freely",
      "It preserves integrity and supports reliable investigation"
    ],
    "correctAnswer": 3,
    "explanation": "Proper evidence handling helps maintain trust in collected information and investigative conclusions."
  },
  {
    "id": "incident-handling-q3",
    "question": "What is containment intended to achieve?",
    "options": [
      "Restore every system before investigation",
      "Limit the spread or impact of an incident",
      "Erase all backups",
      "Remove all security monitoring"
    ],
    "correctAnswer": 1,
    "explanation": "Containment aims to prevent further harm while preserving the ability to investigate and recover."
  },
  {
    "id": "incident-handling-q4",
    "question": "Why should incident response actions be documented?",
    "options": [
      "To make the incident appear less serious",
      "To avoid communicating with stakeholders",
      "To preserve decisions, timelines, evidence, and accountability",
      "To replace technical investigation"
    ],
    "correctAnswer": 2,
    "explanation": "Documentation supports coordination, auditability, and post-incident learning."
  },
  {
    "id": "incident-handling-q5",
    "question": "What is the purpose of a post-incident review?",
    "options": [
      "Assign blame without analysis",
      "Delete the incident record",
      "Guarantee that similar events are impossible",
      "Identify lessons and improvements to reduce future risk"
    ],
    "correctAnswer": 3,
    "explanation": "Reviews help improve controls, procedures, training, and detection based on observed weaknesses."
  }
]
  }
];
