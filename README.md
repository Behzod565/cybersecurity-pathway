# Cybersecurity Pathway

An interactive cybersecurity learning platform for structured, self-paced learning. It combines a progressive curriculum, learning resources, topic assessments, progress analytics, incorrect-answer review, and rule-based revision recommendations.

## Features

### Structured curriculum
- 9 progressive learning stages.
- 85 unique learning topics.
- 170 learning resources.
- Prerequisite-aware topic progression.
- Stage navigation with automatic scrolling.

### Topic assessments
- 85 topic assessments and 425 questions (5 per topic).
- Four answer options per question.
- Explanations and an 80% passing threshold.
- Topic mastery awarded after passing an assessment.

### Learning analytics
- Topic progress and completion overview.
- Progress breakdown across all 9 stages.
- Successful assessment statistics.
- Average recorded passing score.

### Incorrect-answer review
- Records incorrectly answered questions.
- Shows selected answers, correct answers, and explanations.
- Links back to the relevant topic for another attempt.
- Updates each topic's review records based on its latest attempt.

### Personalized revision recommendations
A rule-based system prioritizes topics with missed questions, lower passing scores, ongoing progress, or mastered prerequisites. It displays up to four recommendations. This is deterministic logic, not machine learning.

### Local progress persistence
Progress, assessment results, and review records are stored in browser `localStorage`. No account or backend database is currently required.

## Technology stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Application framework and routing |
| React 19 | User interface |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling |
| Browser `localStorage` | Local progress persistence |
| Node.js and npm | Development runtime and package management |

## Getting started

### Requirements
- Node.js 20.9 or later
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Behzod565/cybersecurity-pathway
cd cybersecurity-pathway
```

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The roadmap is available at [http://localhost:3000/roadmap](http://localhost:3000/roadmap).

## Available commands

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run validate:curriculum` | Validate curriculum data |
| `npx tsc --noEmit` | Run TypeScript validation |

## Project structure

```text
src/
├── app/                  # Next.js routes and application layout
├── components/roadmap/   # Roadmap and assessment interface
├── data/
│   ├── assessments/      # Topic assessment question banks
│   ├── curriculum/       # Curriculum stages and topics
│   └── resources/        # Learning resources
└── types/                # TypeScript data types
scripts/                  # Project validation scripts
```

## Architecture

- **Application layer:** Next.js pages and routing.
- **UI layer:** React components for the roadmap, assessments, analytics, and review experience.
- **Data layer:** TypeScript modules containing curriculum, resources, and assessment questions.
- **Persistence layer:** Browser `localStorage` for learner progress and assessment records.

The recommendation system uses explicit rules based on recorded progress. It does not use machine learning or an external AI service.

## Data and limitations

- No authentication or centralized database.
- Progress is stored in the current browser and is not synchronized across devices.
- Clearing browser storage may erase saved progress.
- Recommendation logic is rule-based.
- Curriculum resources and assessment content should be reviewed and maintained over time.

## Responsible use

This project is intended for cybersecurity education. Practical security testing should only be performed on systems and networks where explicit authorization has been granted.

## Development status

The core curriculum, assessments, analytics dashboard, incorrect-answer review, personalized recommendations, and stage navigation have been implemented. Portfolio documentation and release preparation are in progress.

## License

No open-source license has been added. Unless a license is specified, all rights are reserved.

## Technical documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Testing and validation](docs/TESTING.md)
