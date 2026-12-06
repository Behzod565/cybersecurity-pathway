"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { foundationStages } from "@/data/curriculum/stages-01-02";
import { programmingStage } from "@/data/curriculum/stages-03";
import { cybersecurityFundamentalsStage } from "@/data/curriculum/stages-04";
import { operatingSystemsSecurityStage } from "@/data/curriculum/stages-05";
import {
  networkSecurityStage,
  webApplicationSecurityStage,
  securityOperationsStage,
  securityAssessmentCapstoneStage,
} from "@/data/curriculum/stages-06-09";

const curriculumStages = [
  ...foundationStages,
  programmingStage,
  cybersecurityFundamentalsStage,
  operatingSystemsSecurityStage,
  networkSecurityStage,
  webApplicationSecurityStage,
  securityOperationsStage,
  securityAssessmentCapstoneStage,
];
import type { Topic } from "@/types/curriculum";
import type {
  AssessmentProgress,
  AssessmentResult,
  AssessmentReviewQuestion,
  AssessmentReviewProgress,
  TopicAssessment,
} from "@/types/assessment";
import Assessment from "@/components/roadmap/assessment";
import { stage01Assessments } from "@/data/assessments/stage-01";
import { stage02Assessments } from "@/data/assessments/stage-02";
import { stage03Assessments } from "@/data/assessments/stage-03";
import { stage04Assessments } from "@/data/assessments/stage-04";
import { stage05Assessments } from "@/data/assessments/stage-05";
import { stage06Assessments } from "@/data/assessments/stage-06";
import { stage07Assessments } from "@/data/assessments/stage-07";
import { stage08Assessments } from "@/data/assessments/stage-08";
import { stage09Assessments } from "@/data/assessments/stage-09";
import { stage01Resources } from "@/data/resources/stage-01";
import { stage02Resources } from "@/data/resources/stage-02";
import { stage03Resources } from "@/data/resources/stage-03";
import { stage04Resources } from "@/data/resources/stage-04";
import { stage05Resources } from "@/data/resources/stage-05";
import {
  stage06Resources,
  stage07Resources,
  stage08Resources,
  stage09Resources,
} from "@/data/resources/stage-06-09";

type Status = "not-started" | "in-progress" | "practiced" | "mastered";
type Progress = Record<string, Status>;

const STORAGE_KEY = "cybersecurity-pathway-progress";
const ASSESSMENT_STORAGE_KEY = "cybersecurity-pathway-assessments";
const REVIEW_STORAGE_KEY = "cybersecurity-pathway-review";

const allAssessments = [
  ...stage01Assessments,
  ...stage02Assessments,
  ...stage03Assessments,
  ...stage04Assessments,
  ...stage05Assessments,
  ...stage06Assessments,
  ...stage07Assessments,
  ...stage08Assessments,
  ...stage09Assessments,
];

const assessmentByTopic = new Map(
  allAssessments.map((assessment) => [assessment.topicId, assessment]),
);

const statusLabels: Record<Status, string> = {
  "not-started": "Not started",
  "in-progress": "In progress",
  practiced: "Practiced",
  mastered: "Mastered",
};

const statusStyles: Record<Status, string> = {
  "not-started": "border-slate-700 bg-slate-800 text-slate-300",
  "in-progress": "border-blue-400/30 bg-blue-400/10 text-blue-300",
  practiced: "border-amber-400/30 bg-amber-400/10 text-amber-300",
  mastered: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
};

const difficulties = ["Beginner", "Intermediate", "Advanced", "Expert"];

