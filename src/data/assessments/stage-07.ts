import type { TopicAssessment } from "@/types/assessment";

export const stage07Assessments: TopicAssessment[] = [
  {
    "topicId": "web-security-principles",
    "passingScore": 80,
    "questions": [
  {
    "id": "web-security-principles-q1",
    "question": "What is the purpose of the same-origin policy in browsers?",
    "options": [
      "Allow every website to read every other site's data",
      "Restrict how documents from different origins interact",
      "Encrypt all data stored on a server",
      "Replace server-side authorization"
    ],
    "correctAnswer": 1,
    "explanation": "The same-origin policy limits certain cross-origin interactions to protect browser data."
  },
  {
    "id": "web-security-principles-q2",
    "question": "What does HTTPS provide when correctly configured?",
    "options": [
      "Proof that a website's content is harmless",
      "Guaranteed protection against phishing",
      "Encrypted transport and server authentication",
      "Automatic removal of malicious scripts"
    ],
    "correctAnswer": 2,
    "explanation": "HTTPS uses TLS to protect data in transit and authenticate the server through certificates."
  },
  {
    "id": "web-security-principles-q3",
    "question": "What is a Cross-Site Scripting (XSS) vulnerability?",
    "options": [
      "A weakness that allows untrusted script content to execute in a user's browser",
      "A failure to update a database index",
      "A physical network cable defect",
      "A DNS record that expires"
    ],
    "correctAnswer": 0,
    "explanation": "XSS occurs when untrusted content is handled so that browser-executable script can run."
  },
  {
    "id": "web-security-principles-q4",
    "question": "What is the main security purpose of the Content Security Policy (CSP)?",
    "options": [
      "Store passwords securely",
      "Replace input validation",
      "Grant administrative permissions",
      "Restrict the sources and types of content a browser may load or execute"
    ],
    "correctAnswer": 3,
    "explanation": "CSP can reduce the impact of some injection attacks by restricting permitted content sources."
  },
  {
    "id": "web-security-principles-q5",
    "question": "Why should sensitive pages use appropriate cache controls?",
    "options": [
      "To make pages publicly searchable",
      "To reduce the risk of sensitive responses being stored in shared caches",
      "To disable TLS",
      "To expose session identifiers"
    ],
    "correctAnswer": 1,
    "explanation": "Appropriate cache directives help prevent sensitive information from being retained in unintended places."
  }
]
  },
  {
    "topicId": "secure-authentication-sessions",
    "passingScore": 80,
    "questions": [
  {
    "id": "secure-authentication-sessions-q1",
    "question": "What is the purpose of a session identifier?",
    "options": [
      "To store a user's password in plain text",
      "To identify a user's authenticated session",
      "To replace server-side access control",
      "To assign a network address"
    ],
    "correctAnswer": 1,
    "explanation": "A session identifier lets the application associate requests with an authenticated session."
  },
  {
    "id": "secure-authentication-sessions-q2",
    "question": "Why should session identifiers be regenerated after successful authentication?",
    "options": [
      "To increase the page loading time",
      "To make the identifier easier to guess",
      "To reduce session fixation risk",
      "To remove the need for logout"
    ],
    "correctAnswer": 2,
    "explanation": "Regenerating the identifier helps prevent an attacker from forcing a known session identifier onto a victim."
  },
  {
    "id": "secure-authentication-sessions-q3",
    "question": "Which cookie setting helps prevent JavaScript from reading a session cookie?",
    "options": [
      "HttpOnly",
      "Public",
      "Indexable",
      "PersistentOnly"
    ],
    "correctAnswer": 0,
    "explanation": "The HttpOnly attribute prevents ordinary client-side scripts from accessing the cookie."
  },
  {
    "id": "secure-authentication-sessions-q4",
    "question": "What does the Secure cookie attribute do?",
    "options": [
      "Allows transmission over any protocol",
      "Disables browser cookie storage",
      "Makes the cookie readable by all scripts",
      "Restricts cookie transmission to secure HTTPS connections"
    ],
    "correctAnswer": 3,
    "explanation": "Secure cookies are sent only over secure connections."
  },
  {
    "id": "secure-authentication-sessions-q5",
    "question": "What is a sound approach to session expiration?",
    "options": [
      "Keep every session valid forever",
      "Expire sessions according to risk and inactivity, and support server-side invalidation",
      "Use the same session identifier for every user",
      "Store session tokens in public URLs"
    ],
    "correctAnswer": 1,
    "explanation": "Appropriate expiration and invalidation reduce the period in which a stolen session can be reused."
  }
]
  },
  {
    "topicId": "input-validation-data-security",
    "passingScore": 80,
    "questions": [
  {
    "id": "input-validation-data-security-q1",
    "question": "Why should server-side input validation be performed even when browser validation exists?",
    "options": [
      "Browser validation is always encrypted",
      "Clients can bypass or modify browser-side checks",
      "Server-side validation prevents all outages",
      "Browsers automatically validate database queries"
    ],
    "correctAnswer": 1,
    "explanation": "Client-side checks improve usability but cannot be trusted as a security boundary."
  },
  {
    "id": "input-validation-data-security-q2",
    "question": "Which approach best helps prevent SQL injection?",
    "options": [
      "Concatenate raw user input into SQL statements",
      "Hide database error messages only",
      "Use parameterized queries",
      "Allow every database account administrative rights"
    ],
    "correctAnswer": 2,
    "explanation": "Parameterized queries separate data from SQL command structure."
  },
  {
    "id": "input-validation-data-security-q3",
    "question": "What is output encoding used for in web applications?",
    "options": [
      "To safely represent untrusted data in the context where it is displayed",
      "To assign IP addresses",
      "To replace authentication",
      "To compress database backups"
    ],
    "correctAnswer": 0,
    "explanation": "Context-appropriate encoding helps prevent untrusted input from being interpreted as executable content."
  },
  {
    "id": "input-validation-data-security-q4",
    "question": "Why is allowlist validation often preferable for structured input?",
    "options": [
      "It accepts every possible value",
      "It prevents the need for data types",
      "It hides all application errors",
      "It defines acceptable values or formats and rejects unexpected input"
    ],
    "correctAnswer": 3,
    "explanation": "Allowlist validation makes expected input explicit and rejects values outside the permitted set."
  },
  {
    "id": "input-validation-data-security-q5",
    "question": "What is a key principle for handling sensitive data?",
    "options": [
      "Collect and retain everything indefinitely",
      "Collect only what is necessary and protect it throughout its lifecycle",
      "Place credentials in public logs",
      "Use the same access permissions for all records"
    ],
    "correctAnswer": 1,
    "explanation": "Data minimization reduces exposure, while lifecycle controls protect retained information."
  }
]
  },
  {
    "topicId": "api-security",
    "passingScore": 80,
    "questions": [
  {
    "id": "api-security-q1",
    "question": "What is the purpose of API authentication?",
    "options": [
      "To verify the identity or credentials of the API caller",
      "To guarantee that every request is authorized",
      "To compress JSON responses",
      "To replace transport encryption"
    ],
    "correctAnswer": 0,
    "explanation": "Authentication establishes who or what is making an API request."
  },
  {
    "id": "api-security-q2",
    "question": "Why must an API check authorization for each protected resource?",
    "options": [
      "A valid login grants access to every resource",
      "API keys automatically enforce object permissions",
      "Authentication alone does not establish permission to access a particular object",
      "Authorization is only needed for browser applications"
    ],
    "correctAnswer": 2,
    "explanation": "Object-level authorization prevents users from accessing resources they are not permitted to view or modify."
  },
  {
    "id": "api-security-q3",
    "question": "What is rate limiting intended to help control?",
    "options": [
      "The color of API responses",
      "The number or frequency of requests within a defined period",
      "The number of database tables",
      "The length of user passwords"
    ],
    "correctAnswer": 1,
    "explanation": "Rate limits help manage abuse, resource consumption, and some denial-of-service risks."
  },
  {
    "id": "api-security-q4",
    "question": "Why should API error responses avoid exposing internal stack traces?",
    "options": [
      "They make requests faster",
      "They provide automatic encryption",
      "They improve password strength",
      "They may reveal implementation details useful to attackers"
    ],
    "correctAnswer": 3,
    "explanation": "Detailed internal errors can disclose paths, components, and other sensitive implementation information."
  },
  {
    "id": "api-security-q5",
    "question": "Which practice is appropriate for managing API credentials?",
    "options": [
      "Commit secrets to a public repository",
      "Reuse one permanent key across all environments",
      "Store secrets securely, restrict their scope, and rotate them when needed",
      "Put credentials in query strings by default"
    ],
    "correctAnswer": 2,
    "explanation": "Secure secret storage, limited permissions, and rotation reduce the impact of credential exposure."
  }
]
  },
  {
    "topicId": "secure-coding-review",
    "passingScore": 80,
    "questions": [
  {
    "id": "secure-coding-review-q1",
    "question": "What is the main goal of a secure code review?",
    "options": [
      "Identify security weaknesses in source code before or after release",
      "Measure the physical speed of a computer",
      "Replace all software testing",
      "Guarantee that the application has no defects"
    ],
    "correctAnswer": 0,
    "explanation": "Code review can reveal insecure patterns, missing checks, and design weaknesses."
  },
  {
    "id": "secure-coding-review-q2",
    "question": "Why should security-sensitive code receive additional review?",
    "options": [
      "It always contains fewer bugs",
      "It has no effect on system security",
      "It often handles trust boundaries, identity, permissions, or sensitive data",
      "It can be excluded from testing"
    ],
    "correctAnswer": 2,
    "explanation": "Authentication, authorization, and data-handling code can have a disproportionate security impact."
  },
  {
    "id": "secure-coding-review-q3",
    "question": "What is a benefit of static application security testing (SAST)?",
    "options": [
      "It only examines live network traffic",
      "It can analyze source or compiled code for potential weaknesses",
      "It replaces developer review in every case",
      "It guarantees that dependencies are safe"
    ],
    "correctAnswer": 1,
    "explanation": "SAST analyzes code without requiring the application to be running, although findings need validation."
  },
  {
    "id": "secure-coding-review-q4",
    "question": "Why should third-party dependencies be inventoried?",
    "options": [
      "To make the application use more libraries",
      "To remove all version information",
      "To prevent developers from reading source code",
      "To identify outdated or vulnerable components"
    ],
    "correctAnswer": 3,
    "explanation": "A dependency inventory helps teams track versions and assess known vulnerabilities."
  },
  {
    "id": "secure-coding-review-q5",
    "question": "What should a developer do when a code scanner reports a possible vulnerability?",
    "options": [
      "Review the finding, assess context, and verify whether it is exploitable",
      "Ignore every scanner result",
      "Disable all future scans",
      "Publish the finding without investigating"
    ],
    "correctAnswer": 0,
    "explanation": "Automated tools can produce false positives, so findings need contextual review and prioritization."
  }
]
  },
  {
    "topicId": "web-security-testing",
    "passingScore": 80,
    "questions": [
  {
    "id": "web-security-testing-q1",
    "question": "What is the purpose of testing an application in a staging environment?",
    "options": [
      "Expose the test system to the public without controls",
      "Evaluate changes in a controlled environment before production",
      "Replace all backups",
      "Disable security logging"
    ],
    "correctAnswer": 1,
    "explanation": "Staging provides a safer place to validate functionality and security changes before release."
  },
  {
    "id": "web-security-testing-q2",
    "question": "Why should web security testing be performed only with authorization?",
    "options": [
      "Authorization improves network speed",
      "Testing is harmless on every public website",
      "It establishes permitted scope and prevents disruption or unauthorized access",
      "It removes the need for documentation"
    ],
    "correctAnswer": 2,
    "explanation": "A defined authorization and scope ensure testing is legitimate and bounded."
  },
  {
    "id": "web-security-testing-q3",
    "question": "What does a vulnerability scanner typically provide?",
    "options": [
      "A guaranteed list of every exploitable issue",
      "Proof that an application is secure",
      "A replacement for manual analysis",
      "Potential weaknesses that require verification and prioritization"
    ],
    "correctAnswer": 3,
    "explanation": "Scanners identify possible issues, but results can be incomplete or inaccurate."
  },
  {
    "id": "web-security-testing-q4",
    "question": "Why should security tests include negative test cases?",
    "options": [
      "To verify that invalid or unauthorized actions are rejected",
      "To make every request succeed",
      "To avoid testing access controls",
      "To eliminate all application logs"
    ],
    "correctAnswer": 0,
    "explanation": "Negative tests check that the application handles invalid input and denied access safely."
  },
  {
    "id": "web-security-testing-q5",
    "question": "What information should a responsible test report include?",
    "options": [
      "Only the tester's opinion",
      "Findings, evidence, impact, scope, and practical remediation guidance",
      "Unrelated personal information",
      "Credentials copied from production"
    ],
    "correctAnswer": 1,
    "explanation": "A useful report enables owners to understand, reproduce safely, prioritize, and remediate findings."
  }
]
  }
];
