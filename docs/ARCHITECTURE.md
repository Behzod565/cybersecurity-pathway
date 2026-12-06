# Architecture

## 1. Project overview

Cybersecurity Pathway is a browser-based learning roadmap for studying computing and cybersecurity. It organizes learning into stages, modules, and topics, with associated learning resources, prerequisites, progress tracking, and topic assessments.

The application uses Next.js, React, TypeScript, and Tailwind CSS. Learning progress is stored locally in the browser through `localStorage`.

The application does not currently require an account, backend API, or remote database.

## 2. High-level structure

```text
src/
├── app/
│   ├── page.tsx
│   └── roadmap/
│       └── page.tsx
├── components/
│   └── roadmap/
│       ├── roadmap-client.tsx
│       └── assessment.tsx
├── data/
│   ├── curriculum/
│   ├── resources/
│   └── assessments/
└── types/
    ├── curriculum.ts
    └── assessment.ts

scripts/
└── validate-curriculum.cjs

docs/
├── ARCHITECTURE.md
└── TESTING.md
```

The exact project may contain additional components and files.

## 3. Curriculum data model

Curriculum data is assembled from the stage data modules and represented by the following main types:

- `Stage`: stage identity, number, title, description, difficulty, and modules.
- `Module`: module identity, title, description, and topics.
- `Topic`: topic identity, title, description, difficulty, estimated hours, objectives, prerequisites, exercises, completion criteria, and optional resources.
- `LearningResource`: resource identity, title, provider, URL, type, access information, description, estimated time, account requirement, and language.

The roadmap combines the curriculum exports for stages 1–9 in `roadmap-client.tsx`.

Learning resources are maintained separately from the curriculum definitions and imported by stage.

## 4. Assessment model

Assessment definitions are stored in the stage-specific assessment data files.

A `TopicAssessment` associates a topic ID with a question collection and a passing score.

Each `AssessmentQuestion` contains:

- A stable question ID.
- The question text.
- Multiple answer options.
- The zero-based index of the correct answer.
- An explanation.

The assessment component maintains answer selections in React state. It calculates the percentage score from the submitted answers and compares that score with the assessment's configured passing threshold.

A submission must have every question answered.

On submission:

1. The component calculates the score.
2. Incorrect answers are collected with the selected answer, correct answer, explanation, and review timestamp.
3. The review callback receives the incorrect-answer records.
4. The mastery callback is invoked only if the assessment is passed.

The assessment component does not independently persist results. The parent roadmap component manages persistence.

## 5. Progress and browser storage

The roadmap maintains three separate browser storage records:

| Storage key | Purpose |
|---|---|
| `cybersecurity-pathway-progress` | Topic learning statuses |
| `cybersecurity-pathway-assessments` | Successful assessment results |
| `cybersecurity-pathway-review` | Incorrect answers from the latest attempt per topic |

Topic statuses are:

- `not-started`
- `in-progress`
- `practiced`
- `mastered`

On initialization, saved records are parsed and checked against the current curriculum and assessment data.

Assessment results are accepted only for known assessment topics and records with the expected basic fields. Review records are checked against their original question definitions, including the question text, options, correct answer, explanation, and selected answer.

Saved manual mastery is downgraded to `practiced` for topics with assessments unless a valid passing assessment result exists.

The `ready` state prevents the save effect from writing initial empty state before browser data has been restored.

This is browser-local persistence. Data is not synchronized between devices or browser profiles. Clearing browser storage can remove saved progress.

## 6. Incorrect-answer review

The review system stores incorrect answers separately from assessment scores.

After each attempt, the roadmap replaces that topic's review records with the incorrect answers from the latest attempt. If the latest attempt contains no incorrect answers, the topic's review entry is removed.

The review interface presents the missed question, the learner's selected answer, the correct answer, and the explanation. It also provides navigation back to the corresponding topic.

This is a latest-attempt review system, not a complete historical log of every mistake.

## 7. Analytics

The roadmap calculates learning analytics from the current progress and assessment records.

The dashboard includes:

- Topic counts by learning status.
- Overall mastered-topic percentage.
- Mastered-topic progress for each stage.
- Number of recorded successful assessments.
- Average score across recorded successful assessments.
- Incorrect-answer review count.

The average assessment score uses the saved successful assessment result for each topic. It is not an average of every attempt, and failed attempts are not included in that calculation.

## 8. Recommendation system

The personalized revision plan is a deterministic, rule-based system implemented in `roadmap-client.tsx`.

It assigns recommendations using these priorities:

1. **Review needed:** the latest attempt contains incorrect answers.
2. **Improve performance:** the recorded passing score is below 90%.
3. **Continue learning:** the topic is in progress or practiced.
4. **Ready to start:** the topic has not been started and all prerequisites are mastered.

Recommendations are sorted by priority, then by the number of incorrect answers, and then by assessment score. The interface displays up to four personalized recommendations.

This system does not use machine learning, an external AI service, or predictive analytics.

The separate prerequisite-based next-topic section remains available.

## 9. Navigation

The roadmap supports stage selection through the `stage` URL query parameter.

When a valid stage number is supplied, the corresponding stage is expanded and the page scrolls to it.

Review recommendations can also navigate to a topic by expanding its stage and topic before scrolling to the topic.

## 10. Important limitations

- Progress is stored in the current browser's local storage.
- There is no user authentication or cross-device synchronization.
- Assessment results represent the latest saved successful result per topic.
- Incorrect-answer review records represent the latest attempt per topic.
- Recommendations use fixed rules and thresholds rather than machine learning.
- The curriculum validator checks structural and relationship constraints; it does not prove that every educational explanation or resource is pedagogically optimal.
