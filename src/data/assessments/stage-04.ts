import type { TopicAssessment } from "@/types/assessment";

export const stage04Assessments: TopicAssessment[] = [
  {
  "topicId": "cia-triad",
  "passingScore": 80,
  "questions": [
    {
      "id": "cia-triad-q1",
      "question": "A company encrypts customer records but has no tested backups. Which CIA property is most directly at risk if its storage system fails?",
      "options": [
        "Confidentiality",
        "Availability",
        "Integrity",
        "Authentication"
      ],
      "correctAnswer": 1,
      "explanation": "Availability concerns whether authorized users can access information and services when needed. Encryption alone does not provide recovery."
    },
    {
      "id": "cia-triad-q2",
      "question": "An employee changes a financial record without authorization. Which CIA property has been violated?",
      "options": [
        "Integrity",
        "Availability",
        "Confidentiality",
        "Non-repudiation"
      ],
      "correctAnswer": 0,
      "explanation": "Integrity protects information from unauthorized or improper modification."
    },
    {
      "id": "cia-triad-q3",
      "question": "A database is exposed publicly, allowing unauthorized people to read private records. Which property failed?",
      "options": [
        "Availability",
        "Integrity",
        "Confidentiality",
        "Redundancy"
      ],
      "correctAnswer": 2,
      "explanation": "Confidentiality prevents information from being disclosed to unauthorized parties."
    },
    {
      "id": "cia-triad-q4",
      "question": "A service uses backups, redundant servers, and tested recovery procedures. Which CIA goal is this primarily supporting?",
      "options": [
        "Confidentiality",
        "Integrity",
        "Availability",
        "Authentication"
      ],
      "correctAnswer": 2,
      "explanation": "Redundancy and recovery planning help maintain or restore access to services."
    },
    {
      "id": "cia-triad-q5",
      "question": "Which design best addresses all three CIA properties in a medical records system?",
      "options": [
        "Encrypt records, restrict and audit changes, and maintain tested backups",
        "Allow all staff to edit records",
        "Store records on one unencrypted server",
        "Disable logging and backups"
      ],
      "correctAnswer": 0,
      "explanation": "Encryption and access restrictions support confidentiality, controlled changes support integrity, and tested backups support availability."
    }
  ]
},
  {
  "topicId": "threats-vulnerabilities",
  "passingScore": 80,
  "questions": [
    {
      "id": "threats-vulnerabilities-q1",
      "question": "A web application uses an outdated library with a publicly documented security flaw. What is the outdated library in this situation?",
      "options": [
        "A threat actor",
        "A vulnerability",
        "A security control",
        "A risk treatment"
      ],
      "correctAnswer": 1,
      "explanation": "A vulnerability is a weakness that could be exploited. The outdated library contains the weakness."
    },
    {
      "id": "threats-vulnerabilities-q2",
      "question": "Which statement best distinguishes a threat from a vulnerability?",
      "options": [
        "A threat is a potential cause of harm; a vulnerability is a weakness that may be exploited",
        "A threat is always software; a vulnerability is always hardware",
        "They are identical terms",
        "A vulnerability is an incident that has already happened"
      ],
      "correctAnswer": 0,
      "explanation": "Threats describe potential sources of harm, while vulnerabilities are weaknesses that threats may exploit."
    },
    {
      "id": "threats-vulnerabilities-q3",
      "question": "A company has a public-facing server with an unnecessary service enabled. Why does this matter?",
      "options": [
        "It increases the attack surface",
        "It guarantees a breach",
        "It eliminates the need for patching",
        "It automatically improves confidentiality"
      ],
      "correctAnswer": 0,
      "explanation": "Unnecessary exposed services increase the attack surface and may introduce additional weaknesses."
    },
    {
      "id": "threats-vulnerabilities-q4",
      "question": "A deceptive email attempts to trick an employee into revealing credentials. What type of technique is being used?",
      "options": [
        "A backup method",
        "Social engineering",
        "A cryptographic hash",
        "A software patch"
      ],
      "correctAnswer": 1,
      "explanation": "Phishing is a form of social engineering that manipulates people into revealing information or taking unsafe actions."
    },
    {
      "id": "threats-vulnerabilities-q5",
      "question": "A vulnerability is confirmed on a critical internet-facing system. What should the security team consider when prioritizing it?",
      "options": [
        "Only the number of lines of code",
        "Exploitability, exposure, business impact, and existing controls",
        "The age of the system's monitor",
        "Whether the vulnerability name is familiar"
      ],
      "correctAnswer": 1,
      "explanation": "Prioritization should consider the likelihood of exploitation and potential impact in the system's actual context."
    }
  ]
},
  {
  "topicId": "risk-management",
  "passingScore": 80,
  "questions": [
    {
      "id": "risk-management-q1",
      "question": "A risk assessment estimates how likely an event is and how much damage it could cause. Which two factors are being considered?",
      "options": [
        "Likelihood and impact",
        "Encryption and compression",
        "Authentication and authorization",
        "CPU and memory"
      ],
      "correctAnswer": 0,
      "explanation": "Risk analysis commonly evaluates likelihood and impact to help prioritize decisions."
    },
    {
      "id": "risk-management-q2",
      "question": "A company discontinues a vulnerable service because it is no longer needed. Which risk treatment is this?",
      "options": [
        "Risk acceptance",
        "Risk avoidance",
        "Risk transfer",
        "Risk sharing"
      ],
      "correctAnswer": 1,
      "explanation": "Avoidance removes the activity or exposure that creates the risk."
    },
    {
      "id": "risk-management-q3",
      "question": "An organization purchases insurance to reduce the financial consequences of a potential incident. Which treatment is this?",
      "options": [
        "Risk transfer",
        "Risk avoidance",
        "Risk elimination",
        "Risk discovery"
      ],
      "correctAnswer": 0,
      "explanation": "Risk transfer shifts some financial consequences to another party, although it does not eliminate the underlying risk."
    },
    {
      "id": "risk-management-q4",
      "question": "After safeguards are implemented, some risk remains. What is this remaining risk called?",
      "options": [
        "Inherent risk",
        "Residual risk",
        "Transferred vulnerability",
        "Zero-day risk"
      ],
      "correctAnswer": 1,
      "explanation": "Residual risk is the risk remaining after controls and treatments have been applied."
    },
    {
      "id": "risk-management-q5",
      "question": "A team identifies a medium-level risk but cannot fix it immediately. What is the most responsible next step?",
      "options": [
        "Ignore it until an incident occurs",
        "Document it, evaluate its impact, assign ownership, and decide on treatment",
        "Delete the assessment record",
        "Assume the risk has disappeared"
      ],
      "correctAnswer": 1,
      "explanation": "Risk management requires documented decisions, accountable ownership, and an explicit treatment or acceptance decision."
    }
  ]
},
  {
  "topicId": "authentication-fundamentals",
  "passingScore": 80,
  "questions": [
    {
      "id": "authentication-fundamentals-q1",
      "question": "A user signs in with a password and then approves a prompt on a registered phone. What security property does this combination provide?",
      "options": [
        "Multi-factor authentication",
        "Single sign-on",
        "Role-based authorization",
        "Data encryption"
      ],
      "correctAnswer": 0,
      "explanation": "It combines knowledge (the password) with possession (the registered device), which are different authentication factors."
    },
    {
      "id": "authentication-fundamentals-q2",
      "question": "Which is an example of a knowledge-based authentication factor?",
      "options": [
        "A fingerprint",
        "A hardware security key",
        "A password",
        "A face scan"
      ],
      "correctAnswer": 2,
      "explanation": "A password is something the user knows. Biometrics are something the user is, while a security key is something the user has."
    },
    {
      "id": "authentication-fundamentals-q3",
      "question": "Why should systems store password verifiers using a unique salt and a password-hashing function?",
      "options": [
        "To make passwords recoverable by administrators",
        "To reduce the usefulness of precomputed attacks and make identical passwords produce different stored hashes",
        "To allow passwords to be sent in plain text",
        "To replace the need for access controls"
      ],
      "correctAnswer": 1,
      "explanation": "A unique salt prevents identical passwords from having identical stored hashes and makes precomputed hash tables less useful. Password-specific hashing functions slow guessing attempts."
    },
    {
      "id": "authentication-fundamentals-q4",
      "question": "A login system allows unlimited password attempts. Which control would most directly reduce automated password guessing?",
      "options": [
        "Account lockout or rate limiting with appropriate safeguards",
        "Making usernames public",
        "Disabling login monitoring",
        "Increasing the screen resolution"
      ],
      "correctAnswer": 0,
      "explanation": "Rate limiting and carefully designed lockout controls reduce repeated guessing attempts. Monitoring can help detect suspicious activity."
    },
    {
      "id": "authentication-fundamentals-q5",
      "question": "An employee receives an unexpected MFA approval request despite not attempting to sign in. What is the safest response?",
      "options": [
        "Approve it to clear the notification",
        "Ignore it and share the password with a colleague",
        "Deny the request and report it through the organization's security process",
        "Disable MFA permanently"
      ],
      "correctAnswer": 2,
      "explanation": "Unexpected authentication prompts may indicate attempted account access. The user should deny the request and report it."
    }
  ]
},
  {
  "topicId": "authorization-access-control",
  "passingScore": 80,
  "questions": [
    {
      "id": "authorization-access-control-q1",
      "question": "A company assigns permissions according to job functions such as analyst, manager, and administrator. Which access-control model is being used?",
      "options": [
        "Discretionary access control",
        "Role-based access control",
        "Mandatory access control",
        "Anonymous access"
      ],
      "correctAnswer": 1,
      "explanation": "Role-based access control (RBAC) assigns permissions to roles and users receive permissions through their assigned roles."
    },
    {
      "id": "authorization-access-control-q2",
      "question": "An employee needs read access to a report but does not need to modify or delete it. Which principle should guide the permission assignment?",
      "options": [
        "Least privilege",
        "Open access",
        "Privilege escalation",
        "Shared ownership"
      ],
      "correctAnswer": 0,
      "explanation": "Least privilege grants only the permissions required to perform an assigned task."
    },
    {
      "id": "authorization-access-control-q3",
      "question": "A user can open a confidential file but cannot change its contents. Which distinction does this illustrate?",
      "options": [
        "Authentication versus encryption",
        "Read permission versus write permission",
        "Availability versus redundancy",
        "Hashing versus signing"
      ],
      "correctAnswer": 1,
      "explanation": "Read and write are distinct permissions. Access may allow viewing while preventing modification."
    },
    {
      "id": "authorization-access-control-q4",
      "question": "Why should an organization separate ordinary user accounts from privileged administrator accounts?",
      "options": [
        "To make all users administrators",
        "To reduce the exposure of powerful permissions during routine work",
        "To eliminate the need for authentication",
        "To make audit logs unnecessary"
      ],
      "correctAnswer": 1,
      "explanation": "Separate accounts limit the use of elevated privileges to tasks that actually require them, reducing potential impact if an ordinary account is compromised."
    },
    {
      "id": "authorization-access-control-q5",
      "question": "A user changes departments but retains permissions from the previous role. What is the main security concern?",
      "options": [
        "Excessive permissions caused by an incomplete access review",
        "Improved password entropy",
        "Reduced network latency",
        "Stronger encryption"
      ],
      "correctAnswer": 0,
      "explanation": "Permissions should be updated when responsibilities change so users do not retain unnecessary access."
    }
  ]
},
  {
  "topicId": "identity-management",
  "passingScore": 80,
  "questions": [
    {
      "id": "identity-management-q1",
      "question": "A new employee joins an organization and needs access to approved systems. What is this identity lifecycle activity called?",
      "options": [
        "Deprovisioning",
        "Provisioning",
        "Credential revocation",
        "Incident containment"
      ],
      "correctAnswer": 1,
      "explanation": "Provisioning creates or enables an identity and assigns appropriate access based on the employee's role."
    },
    {
      "id": "identity-management-q2",
      "question": "An employee leaves an organization. Which action is most important during account deprovisioning?",
      "options": [
        "Keep all accounts active indefinitely",
        "Remove or disable access promptly and review associated credentials",
        "Transfer the employee's password to a replacement",
        "Delete audit records"
      ],
      "correctAnswer": 1,
      "explanation": "Timely deprovisioning prevents former employees from retaining access. Related credentials, tokens, and sessions may also need to be revoked."
    },
    {
      "id": "identity-management-q3",
      "question": "Why should organizations periodically review user access rights?",
      "options": [
        "To ensure permissions still match current job responsibilities",
        "To make every account identical",
        "To eliminate the need for identity records",
        "To increase the number of administrator accounts"
      ],
      "correctAnswer": 0,
      "explanation": "Access reviews identify stale, excessive, or inappropriate permissions and help maintain least privilege."
    },
    {
      "id": "identity-management-q4",
      "question": "An employee moves from the finance team to the IT team. What should happen to their access?",
      "options": [
        "Keep all finance permissions and add every IT permission",
        "Review the new role, remove unneeded old permissions, and grant only required new access",
        "Disable audit logging during the transition",
        "Share another employee's account"
      ],
      "correctAnswer": 1,
      "explanation": "Role changes require access adjustment. Removing obsolete permissions prevents privilege accumulation."
    },
    {
      "id": "identity-management-q5",
      "question": "A service account is no longer used by any application. What is the best identity-management action?",
      "options": [
        "Leave it enabled without an owner",
        "Share its credentials with the team",
        "Disable or retire it through an approved process and verify dependencies first",
        "Grant it domain-wide administrator privileges"
      ],
      "correctAnswer": 2,
      "explanation": "Unused accounts create unnecessary exposure. They should be retired through a controlled process after checking for legitimate dependencies."
    }
  ]
},
  {
  "topicId": "cryptographic-hashing",
  "passingScore": 80,
  "questions": [
    {
      "id": "cryptographic-hashing-q1",
      "question": "What property makes a cryptographic hash function useful for checking file integrity?",
      "options": [
        "It produces a fixed-length digest that changes when the input changes",
        "It allows the original file to be recovered from the digest",
        "It encrypts the file with a shared secret",
        "It guarantees that two different files always have different hashes"
      ],
      "correctAnswer": 0,
      "explanation": "A hash produces a fixed-length digest. A changed input will normally produce a different digest, allowing integrity checks."
    },
    {
      "id": "cryptographic-hashing-q2",
      "question": "A developer hashes a password using SHA-256 without a salt. What is the main weakness of this approach for password storage?",
      "options": [
        "SHA-256 cannot produce fixed-length outputs",
        "Fast hashing makes large-scale password guessing easier, and identical passwords have identical hashes",
        "SHA-256 automatically reveals the original password",
        "The hash can only be checked once"
      ],
      "correctAnswer": 1,
      "explanation": "General-purpose hashes such as SHA-256 are fast. Password storage should use a dedicated password-hashing scheme with unique salts and a deliberately expensive configuration."
    },
    {
      "id": "cryptographic-hashing-q3",
      "question": "Which statement best describes a collision in a hash function?",
      "options": [
        "Two different inputs produce the same digest",
        "An input produces no output",
        "A digest is converted back into its input",
        "A message is encrypted with a public key"
      ],
      "correctAnswer": 0,
      "explanation": "A collision occurs when distinct inputs produce the same hash output."
    },
    {
      "id": "cryptographic-hashing-q4",
      "question": "Why is a modern cryptographic hash expected to be preimage resistant?",
      "options": [
        "It should be easy to find an input for every digest",
        "Given a digest, finding an input that produces it should be computationally infeasible",
        "It must encrypt all network traffic",
        "It must produce a different output length for each file"
      ],
      "correctAnswer": 1,
      "explanation": "Preimage resistance means it should be computationally infeasible to recover an input matching a given hash."
    },
    {
      "id": "cryptographic-hashing-q5",
      "question": "A downloaded software file has a published SHA-256 checksum. What should a user do to check integrity?",
      "options": [
        "Compare the locally calculated SHA-256 digest with the checksum obtained from a trusted source",
        "Decrypt the checksum using the file name",
        "Compare the file size only",
        "Replace the checksum with a password"
      ],
      "correctAnswer": 0,
      "explanation": "Matching digests provide evidence that the downloaded file matches the file represented by the trusted checksum. The checksum source itself must also be trusted."
    }
  ]
},
  {
  "topicId": "symmetric-asymmetric-encryption",
  "passingScore": 80,
  "questions": [
    {
      "id": "symmetric-asymmetric-encryption-q1",
      "question": "A system encrypts a large backup using AES with a secret key. Which type of cryptography is AES?",
      "options": [
        "Asymmetric encryption",
        "Symmetric encryption",
        "Hashing",
        "Digital signing"
      ],
      "correctAnswer": 1,
      "explanation": "AES is a symmetric cipher: the same secret key is used for encryption and decryption."
    },
    {
      "id": "symmetric-asymmetric-encryption-q2",
      "question": "What is a major key-management challenge in symmetric encryption?",
      "options": [
        "The algorithm cannot process large files",
        "The communicating parties must securely obtain and protect the shared secret key",
        "It does not use keys",
        "Every encrypted message must have a public certificate"
      ],
      "correctAnswer": 1,
      "explanation": "Both parties need access to the same secret key, so securely distributing and protecting that key is essential."
    },
    {
      "id": "symmetric-asymmetric-encryption-q3",
      "question": "In public-key cryptography, which key should a sender use to encrypt data intended only for a recipient?",
      "options": [
        "The recipient's public key",
        "The sender's private key",
        "The recipient's private key",
        "A public hash digest"
      ],
      "correctAnswer": 0,
      "explanation": "For public-key encryption, the sender encrypts using the recipient's public key; the corresponding private key is used for decryption."
    },
    {
      "id": "symmetric-asymmetric-encryption-q4",
      "question": "Why do many secure communication protocols combine symmetric and asymmetric cryptography?",
      "options": [
        "Asymmetric cryptography is always faster for bulk data",
        "Symmetric encryption handles bulk data efficiently while asymmetric methods can help establish or protect session keys",
        "Symmetric encryption removes the need for authentication",
        "The combination makes key management unnecessary"
      ],
      "correctAnswer": 1,
      "explanation": "Symmetric ciphers are efficient for large data transfers. Asymmetric cryptography can support authentication and secure session-key establishment."
    },
    {
      "id": "symmetric-asymmetric-encryption-q5",
      "question": "A team wants to protect stored data while also detecting unauthorized changes. Which design is most appropriate?",
      "options": [
        "Use encryption alone and assume it always detects modification",
        "Use an authenticated encryption mode, with sound key and nonce management",
        "Store the encryption key beside the ciphertext in plain text",
        "Use a checksum as a replacement for encryption"
      ],
      "correctAnswer": 1,
      "explanation": "Authenticated encryption provides confidentiality and an integrity/authenticity check. Correct nonce and key management remain essential."
    }
  ]
},
  {
  "topicId": "digital-signatures-pki",
  "passingScore": 80,
  "questions": [
    {
      "id": "digital-signatures-pki-q1",
      "question": "What does a digital signature primarily provide?",
      "options": [
        "Confidentiality by hiding the message",
        "Evidence of message integrity and origin, assuming the signing key is trustworthy",
        "Guaranteed delivery of a message",
        "Automatic deletion of the original message"
      ],
      "correctAnswer": 1,
      "explanation": "A valid digital signature supports integrity and authentication of the signer under the relevant trust assumptions. It does not itself encrypt the message."
    },
    {
      "id": "digital-signatures-pki-q2",
      "question": "Which key is used to create a digital signature?",
      "options": [
        "The signer's private key",
        "The recipient's private key",
        "A certificate authority's public key",
        "A shared password"
      ],
      "correctAnswer": 0,
      "explanation": "The signer uses their private key to create the signature. Others can verify it using the corresponding public key."
    },
    {
      "id": "digital-signatures-pki-q3",
      "question": "What is the role of a certificate authority (CA) in a public key infrastructure?",
      "options": [
        "To generate every user's password",
        "To issue and sign digital certificates that bind identities to public keys",
        "To decrypt all users' private messages",
        "To replace public and private key pairs"
      ],
      "correctAnswer": 1,
      "explanation": "A CA validates certificate requests according to its policies and signs certificates that associate an identity with a public key."
    },
    {
      "id": "digital-signatures-pki-q4",
      "question": "A browser warns that a website's certificate is expired. What is the most accurate interpretation?",
      "options": [
        "The website is definitely malicious",
        "The certificate is outside its validity period and its trust should not be assumed without further checks",
        "The website's private key has been published",
        "The website has no encryption algorithm"
      ],
      "correctAnswer": 1,
      "explanation": "An expired certificate is no longer valid under its stated validity period. The warning does not by itself prove malicious intent, but the connection's identity assurance is affected."
    },
    {
      "id": "digital-signatures-pki-q5",
      "question": "Why might a certificate be revoked before its expiration date?",
      "options": [
        "The certificate's private key may have been compromised or its information may no longer be trustworthy",
        "The website received too many visitors",
        "The public key became longer",
        "The certificate authority wants to increase network speed"
      ],
      "correctAnswer": 0,
      "explanation": "Revocation allows a CA or relevant authority to indicate that a certificate should no longer be trusted before its normal expiration."
    }
  ]
},
  {
  "topicId": "security-logging-monitoring",
  "passingScore": 80,
  "questions": [
    {
      "id": "security-logging-monitoring-q1",
      "question": "Which log source is most useful for investigating repeated failed sign-in attempts?",
      "options": [
        "Authentication logs",
        "Printer toner reports",
        "Display brightness settings",
        "Keyboard layout history"
      ],
      "correctAnswer": 0,
      "explanation": "Authentication logs record sign-in events and can help identify repeated failures, suspicious patterns, and account activity."
    },
    {
      "id": "security-logging-monitoring-q2",
      "question": "Why should security logs be centralized?",
      "options": [
        "To make every employee an administrator",
        "To correlate events across systems and reduce the risk of losing logs from an individual device",
        "To remove timestamps",
        "To prevent systems from recording events"
      ],
      "correctAnswer": 1,
      "explanation": "Centralized logging supports correlation and investigation across multiple systems. It can also protect records if an individual endpoint is compromised."
    },
    {
      "id": "security-logging-monitoring-q3",
      "question": "A monitoring system reports hundreds of failed logins followed by a successful login to an unusual account. What should an analyst do first?",
      "options": [
        "Ignore the alert because one login succeeded",
        "Review the relevant authentication events and investigate whether the successful login is legitimate",
        "Delete the logs to reduce storage",
        "Disable all accounts without investigation"
      ],
      "correctAnswer": 1,
      "explanation": "The sequence may indicate suspicious account activity. Analysts should examine the surrounding events, account context, and approved response procedures."
    },
    {
      "id": "security-logging-monitoring-q4",
      "question": "Why are accurate system clocks important for security monitoring?",
      "options": [
        "They make passwords stronger",
        "They allow events from different systems to be placed in the correct chronological order",
        "They encrypt log files automatically",
        "They prevent all unauthorized access"
      ],
      "correctAnswer": 1,
      "explanation": "Consistent time synchronization helps investigators reconstruct event timelines and correlate activity across systems."
    },
    {
      "id": "security-logging-monitoring-q5",
      "question": "Which practice best protects the integrity of security logs?",
      "options": [
        "Allow all users to edit logs",
        "Restrict access and use protected, centralized or tamper-evident log storage",
        "Store logs only in temporary memory",
        "Disable logging after an alert"
      ],
      "correctAnswer": 1,
      "explanation": "Access restrictions and protected storage reduce the risk of unauthorized modification or deletion of audit records."
    }
  ]
},
  {
  "topicId": "incident-response",
  "passingScore": 80,
  "questions": [
    {
      "id": "incident-response-q1",
      "question": "What is the primary purpose of an incident response plan?",
      "options": [
        "To guarantee that security incidents never happen",
        "To define coordinated actions for detecting, managing, and recovering from security incidents",
        "To replace all security controls",
        "To remove the need for system backups"
      ],
      "correctAnswer": 1,
      "explanation": "An incident response plan establishes responsibilities and procedures for handling incidents in a coordinated and repeatable way."
    },
    {
      "id": "incident-response-q2",
      "question": "A security team confirms that a workstation is compromised. Which response activity focuses on limiting further spread?",
      "options": [
        "Containment",
        "Public relations",
        "Routine procurement",
        "Software licensing"
      ],
      "correctAnswer": 0,
      "explanation": "Containment aims to limit an incident's scope and prevent further impact while preserving the ability to investigate."
    },
    {
      "id": "incident-response-q3",
      "question": "After removing malicious software and addressing the cause of an incident, what should the team do before returning a system to normal operation?",
      "options": [
        "Restore it without testing",
        "Verify remediation, restore from trusted sources where appropriate, and monitor the system",
        "Delete all incident records",
        "Give every user administrative access"
      ],
      "correctAnswer": 1,
      "explanation": "Systems should be checked and safely restored, then monitored to confirm that the incident has been addressed."
    },
    {
      "id": "incident-response-q4",
      "question": "Why should an incident response team preserve relevant evidence?",
      "options": [
        "To make investigations and later review possible",
        "To guarantee that no future incident occurs",
        "To avoid notifying responsible stakeholders",
        "To make the compromised system faster"
      ],
      "correctAnswer": 0,
      "explanation": "Preserved evidence supports investigation, root-cause analysis, and any required legal or compliance review. Evidence handling should maintain integrity and documentation."
    },
    {
      "id": "incident-response-q5",
      "question": "What is the purpose of a post-incident review?",
      "options": [
        "To assign blame without examining causes",
        "To identify lessons, improve controls, and update response procedures",
        "To erase the incident from organizational records",
        "To stop monitoring after recovery"
      ],
      "correctAnswer": 1,
      "explanation": "A post-incident review helps an organization learn from the event and improve prevention, detection, and response."
    }
  ]
},
  {
  "topicId": "security-policies-governance",
  "passingScore": 80,
  "questions": [
    {
      "id": "security-policies-governance-q1",
      "question": "What is the main purpose of an organizational information security policy?",
      "options": [
        "To describe the organization's security expectations, responsibilities, and rules",
        "To list every employee's personal passwords",
        "To guarantee that software has no vulnerabilities",
        "To replace all technical safeguards"
      ],
      "correctAnswer": 0,
      "explanation": "A security policy establishes management-approved expectations and responsibilities for protecting organizational information and systems."
    },
    {
      "id": "security-policies-governance-q2",
      "question": "Which statement best distinguishes a policy from a procedure?",
      "options": [
        "A policy states what is required; a procedure describes how to carry out a task",
        "A policy is always technical code; a procedure is always a law",
        "They mean exactly the same thing",
        "A procedure sets organizational goals while a policy lists individual commands"
      ],
      "correctAnswer": 0,
      "explanation": "Policies establish requirements and direction. Procedures provide the practical steps used to implement them."
    },
    {
      "id": "security-policies-governance-q3",
      "question": "Why should security policies be reviewed periodically?",
      "options": [
        "Technology, threats, business processes, and legal requirements can change",
        "Policies become stronger when never reviewed",
        "Reviews remove the need for employee training",
        "Every review must weaken access controls"
      ],
      "correctAnswer": 0,
      "explanation": "Regular review helps ensure that policies remain relevant, practical, and aligned with current risks and obligations."
    },
    {
      "id": "security-policies-governance-q4",
      "question": "An organization requires employees to complete annual security awareness training. What is the main objective?",
      "options": [
        "To ensure employees can write operating systems",
        "To help employees recognize common risks and understand their security responsibilities",
        "To eliminate the need for technical monitoring",
        "To give every employee unrestricted system access"
      ],
      "correctAnswer": 1,
      "explanation": "Awareness training helps employees understand security expectations and recognize risks such as suspicious messages and unsafe data handling."
    },
    {
      "id": "security-policies-governance-q5",
      "question": "A company cannot immediately eliminate a documented security risk. Which governance practice is most appropriate?",
      "options": [
        "Leave the risk undocumented",
        "Record the risk, assign an accountable owner, decide on treatment, and review it regularly",
        "Assume the risk has disappeared",
        "Allow unrelated employees to make undocumented changes"
      ],
      "correctAnswer": 1,
      "explanation": "Risk governance requires documented decisions, clear accountability, appropriate treatment, and ongoing review."
    }
  ]
}
];