function TopicDetails({
  topic,
  status,
  onStatusChange,
  topicById,
  progress,
  assessment,
  onAssessmentPass,
  onAssessmentAttempt,
}: {
  topic: Topic;
  status: Status;
  onStatusChange: (status: Status) => void;
  topicById: Map<string, Topic>;
  progress: Progress;
  assessment?: TopicAssessment;
  onAssessmentPass: (result: AssessmentResult) => void;
  onAssessmentAttempt: (questions: AssessmentReviewQuestion[]) => void;
}) {
  return (
    <div className="mt-5 border-t border-white/10 pt-5">
      <p className="text-sm leading-7 text-slate-400">
        {topic.description}
      </p>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider text-slate-500">
            Learning status
          </p>
          <select
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as Status)
            }
            className="mt-2 rounded-lg border border-white/10 bg-[#101722] px-3 py-2 text-sm"
            aria-label={`Progress status for ${topic.title}`}
          >
            {Object.entries(statusLabels)
              .filter(([value]) => !assessment || value !== "mastered")
              .map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
          </select>
        </div>

        <div>
          <p className="text-xs text-slate-500">Estimated study time</p>
          <p className="mt-2 text-sm text-slate-200">
            {topic.estimatedHours} hours
          </p>
        </div>
      </div>

      {topic.prerequisites.length > 0 && (
        <div className="mt-6">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Prerequisites
          </h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {topic.prerequisites.map((id) => {
              const prerequisite = topicById.get(id);
              const prerequisiteStatus = progress[id] ?? "not-started";
              const completed = prerequisiteStatus === "mastered";

              return (
                <div
                  key={id}
                  className={`flex flex-wrap items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                    completed
                      ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-300"
                      : "border-amber-400/20 bg-amber-400/5 text-amber-300"
                  }`}
                >
                  <span>{completed ? "✓" : "○"}</span>
                  <span>{prerequisite?.title ?? id}</span>
                  <span className="opacity-70">
                    {statusLabels[prerequisiteStatus]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {(stage01Resources[topic.id] ??
  stage02Resources[topic.id] ??
  stage03Resources[topic.id] ??
  stage04Resources[topic.id] ??
  stage05Resources[topic.id] ??
  stage06Resources[topic.id] ??
  stage07Resources[topic.id] ??
  stage08Resources[topic.id] ??
  stage09Resources[topic.id] ??
  []).length > 0 && (
        <section className="mt-7">
          <div className="flex items-center justify-between gap-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
              Learning resources
            </h4>
            <span className="text-xs text-slate-500">
              {(stage01Resources[topic.id] ??
  stage02Resources[topic.id] ??
  stage03Resources[topic.id] ??
  stage04Resources[topic.id] ??
  stage05Resources[topic.id] ??
  stage06Resources[topic.id] ??
  stage07Resources[topic.id] ??
  stage08Resources[topic.id] ??
  stage09Resources[topic.id] ??
  []).length} resource(s)
            </span>
          </div>

          <div className="mt-3 grid gap-3">
            {(stage01Resources[topic.id] ??
  stage02Resources[topic.id] ??
  stage03Resources[topic.id] ??
  stage04Resources[topic.id] ??
  stage05Resources[topic.id] ??
  stage06Resources[topic.id] ??
  stage07Resources[topic.id] ??
  stage08Resources[topic.id] ??
  stage09Resources[topic.id] ??
  []).map((resource) => (
              <a
                key={resource.id}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl border border-white/10 bg-white/[0.025] p-4 transition hover:border-cyan-400/30 hover:bg-white/[0.05]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-medium text-cyan-300">
                    {resource.provider}
                  </span>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-2 py-1 text-xs text-emerald-300">
                    {resource.access}
                  </span>
                </div>

                <h5 className="mt-2 font-medium text-slate-100 transition group-hover:text-cyan-300">
                  {resource.title} ↗
                </h5>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {resource.description}
                </p>

                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                  <span>{resource.type}</span>
                  <span>{resource.estimatedMinutes} min</span>
                  <span>
                    {resource.requiresAccount
                      ? "Account required"
                      : "No account required"}
                  </span>
                  <span>{resource.language}</span>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
            Learning objectives
          </h4>
          <ul className="mt-3 space-y-3">
            {topic.objectives.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span className="text-emerald-400">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-blue-300">
            Practical exercises
          </h4>
          <ul className="mt-3 space-y-3">
            {topic.exercises.map((item, index) => (
              <li key={index} className="flex gap-3 text-sm leading-6 text-slate-300">
                <span className="text-blue-300">→</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {assessment && (
        <Assessment
          assessment={assessment}
          onPass={onAssessmentPass}
          onAttempt={onAssessmentAttempt}
        />
      )}

      <div className="mt-6 rounded-xl border border-white/[0.07] bg-white/[0.025] p-4">
        <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-300">
          Completion criteria
        </h4>
        <ul className="mt-3 space-y-2">
          {topic.completionCriteria.map((item, index) => (
            <li key={index} className="text-sm leading-6 text-slate-400">
              • {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function RoadmapClient() {
  const topics = useMemo(
    () => curriculumStages.flatMap((stage) =>
      stage.modules.flatMap((module) => module.topics),
    ),
    [],
  );

  const topicById = useMemo(
    () => new Map(topics.map((topic) => [topic.id, topic])),
    [topics],
  );

  const topicStageMap = useMemo(
    () =>
      new Map(
        curriculumStages.flatMap((stage) =>
          stage.modules.flatMap((module) =>
            module.topics.map((topic) => [topic.id, stage.id] as const),
          ),
        ),
      ),
    [],
  );

  const [progress, setProgress] = useState<Progress>({});
  const [assessmentProgress, setAssessmentProgress] =
    useState<AssessmentProgress>({});
  const [reviewProgress, setReviewProgress] =
    useState<AssessmentReviewProgress>({});
  const [expandedStage, setExpandedStage] = useState<string | null>(
    "computing-foundations",
  );
  const [expandedTopics, setExpandedTopics] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("All");
  const [ready, setReady] = useState(false);
  const [pendingTopicNavigation, setPendingTopicNavigation] =
    useState<string | null>(null);
  const [pendingStageScroll, setPendingStageScroll] =
    useState<number | null>(null);

  useEffect(() => {
    const requestedStage = new URLSearchParams(window.location.search).get("stage");

    if (!requestedStage) return;

    const stageNumber = Number(requestedStage);
    const selectedStage = curriculumStages.find(
      (stage) => stage.number === stageNumber,
    );

    if (selectedStage) {
      // URL parameters initialize the selected stage on page load.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setExpandedStage(selectedStage.id);
      setPendingStageScroll(selectedStage.number);
    }
  }, []);

  useEffect(() => {
    if (pendingStageScroll === null) return;

    const selectedStage = curriculumStages.find(
      (stage) => stage.number === pendingStageScroll,
    );

    if (!selectedStage || expandedStage !== selectedStage.id) return;

    document
      .getElementById(`stage-${pendingStageScroll}`)
      ?.scrollIntoView({ behavior: "smooth", block: "start" });

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPendingStageScroll(null);
  }, [pendingStageScroll, expandedStage]);

  useEffect(() => {
    if (!pendingTopicNavigation) return;

    const stageId = topicStageMap.get(pendingTopicNavigation);

    if (expandedStage !== stageId || !expandedTopics.has(pendingTopicNavigation)) {
      return;
    }

    const element = document.getElementById(
      `topic-${pendingTopicNavigation}`,
    );

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPendingTopicNavigation(null);
    }
  }, [
    pendingTopicNavigation,
    expandedStage,
    expandedTopics,
    topicStageMap,
  ]);

  useEffect(() => {
    try {
      const validAssessments: AssessmentProgress = {};

      const savedAssessments = localStorage.getItem(
        ASSESSMENT_STORAGE_KEY,
      );

      if (savedAssessments) {
        const parsedAssessments: unknown = JSON.parse(savedAssessments);

        if (
          parsedAssessments &&
          typeof parsedAssessments === "object" &&
          !Array.isArray(parsedAssessments)
        ) {
          for (const [id, value] of Object.entries(parsedAssessments)) {
            if (
              assessmentByTopic.has(id) &&
              value &&
              typeof value === "object" &&
              "score" in value &&
              typeof value.score === "number" &&
              "totalQuestions" in value &&
              typeof value.totalQuestions === "number" &&
              "passed" in value &&
              value.passed === true &&
              "completedAt" in value &&
              typeof value.completedAt === "string"
            ) {
              validAssessments[id] = value as AssessmentResult;
            }
          }
        }
      }

      // Initialize React state from persisted browser assessment data.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setAssessmentProgress(validAssessments);

      // Load incorrect-answer history independently of assessment scores.
      try {
        const savedReview = localStorage.getItem(REVIEW_STORAGE_KEY);

        if (savedReview) {
          const parsedReview: unknown = JSON.parse(savedReview);

          if (
            parsedReview &&
            typeof parsedReview === "object" &&
            !Array.isArray(parsedReview)
          ) {
            const validReview: AssessmentReviewProgress = {};

            for (const [topicId, records] of Object.entries(parsedReview)) {
              const topicAssessment = assessmentByTopic.get(topicId);

              if (!topicAssessment || !Array.isArray(records)) continue;

              const validRecords = records.filter((record): record is AssessmentReviewQuestion => {
                if (!record || typeof record !== "object") return false;

                const item = record as Record<string, unknown>;
                const originalQuestion = topicAssessment.questions.find(
                  (question) => question.id === item.questionId,
                );

                return Boolean(
                  originalQuestion &&
                  item.question === originalQuestion.question &&
                  Array.isArray(item.options) &&
                  item.options.length === originalQuestion.options.length &&
                  item.options.every((option, index) =>
                    option === originalQuestion.options[index]
                  ) &&
                  Number.isInteger(item.selectedAnswer) &&
                  (item.selectedAnswer as number) >= 0 &&
                  (item.selectedAnswer as number) < originalQuestion.options.length &&
                  item.selectedAnswer !== originalQuestion.correctAnswer &&
                  item.correctAnswer === originalQuestion.correctAnswer &&
                  item.explanation === originalQuestion.explanation &&
                  typeof item.reviewedAt === "string"
                );
              });

              if (validRecords.length) {
                validReview[topicId] = validRecords;
              }
            }

            setReviewProgress(validReview);
          }
        }
      } catch {
        console.warn("Could not load saved incorrect-answer history.");
      }

      const saved = localStorage.getItem(STORAGE_KEY);

      if (saved) {
        const parsed: unknown = JSON.parse(saved);

        if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
          const valid: Progress = {};

          for (const [id, savedStatus] of Object.entries(parsed)) {
            if (
              topics.some((topic) => topic.id === id) &&
              ["not-started", "in-progress", "practiced", "mastered"].includes(
                savedStatus as string,
              )
            ) {
              let status = savedStatus as Status;

              // Any topic with an assessment must be reassessed
              // if its saved mastery came from manual status selection.
              if (
                assessmentByTopic.has(id) &&
                status === "mastered" &&
                !validAssessments[id]?.passed
              ) {
                status = "practiced";
              }

              valid[id] = status;
            }
          }

          setProgress(valid);
        }
      }
    } catch {
      console.warn("Could not load saved learning progress.");
    }

    setReady(true);
  }, [topics]);

  useEffect(() => {
    if (!ready) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
      localStorage.setItem(
        ASSESSMENT_STORAGE_KEY,
        JSON.stringify(assessmentProgress),
      );
      localStorage.setItem(
        REVIEW_STORAGE_KEY,
        JSON.stringify(reviewProgress),
      );
    } catch {
      console.warn("Could not save learning progress.");
    }
  }, [progress, assessmentProgress, reviewProgress, ready]);

  const mastered = topics.filter(
    (topic) => progress[topic.id] === "mastered",
  ).length;

  const active = topics.filter((topic) =>
    ["in-progress", "practiced"].includes(progress[topic.id]),
  ).length;

  const percentage = topics.length
    ? Math.round((mastered / topics.length) * 100)
    : 0;

  const statusCounts = {
    notStarted: topics.filter(
      (topic) => (progress[topic.id] ?? "not-started") === "not-started",
    ).length,
    inProgress: topics.filter(
      (topic) => progress[topic.id] === "in-progress",
    ).length,
    practiced: topics.filter(
      (topic) => progress[topic.id] === "practiced",
    ).length,
    mastered,
  };

  const passedAssessmentResults = Object.values(assessmentProgress);
  const passedAssessmentCount = passedAssessmentResults.length;

  const averageAssessmentScore = passedAssessmentCount
    ? Math.round(
        passedAssessmentResults.reduce(
          (total, result) => total + result.score,
          0,
        ) / passedAssessmentCount,
      )
    : 0;

  const stageAnalytics = curriculumStages.map((stage) => {
    const stageTopics = stage.modules.flatMap(
      (module) => module.topics,
    );

    const stageMastered = stageTopics.filter(
      (topic) => progress[topic.id] === "mastered",
    ).length;

    return {
      id: stage.id,
      number: stage.number,
      title: stage.title,
      total: stageTopics.length,
      mastered: stageMastered,
      percentage: stageTopics.length
        ? Math.round((stageMastered / stageTopics.length) * 100)
        : 0,
    };
  });

  const reviewItems = Object.entries(reviewProgress).flatMap(
    ([topicId, questions]) =>
      questions.map((question) => ({
        topicId,
        ...question,
      })),
  );

  const reviewCount = reviewItems.length;

  const personalizedRecommendations: {
    topic: Topic;
    priority: number;
    priorityLabel: string;
    incorrectCount: number;
    score: number | null;
    reason: string;
  }[] = [];

  for (const topic of topics) {
    const status = progress[topic.id] ?? "not-started";
    const incorrectCount = reviewProgress[topic.id]?.length ?? 0;
    const result = assessmentProgress[topic.id];
    const score = result?.score ?? null;

    if (incorrectCount > 0) {
      personalizedRecommendations.push({
        topic, priority: 1, priorityLabel: "Review needed",
        incorrectCount, score,
        reason: `${incorrectCount} question(s) were answered incorrectly in your latest attempt. Review the explanations and revisit the topic.`,
      });
      continue;
    }

    if (score !== null && score < 90) {
      personalizedRecommendations.push({
        topic, priority: 2, priorityLabel: "Improve performance",
        incorrectCount: 0, score,
        reason: `Your recorded assessment score was ${score}%. Revisit the learning material to strengthen your understanding.`,
      });
      continue;
    }

    if (status === "in-progress" || status === "practiced") {
      personalizedRecommendations.push({
        topic, priority: 3, priorityLabel: "Continue learning",
        incorrectCount: 0, score,
        reason: "You have started this topic. Continue studying and complete its assessment to demonstrate mastery.",
      });
      continue;
    }

    const prerequisitesReady = topic.prerequisites.every(
      (id) => progress[id] === "mastered",
    );

    if (status === "not-started" && prerequisitesReady) {
      personalizedRecommendations.push({
        topic, priority: 4, priorityLabel: "Ready to start",
        incorrectCount: 0, score,
        reason: topic.prerequisites.length
          ? "You have mastered this topic's prerequisites. You are ready to begin."
          : "This foundational topic has no prerequisites. It is a good next step.",
      });
    }
  }

  personalizedRecommendations.sort(
    (a, b) =>
      a.priority - b.priority ||
      b.incorrectCount - a.incorrectCount ||
      (a.score ?? 101) - (b.score ?? 101),
  );

  const topPersonalizedRecommendations =
    personalizedRecommendations.slice(0, 4);

  const recommendedTopics = topics
    .filter(
      (topic) =>
        (progress[topic.id] ?? "not-started") === "not-started" &&
        topic.prerequisites.every((id) => progress[id] === "mastered"),
    )
    .slice(0, 4);

  const normalizedSearch = search.trim().toLowerCase();

  function updateStatus(id: string, status: Status) {
    if (assessmentByTopic.has(id) && status === "mastered") return;

    setProgress((previous) => ({ ...previous, [id]: status }));
  }

  function updateAssessmentReview(
    topicId: string,
    incorrectQuestions: AssessmentReviewQuestion[],
  ) {
    if (!assessmentByTopic.has(topicId)) return;

    setReviewProgress((previous) => {
      const next = { ...previous };

      if (incorrectQuestions.length) {
        next[topicId] = incorrectQuestions;
      } else {
        delete next[topicId];
      }

      return next;
    });
  }

  function completeAssessment(id: string, result: AssessmentResult) {
    if (!assessmentByTopic.has(id) || !result.passed) return;

    setAssessmentProgress((previous) => ({
      ...previous,
      [id]: result,
    }));

    setProgress((previous) => ({
      ...previous,
      [id]: "mastered",
    }));
  }

  function openReviewTopic(topicId: string) {
    const stageId = topicStageMap.get(topicId);
    if (!stageId) return;

    setExpandedStage(stageId);
    setExpandedTopics((previous) => new Set(previous).add(topicId));
    setPendingTopicNavigation(topicId);
  }

  function toggleTopic(id: string) {
    setExpandedTopics((previous) => {
      const next = new Set(previous);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function resetProgress() {
    if (window.confirm("Reset all saved learning progress and assessment results?")) {
      setProgress({});
      setAssessmentProgress({});
      setReviewProgress({});
    }
  }

  return (
    <main className="min-h-screen bg-[#080b12] text-slate-100">
      <nav className="border-b border-white/[0.07]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-lg font-semibold">
            Cybersecurity<span className="text-emerald-400">Pathway</span>
          </Link>
          <div className="flex gap-6 text-sm text-slate-400">
            <Link href="/" className="hover:text-white">Home</Link>
            <Link href="/roadmap" className="text-emerald-400">Roadmap</Link>
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-bold tracking-[0.2em] text-emerald-400">
            YOUR LEARNING JOURNEY
          </p>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
            Cybersecurity roadmap
          </h1>
          <p className="mt-5 leading-7 text-slate-400">
            Explore the curriculum, understand prerequisites, practice each
            topic and track your learning progress as you advance.
          </p>
        </div>

        <section className="mt-10 grid gap-4 sm:grid-cols-3">
          <Stat label="Total topics" value={topics.length} />
          <Stat label="In progress / practiced" value={active} color="text-blue-300" />
          <Stat label="Mastered" value={mastered} color="text-emerald-400" />
        </section>

        <section className="mt-5 rounded-xl border border-white/[0.08] bg-[#101722] p-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold">Curriculum progress</h2>
              <p className="mt-1 text-xs text-slate-500">
                Based on topics marked as mastered
              </p>
            </div>
            <span className="text-xl font-bold text-emerald-400">
              {percentage}%
            </span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all"
              style={{ width: `${percentage}%` }}
            />
          </div>

          <div className="mt-4 flex justify-between gap-3">
            <p className="text-xs text-slate-500">
              {mastered} of {topics.length} topics mastered
            </p>
            <button
              onClick={resetProgress}
              className="text-xs text-slate-500 hover:text-red-300"
            >
              Reset progress
            </button>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-white/[0.08] bg-[#101722] p-5 sm:p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              Learning analytics
            </p>
            <h2 className="mt-2 text-xl font-semibold">
              Your performance overview
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              A breakdown of your curriculum progress and successful assessments.
            </p>
          </div>

          <div className="mt-6 grid gap-3 grid-cols-2 lg:grid-cols-4">
            {[
              {
                label: "Not started",
                value: statusCounts.notStarted,
                color: "text-slate-300",
                bar: "bg-slate-500",
              },
              {
                label: "In progress",
                value: statusCounts.inProgress,
                color: "text-blue-300",
                bar: "bg-blue-400",
              },
              {
                label: "Practiced",
                value: statusCounts.practiced,
                color: "text-amber-300",
                bar: "bg-amber-400",
              },
              {
                label: "Mastered",
                value: statusCounts.mastered,
                color: "text-emerald-300",
                bar: "bg-emerald-400",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-4"
              >
                <p className="text-xs text-slate-400">{item.label}</p>
                <p className={`mt-2 text-2xl font-bold ${item.color}`}>
                  {item.value}
                </p>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-800">
                  <div
                    className={`h-full rounded-full ${item.bar}`}
                    style={{
                      width: `${topics.length ? (item.value / topics.length) * 100 : 0}%`,
                    }}
                  />
                </div>
                <p className="mt-2 text-xs text-slate-500">
                  {topics.length
                    ? `${Math.round((item.value / topics.length) * 100)}% of topics`
                    : "No topics"}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-4">
              <p className="text-xs text-slate-400">
                Successful assessments
              </p>
              <p className="mt-2 text-2xl font-bold text-emerald-300">
                {passedAssessmentCount}
                <span className="ml-2 text-sm font-normal text-slate-500">
                  / {allAssessments.length}
                </span>
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Topics with a recorded passing result
              </p>
            </div>

            <div className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-4">
              <p className="text-xs text-slate-400">
                Average passing score
              </p>
              <p className="mt-2 text-2xl font-bold text-cyan-300">
                {passedAssessmentCount ? `${averageAssessmentScore}%` : "—"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Average of recorded successful assessment results
              </p>
            </div>
          </div>

          <div className="mt-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-semibold">Progress by stage</h3>
              <span className="text-xs text-slate-500">
                {stageAnalytics.filter((stage) => stage.percentage === 100).length}
                {" "}of {stageAnalytics.length} stages completed
              </span>
            </div>

            <div className="mt-4 space-y-5">
              {stageAnalytics.map((stage) => (
                <div key={stage.id}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-medium text-slate-200">
                      <span className="mr-2 text-slate-500">
                        {String(stage.number).padStart(2, "0")}
                      </span>
                      {stage.title}
                    </p>
                    <span className="text-xs tabular-nums text-slate-400">
                      {stage.mastered}/{stage.total} · {stage.percentage}%
                    </span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-cyan-400 transition-all"
                      style={{ width: `${stage.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/[0.035] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Revision
              </p>
              <h2 className="mt-2 text-xl font-semibold">
                Incorrect-answer review
              </h2>
              <p className="mt-1 text-sm text-slate-400">
                Revisit questions missed in your latest assessment submissions.
              </p>
            </div>
            <span className="rounded-full border border-amber-400/20 bg-amber-400/10 px-3 py-1.5 text-sm font-semibold text-amber-300">
              {reviewCount} to review
            </span>
          </div>

          {reviewCount === 0 ? (
            <div className="mt-5 rounded-lg border border-white/[0.07] bg-white/[0.025] p-5 text-sm text-slate-400">
              No incorrect answers to review. Complete an assessment to build your revision list.
            </div>
          ) : (
            <div className="mt-5 space-y-4">
              {reviewItems.map((item) => {
                const topic = topicById.get(item.topicId);

                return (
                  <article
                    key={`${item.topicId}-${item.questionId}`}
                    className="rounded-lg border border-white/[0.08] bg-[#0c111a] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-xs font-medium text-amber-300">
                        {topic?.title ?? item.topicId}
                      </p>
                      <span className="text-xs text-slate-500">
                        {new Date(item.reviewedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-medium leading-6 text-slate-200">
                      {item.question}
                    </p>

                    <div className="mt-3 space-y-2">
                      {item.options.map((option, index) => {
                        const isSelected = index === item.selectedAnswer;
                        const isCorrect = index === item.correctAnswer;

                        return (
                          <div
                            key={index}
                            className={`rounded-lg border p-3 text-sm ${
                              isCorrect
                                ? "border-emerald-400/30 bg-emerald-400/[0.07] text-emerald-200"
                                : isSelected
                                  ? "border-red-400/30 bg-red-400/[0.07] text-red-200"
                                  : "border-white/[0.06] text-slate-400"
                            }`}
                          >
                            <span className="mr-2 font-semibold">
                              {String.fromCharCode(65 + index)}.
                            </span>
                            {option}
                            {isSelected && (
                              <span className="ml-2 text-xs font-semibold">
                                Your answer
                              </span>
                            )}
                            {isCorrect && (
                              <span className="ml-2 text-xs font-semibold">
                                Correct answer
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-3 rounded-lg bg-white/[0.035] p-3">
                      <p className="text-xs font-semibold text-cyan-300">
                        Explanation
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate-400">
                        {item.explanation}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openReviewTopic(item.topicId)}
                      className="mt-4 rounded-lg border border-cyan-400/25 px-4 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-400/10"
                    >
                      Open topic and retry assessment
                    </button>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        <section className="mt-6 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.035] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Adaptive learning</p>
              <h2 className="mt-2 text-xl font-semibold">Personalized revision plan</h2>
              <p className="mt-1 text-sm text-slate-400">
                Recommendations based on your assessment results, incorrect answers, and learning progress.
              </p>
            </div>
            <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1.5 text-sm font-semibold text-cyan-300">
              {topPersonalizedRecommendations.length} priorities
            </span>
          </div>

          {topPersonalizedRecommendations.length > 0 ? (
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {topPersonalizedRecommendations.map((recommendation) => {
                const stage = curriculumStages.find(
                  (item) => item.id === topicStageMap.get(recommendation.topic.id),
                );

                return (
                  <article key={recommendation.topic.id} className="rounded-lg border border-white/[0.08] bg-[#0c111a] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
                        recommendation.priority === 1
                          ? "border-amber-400/30 bg-amber-400/10 text-amber-300"
                          : recommendation.priority === 2
                            ? "border-orange-400/30 bg-orange-400/10 text-orange-300"
                            : "border-cyan-400/25 bg-cyan-400/[0.08] text-cyan-300"
                      }`}>
                        {recommendation.priorityLabel}
                      </span>
                      {recommendation.score !== null && (
                        <span className="text-xs text-slate-400">
                          Assessment: {recommendation.score}%
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-semibold text-slate-100">{recommendation.topic.title}</h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {stage ? `Stage ${stage.number} · ${stage.title}` : "Curriculum"}
                    </p>
                    <p className="mt-3 text-sm leading-6 text-slate-400">{recommendation.reason}</p>
                    <button
                      type="button"
                      onClick={() => {
                        setSearch("");
                        setDifficulty("All");
                        openReviewTopic(recommendation.topic.id);
                      }}
                      className="mt-4 rounded-lg border border-cyan-400/25 px-4 py-2 text-xs font-medium text-cyan-300 transition hover:bg-cyan-400/10"
                    >
                      Open recommended topic →
                    </button>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="mt-5 rounded-lg border border-white/[0.07] bg-white/[0.025] p-5 text-sm text-slate-400">
              No revision priorities detected. Continue exploring the roadmap and completing assessments to receive personalized recommendations.
            </div>
          )}
        </section>

        <section className="mt-6 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.035] p-5">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Suggested progression
            </p>
            <h2 className="mt-2 text-lg font-semibold">
              Recommended next topics
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              These topics are available because all their prerequisites are mastered.
            </p>
          </div>

          {recommendedTopics.length > 0 ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {recommendedTopics.map((topic) => {
                const stage = curriculumStages.find(
                  (item) => item.id === topicStageMap.get(topic.id),
                );

                return (
                  <button
                    key={topic.id}
                    onClick={() => {
                      setSearch("");
                      setDifficulty("All");
                      setExpandedStage(stage?.id ?? null);
                      setExpandedTopics((previous) => {
                        const next = new Set(previous);
                        next.add(topic.id);
                        return next;
                      });
                      setPendingTopicNavigation(topic.id);
                    }}
                    className="rounded-lg border border-white/10 bg-[#101722] p-4 text-left transition hover:border-emerald-400/40"
                  >
                    <span className="block font-medium text-slate-100">
                      {topic.title}
                    </span>
                    <span className="mt-2 block text-xs text-slate-500">
                      {stage ? `Stage ${stage.number} · ${stage.title}` : "Curriculum"}
                    </span>
                    <span className="mt-3 block text-xs text-emerald-300">
                      View topic →
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="mt-4 text-sm text-slate-400">
              No new topics are ready yet. Master the prerequisites of upcoming topics to unlock recommendations.
            </p>
          )}
        </section>

        <section className="mt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">Learning stages</h2>
              <p className="mt-2 text-sm text-slate-400">
                Start with the foundations and progress step by step.
              </p>
            </div>
            <span className="text-xs text-slate-500">
              {curriculumStages.length} of 9 stages currently populated
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_210px]">
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search topics..."
              className="w-full rounded-lg border border-white/10 bg-[#101722] px-4 py-3 text-sm outline-none placeholder:text-slate-600 focus:border-emerald-400/60"
            />
            <select
              value={difficulty}
              onChange={(event) => setDifficulty(event.target.value)}
              className="rounded-lg border border-white/10 bg-[#101722] px-4 py-3 text-sm outline-none focus:border-emerald-400/60"
              aria-label="Filter by difficulty"
            >
              <option>All</option>
              {difficulties.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <div className="mt-6 space-y-4">
            {curriculumStages.map((stage) => {
              const stageTopics = stage.modules.flatMap(
                (module) => module.topics,
              );

              const visibleModules = stage.modules
                .map((module) => ({
                  ...module,
                  topics: module.topics.filter((topic) => {
                    const matchesSearch =
                      !normalizedSearch ||
                      `${topic.title} ${topic.description} ${module.title}`
                        .toLowerCase()
                        .includes(normalizedSearch);

                    const matchesDifficulty =
                      difficulty === "All" || topic.difficulty === difficulty;

                    return matchesSearch && matchesDifficulty;
                  }),
                }))
                .filter((module) => module.topics.length > 0);

              if (visibleModules.length === 0) return null;

              const stageMastered = stageTopics.filter(
                (topic) => progress[topic.id] === "mastered",
              ).length;

              const expanded = expandedStage === stage.id;

              return (
                <article
                  key={stage.id}
                  id={`stage-${stage.number}`}
                  className="scroll-mt-6 overflow-hidden rounded-xl border border-white/[0.08] bg-[#101722]"
                >
                  <button
                    onClick={() =>
                      setExpandedStage(expanded ? null : stage.id)
                    }
                    aria-expanded={expanded}
                    className="flex w-full flex-wrap items-center gap-4 p-5 text-left hover:bg-white/[0.025] sm:p-6"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-400/10 text-sm font-bold text-emerald-400">
                      {String(stage.number).padStart(2, "0")}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                        Stage {stage.number} · {stage.difficulty}
                      </p>
                      <h3 className="mt-1 text-lg font-semibold">
                        {stage.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {stage.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-xs text-slate-400">
                        {stageMastered}/{stageTopics.length} mastered
                      </span>
                      <span className="text-lg text-slate-500">
                        {expanded ? "−" : "+"}
                      </span>
                    </div>
                  </button>

                  {expanded && (
                    <div className="border-t border-white/[0.07] p-4 sm:p-6">
                      {visibleModules.map((module) => (
                        <section key={module.id} className="mb-7 last:mb-0">
                          <h4 className="font-semibold">{module.title}</h4>
                          <p className="mt-1 text-sm text-slate-500">
                            {module.description}
                          </p>

                          <div className="mt-4 space-y-3">
                            {module.topics.map((topic) => {
                              const status = progress[topic.id] ?? "not-started";
                              const isExpanded = expandedTopics.has(topic.id);
                              const isAvailable = topic.prerequisites.every(
                                (id) => progress[id] === "mastered",
                              );

                              return (
                                <div
                                  key={topic.id}
                                  id={`topic-${topic.id}`}
                                  className="rounded-xl border border-white/[0.07] bg-[#0c111a] p-4 sm:p-5 scroll-mt-24"
                                >
                                  <div className="flex flex-wrap items-center gap-3">
                                    <button
                                      onClick={() => toggleTopic(topic.id)}
                                      aria-expanded={isExpanded}
                                      className="min-w-0 flex-1 text-left"
                                    >
                                      <span className="block font-medium hover:text-emerald-300">
                                        {topic.title}
                                      </span>
                                      <span className="mt-1 block text-xs text-slate-500">
                                        {topic.difficulty} · {topic.estimatedHours} hours
                                      </span>
                                    </button>

                                    <span className={`rounded-full border px-3 py-1.5 text-xs ${statusStyles[status]}`}>
                                      {statusLabels[status]}
                                    </span>

                                    <span
                                      className={`rounded-full border px-3 py-1.5 text-xs ${
                                        isAvailable
                                          ? "border-emerald-400/20 bg-emerald-400/5 text-emerald-300"
                                          : "border-amber-400/20 bg-amber-400/5 text-amber-300"
                                      }`}
                                    >
                                      {isAvailable ? "Ready to start" : "Complete prerequisites first"}
                                    </span>

                                    <button
                                      onClick={() => toggleTopic(topic.id)}
                                      className="rounded-lg border border-white/10 px-3 py-2 text-xs text-slate-400 hover:border-emerald-400/40 hover:text-white"
                                    >
                                      {isExpanded ? "Close" : "Details"}
                                    </button>
                                  </div>

                                  {isExpanded && (
                                    <TopicDetails
                                      topic={topic}
                                      status={status}
                                      onStatusChange={(next) =>
                                        updateStatus(topic.id, next)
                                      }
                                      topicById={topicById}
                                      progress={progress}
                                      assessment={assessmentByTopic.get(topic.id)}
                                      onAssessmentPass={(result) =>
                                        completeAssessment(topic.id, result)
                                      }
                                      onAssessmentAttempt={(questions) =>
                                        updateAssessmentReview(topic.id, questions)
                                      }
                                    />
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </section>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}

            {curriculumStages.every((stage) =>
              stage.modules.every((module) =>
                module.topics.every((topic) => {
                  const matchesSearch =
                    !normalizedSearch ||
                    `${topic.title} ${topic.description} ${module.title}`
                      .toLowerCase()
                      .includes(normalizedSearch);

                  const matchesDifficulty =
                    difficulty === "All" || topic.difficulty === difficulty;

                  return !matchesSearch || !matchesDifficulty;
                }),
              ),
            ) && (
              <div className="rounded-xl border border-white/[0.08] bg-[#101722] p-8 text-center">
                <p className="font-medium">No matching topics found.</p>
                <p className="mt-2 text-sm text-slate-500">
                  Try another search or difficulty filter.
                </p>
              </div>
            )}
          </div>
        </section>

        <p className="mt-10 text-center text-xs text-slate-600">
          Your progress is stored locally in this browser. No account is required.
        </p>
      </div>
    </main>
  );
}

function Stat({
  label,
  value,
  color = "text-white",
}: {
  label: string;
  value: number;
  color?: string;
}) {
  return (
    <div className="rounded-xl border border-white/[0.08] bg-[#101722] p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`mt-2 text-3xl font-bold ${color}`}>{value}</p>
      <p className="mt-1 text-xs text-slate-500">Currently available</p>
    </div>
  );
}
