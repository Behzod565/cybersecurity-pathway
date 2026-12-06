import type { TopicAssessment } from "@/types/assessment";

export const stage09Assessments: TopicAssessment[] = [
  {
    "topicId": "security-assessment-planning",
    "passingScore": 80,
    "questions": [
  {
    "id": "security-assessment-planning-q1",
    "question": "What should be defined before a security assessment begins?",
    "options": [
      "Scope, objectives, authorization, and constraints",
      "Only the final report format",
      "A list of unrelated public targets",
      "The assumption that every system is vulnerable"
    ],
    "correctAnswer": 0,
    "explanation": "Clear scope and authorization establish what may be assessed and under which conditions."
  },
  {
    "id": "security-assessment-planning-q2",
    "question": "Why is stakeholder coordination important before an assessment?",
    "options": [
      "It guarantees that no findings will occur",
      "It helps avoid unexpected disruption and clarifies responsibilities",
      "It removes the need for approval",
      "It makes evidence collection unnecessary"
    ],
    "correctAnswer": 1,
    "explanation": "Coordination ensures owners understand the assessment and can manage operational risks."
  },
  {
    "id": "security-assessment-planning-q3",
    "question": "What is an assessment success criterion?",
    "options": [
      "A list of passwords",
      "A guarantee of zero vulnerabilities",
      "A measurable condition used to determine whether assessment objectives were met",
      "A replacement for scope"
    ],
    "correctAnswer": 2,
    "explanation": "Success criteria make assessment outcomes measurable and aligned with objectives."
  },
  {
    "id": "security-assessment-planning-q4",
    "question": "Why should assessment methods be selected according to risk and scope?",
    "options": [
      "To maximize disruption",
      "To avoid documenting limitations",
      "To test unrelated systems",
      "To ensure methods are appropriate, authorized, and proportionate"
    ],
    "correctAnswer": 3,
    "explanation": "Methods should fit the objectives and avoid unnecessary operational or legal risk."
  },
  {
    "id": "security-assessment-planning-q5",
    "question": "What should an assessment plan say about sensitive data encountered during testing?",
    "options": [
      "How it will be minimized, protected, and handled appropriately",
      "How it will be copied for personal use",
      "How it will be published publicly",
      "That it can be ignored"
    ],
    "correctAnswer": 0,
    "explanation": "Data-handling rules reduce privacy and confidentiality risks during assessment."
  }
]
  },
  {
    "topicId": "asset-threat-modeling",
    "passingScore": 80,
    "questions": [
  {
    "id": "asset-threat-modeling-q1",
    "question": "What is the first useful step in threat modeling a system?",
    "options": [
      "Choose a random vulnerability scanner",
      "Understand the system, its assets, and trust boundaries",
      "Assume every component is equally important",
      "Disable system documentation"
    ],
    "correctAnswer": 1,
    "explanation": "A clear system model identifies what needs protection and how components interact."
  },
  {
    "id": "asset-threat-modeling-q2",
    "question": "What is an attack surface?",
    "options": [
      "The physical size of a server",
      "The number of employees in a company",
      "The set of points where a system can be interacted with or potentially exposed",
      "The list of software licenses"
    ],
    "correctAnswer": 2,
    "explanation": "Attack surface includes interfaces, services, accounts, and other exposed entry points."
  },
  {
    "id": "asset-threat-modeling-q3",
    "question": "Why are trust boundaries important in a threat model?",
    "options": [
      "They show where data or control crosses between different trust levels",
      "They guarantee that all users are trusted",
      "They replace access control",
      "They identify only physical network cables"
    ],
    "correctAnswer": 0,
    "explanation": "Trust boundaries help identify where validation, authentication, and authorization are especially important."
  },
  {
    "id": "asset-threat-modeling-q4",
    "question": "What does STRIDE help a team do?",
    "options": [
      "Measure server temperature",
      "Assign software licenses",
      "Calculate internet bandwidth",
      "Systematically consider categories of security threats"
    ],
    "correctAnswer": 3,
    "explanation": "STRIDE organizes threat analysis around spoofing, tampering, repudiation, information disclosure, denial of service, and elevation of privilege."
  },
  {
    "id": "asset-threat-modeling-q5",
    "question": "Why should threat models be updated when architecture changes?",
    "options": [
      "Threats disappear after every release",
      "New components and data flows can introduce new risks",
      "Updates make security reviews unnecessary",
      "Architecture changes never affect trust boundaries"
    ],
    "correctAnswer": 1,
    "explanation": "Threat models should reflect the current design and its actual exposure."
  }
]
  },
  {
    "topicId": "vulnerability-management",
    "passingScore": 80,
    "questions": [
  {
    "id": "vulnerability-management-q1",
    "question": "What is the purpose of a vulnerability management program?",
    "options": [
      "Find, prioritize, remediate, and track security weaknesses",
      "Guarantee that no software defects exist",
      "Replace asset management",
      "Publish all internal system details"
    ],
    "correctAnswer": 0,
    "explanation": "Vulnerability management is a continuous process for reducing exposure to known weaknesses."
  },
  {
    "id": "vulnerability-management-q2",
    "question": "Why should vulnerability severity not be the only factor in prioritization?",
    "options": [
      "Severity scores are always incorrect",
      "Every vulnerability has identical impact",
      "Asset importance, exposure, exploitability, and business context also matter",
      "Prioritization is unnecessary"
    ],
    "correctAnswer": 2,
    "explanation": "Risk-based prioritization considers technical severity alongside the organization's actual context."
  },
  {
    "id": "vulnerability-management-q3",
    "question": "What does a vulnerability scan usually identify?",
    "options": [
      "Only confirmed successful breaches",
      "Potentially vulnerable software or configurations",
      "The exact identity of an attacker",
      "Every possible zero-day vulnerability"
    ],
    "correctAnswer": 1,
    "explanation": "Scanners detect known patterns and weaknesses, but findings may need validation."
  },
  {
    "id": "vulnerability-management-q4",
    "question": "What should happen after a vulnerability is remediated?",
    "options": [
      "Assume the fix worked without checking",
      "Delete the asset inventory",
      "Stop all security monitoring",
      "Verify the fix and update the vulnerability record"
    ],
    "correctAnswer": 3,
    "explanation": "Verification confirms remediation and ensures tracking information remains accurate."
  },
  {
    "id": "vulnerability-management-q5",
    "question": "Why is asset inventory essential to vulnerability management?",
    "options": [
      "It helps identify which systems need assessment and remediation",
      "It removes the need for patching",
      "It guarantees all assets are online",
      "It automatically fixes vulnerable software"
    ],
    "correctAnswer": 0,
    "explanation": "An accurate inventory helps prevent systems from being overlooked."
  }
]
  },
  {
    "topicId": "security-control-validation",
    "passingScore": 80,
    "questions": [
  {
    "id": "security-control-validation-q1",
    "question": "What is the purpose of security control validation?",
    "options": [
      "To assume controls work because they were purchased",
      "To confirm that implemented controls operate as intended",
      "To remove all security documentation",
      "To avoid monitoring"
    ],
    "correctAnswer": 1,
    "explanation": "Validation checks whether controls are effective in the actual environment."
  },
  {
    "id": "security-control-validation-q2",
    "question": "What is the difference between a control design review and an operating effectiveness test?",
    "options": [
      "They are always identical",
      "Design reviews only examine employee attendance",
      "A design review assesses whether a control is suitably designed; an operating test checks whether it works in practice",
      "Operating tests never use evidence"
    ],
    "correctAnswer": 2,
    "explanation": "Both design and operation matter: a well-designed control can still fail in practice."
  },
  {
    "id": "security-control-validation-q3",
    "question": "Why should control tests have defined evidence requirements?",
    "options": [
      "To ensure conclusions are based on observable and repeatable information",
      "To avoid recording results",
      "To make every control pass",
      "To replace the assessment scope"
    ],
    "correctAnswer": 0,
    "explanation": "Defined evidence supports consistent testing and defensible conclusions."
  },
  {
    "id": "security-control-validation-q4",
    "question": "What is a compensating control?",
    "options": [
      "A control that removes all risk",
      "An outdated control that is never reviewed",
      "A control that is only theoretical",
      "An alternative measure used when the preferred control cannot be implemented"
    ],
    "correctAnswer": 3,
    "explanation": "A compensating control provides an alternative way to reduce risk when the primary measure is impractical."
  },
  {
    "id": "security-control-validation-q5",
    "question": "Why should failed control tests be recorded accurately?",
    "options": [
      "To conceal control weaknesses",
      "To support remediation, accountability, and future retesting",
      "To make the system appear compliant",
      "To remove the need for risk acceptance"
    ],
    "correctAnswer": 1,
    "explanation": "Accurate records allow owners to address deficiencies and verify improvements."
  }
]
  },
  {
    "topicId": "remediation-reporting",
    "passingScore": 80,
    "questions": [
  {
    "id": "remediation-reporting-q1",
    "question": "What should a useful remediation recommendation include?",
    "options": [
      "A clear action linked to the identified risk",
      "Only a vulnerability name",
      "An unrelated software purchase",
      "A guarantee that risk will be zero"
    ],
    "correctAnswer": 0,
    "explanation": "Recommendations should be actionable and address the underlying cause or exposure."
  },
  {
    "id": "remediation-reporting-q2",
    "question": "Why should findings be prioritized in a security report?",
    "options": [
      "To make every issue appear equally urgent",
      "To hide low-severity findings",
      "To help stakeholders allocate resources according to risk",
      "To avoid communicating impact"
    ],
    "correctAnswer": 2,
    "explanation": "Prioritization helps decision-makers focus on the most important risks first."
  },
  {
    "id": "remediation-reporting-q3",
    "question": "What is residual risk?",
    "options": [
      "Risk that existed before any controls",
      "A risk that has been completely eliminated",
      "A software version number",
      "Risk that remains after controls or remediation are applied"
    ],
    "correctAnswer": 3,
    "explanation": "Controls reduce risk but often do not remove it entirely."
  },
  {
    "id": "remediation-reporting-q4",
    "question": "Why should remediation owners and due dates be assigned?",
    "options": [
      "To make findings harder to track",
      "To establish accountability and support progress monitoring",
      "To replace technical fixes",
      "To guarantee that no delays occur"
    ],
    "correctAnswer": 1,
    "explanation": "Ownership and timelines make remediation work measurable and accountable."
  },
  {
    "id": "remediation-reporting-q5",
    "question": "What is the purpose of a remediation retest?",
    "options": [
      "To confirm whether the reported weakness has been addressed",
      "To repeat the report without checking",
      "To discover unrelated employee information",
      "To remove the original finding"
    ],
    "correctAnswer": 0,
    "explanation": "Retesting provides evidence that a corrective action has resolved or reduced the issue."
  }
]
  },
  {
    "topicId": "security-capstone",
    "passingScore": 80,
    "questions": [
  {
    "id": "security-capstone-q1",
    "question": "What makes a cybersecurity capstone project technically credible?",
    "options": [
      "A large number of slides alone",
      "A clear problem, defensible methodology, working implementation, and evaluation",
      "A claim that the project has no limitations",
      "A collection of copied code without attribution"
    ],
    "correctAnswer": 1,
    "explanation": "A credible capstone demonstrates a defined problem, sound engineering, evidence, and honest evaluation."
  },
  {
    "id": "security-capstone-q2",
    "question": "Why should a capstone define measurable objectives?",
    "options": [
      "To avoid testing the result",
      "To guarantee a particular outcome",
      "To evaluate whether the project achieved its intended goals",
      "To make the project harder to reproduce"
    ],
    "correctAnswer": 2,
    "explanation": "Measurable objectives allow the project to be evaluated against its original purpose."
  },
  {
    "id": "security-capstone-q3",
    "question": "What should a project evaluation include?",
    "options": [
      "Only screenshots of the interface",
      "Only the developer's opinion",
      "A claim of perfect accuracy",
      "Test results, limitations, and evidence supporting conclusions"
    ],
    "correctAnswer": 3,
    "explanation": "Evaluation should be evidence-based and disclose weaknesses or constraints."
  },
  {
    "id": "security-capstone-q4",
    "question": "Why is reproducibility important in a technical project?",
    "options": [
      "It allows others to understand and repeat the evaluation under documented conditions",
      "It prevents independent review",
      "It requires publishing private credentials",
      "It removes the need for source control"
    ],
    "correctAnswer": 0,
    "explanation": "Reproducibility improves transparency and helps others verify the results."
  },
  {
    "id": "security-capstone-q5",
    "question": "How should a capstone describe a known limitation?",
    "options": [
      "Hide it from reviewers",
      "State it clearly and explain its effect on the conclusions",
      "Claim it has already been solved",
      "Remove all evaluation results"
    ],
    "correctAnswer": 1,
    "explanation": "Honest limitations make the project's claims more reliable and identify future work."
  }
]
  }
];
