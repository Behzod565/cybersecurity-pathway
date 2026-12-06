# Testing and Validation

This document describes the available automated checks and a practical manual test plan.

## 1. Prerequisites

Install the project dependencies before running checks:

```bash
npm install
```

Use a supported Node.js version compatible with the project's Next.js dependencies.

## 2. Automated checks

Run the curriculum validator:

```bash
node scripts/validate-curriculum.cjs
```

The validator checks curriculum structure, duplicate topic IDs, required topic fields, prerequisite references, circular prerequisite dependencies, and learning-resource references and metadata. It can report warnings as well as errors.

Run TypeScript validation:

```bash
npx tsc --noEmit
```

Run the production build:

```bash
npm run build
```

Run all three checks together:

```bash
node scripts/validate-curriculum.cjs && npx tsc --noEmit && npm run build
```

A successful production build is useful evidence that the application compiles. It does not replace browser-based functional testing.

## 3. Manual test plan

Run the development server:

```bash
npm run dev
```

Open `http://localhost:3000` and test the following scenarios.

### Navigation

- [ ] Open the roadmap from the homepage.
- [ ] Select each stage card and verify that the matching stage expands and scrolls into view.
- [ ] Open and close topics.
- [ ] Search for a topic and try the difficulty filter.
- [ ] Open a topic from a review or personalized recommendation.

### Learning progress

- [ ] Change a topic to `In progress`.
- [ ] Change a topic to `Practiced`.
- [ ] Refresh the page and confirm that the status remains saved.
- [ ] Confirm that a topic with an assessment cannot be manually marked `Mastered`.

### Assessments

- [ ] Open a topic assessment.
- [ ] Try submitting without answering every question.
- [ ] Complete an assessment below its passing threshold.
- [ ] Confirm that a failed attempt does not award mastery.
- [ ] Confirm that incorrect answers show the selected answer, correct answer, and explanation.
- [ ] Retry and pass the assessment.
- [ ] Confirm that passing awards mastery.
- [ ] Refresh and confirm that the successful result remains saved.

### Incorrect-answer review

- [ ] Submit an assessment with at least one incorrect answer.
- [ ] Confirm that the missed question appears in the review section.
- [ ] Confirm that the selected answer, correct answer, and explanation are displayed correctly.
- [ ] Use the review navigation button to return to the topic.
- [ ] Retry the assessment and answer all questions correctly.
- [ ] Confirm that the previous review entry for that topic is removed.
- [ ] Refresh and confirm that review records persist.

### Analytics

- [ ] Confirm that topic status counts change when progress changes.
- [ ] Confirm that overall progress changes when a topic becomes mastered.
- [ ] Confirm that stage progress reflects mastered topics in that stage.
- [ ] Confirm that successful assessment count changes after a passing assessment.
- [ ] Confirm that the average score reflects saved successful assessment results.
- [ ] Confirm that incorrect-answer count changes when review records are added or removed.

### Personalized recommendations

- [ ] Create an incorrect-answer review record and confirm that the topic receives the highest review priority.
- [ ] Confirm that a passing score below 90% can produce an improvement recommendation when there are no current review records.
- [ ] Mark a topic `In progress` or `Practiced` and confirm that it can appear as a continuation recommendation.
- [ ] Confirm that an unstarted topic can be recommended when its prerequisites are mastered.
- [ ] Confirm that the recommendation button opens the correct topic.
- [ ] Confirm that the separate prerequisite-based next-topic section remains available.

### Reset

- [ ] Use the reset-progress control.
- [ ] Confirm the browser asks for confirmation.
- [ ] Confirm that accepting the reset clears topic progress, saved assessment results, and review records.
- [ ] Refresh and confirm that the reset state remains.

## 4. Browser storage inspection

The application uses these local storage keys:

- `cybersecurity-pathway-progress`
- `cybersecurity-pathway-assessments`
- `cybersecurity-pathway-review`

They can be inspected in the browser's developer tools under Application/Storage > Local Storage.

Do not edit these records manually during normal testing. Invalid or outdated records may be rejected during restoration.

## 5. Test reporting

When reporting a test run, distinguish between:

- **Automated validation:** curriculum script, TypeScript check, and production build.
- **Manual functional testing:** interactions verified in the browser.
- **Known limitations:** behavior not yet tested or functionality not implemented.

A successful build alone should not be described as proof that every interactive feature works correctly.
