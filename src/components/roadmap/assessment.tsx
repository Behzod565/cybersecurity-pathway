"use client";

import { useState } from "react";
import type {
  TopicAssessment,
  AssessmentResult,
  AssessmentReviewQuestion,
} from "@/types/assessment";

type Props = {
  assessment: TopicAssessment;
  onPass: (result: AssessmentResult) => void;
  onAttempt: (incorrectQuestions: AssessmentReviewQuestion[]) => void;
};

export default function Assessment({ assessment, onPass, onAttempt }: Props) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const questions = assessment.questions;
  const answeredCount = Object.keys(answers).length;

  const correctCount = questions.filter(
    (question) => answers[question.id] === question.correctAnswer,
  ).length;

  const score = questions.length
    ? Math.round((correctCount / questions.length) * 100)
    : 0;

  const passed = score >= assessment.passingScore;

  function submitAssessment() {
    if (answeredCount !== questions.length) return;

    setSubmitted(true);

    const reviewedAt = new Date().toISOString();

    const incorrectQuestions: AssessmentReviewQuestion[] = questions
      .filter((question) => answers[question.id] !== question.correctAnswer)
      .map((question) => ({
        questionId: question.id,
        question: question.question,
        options: question.options,
        selectedAnswer: answers[question.id],
        correctAnswer: question.correctAnswer,
        explanation: question.explanation,
        reviewedAt,
      }));

    onAttempt(incorrectQuestions);

    if (passed) {
      onPass({
        score,
        totalQuestions: questions.length,
        passed: true,
        completedAt: new Date().toISOString(),
      });
    }
  }

  function retryAssessment() {
    setAnswers({});
    setSubmitted(false);
  }

  return (
    <section className="mt-7 rounded-xl border border-cyan-400/20 bg-cyan-400/[0.03] p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 className="text-sm font-semibold text-cyan-300">
            Knowledge assessment
          </h4>
          <p className="mt-1 text-xs text-slate-500">
            Demonstrate your understanding to earn mastery.
          </p>
        </div>

        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
          {assessment.passingScore}% required
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between text-xs text-slate-400">
        <span>
          {answeredCount}/{questions.length} answered
        </span>
        <span>
          {submitted ? `${score}% score` : "Assessment in progress"}
        </span>
      </div>

      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-cyan-400 transition-all"
          style={{
            width: `${(answeredCount / questions.length) * 100}%`,
          }}
        />
      </div>

      <div className="mt-6 space-y-6">
        {questions.map((question, index) => {
          const selected = answers[question.id];

          const isCorrect =
            selected === question.correctAnswer;

          return (
            <div
              key={question.id}
              className="border-b border-white/[0.07] pb-5 last:border-0"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Question {index + 1}
              </p>

              <p className="mt-2 text-sm font-medium leading-6 text-slate-200">
                {question.question}
              </p>

              <div className="mt-3 space-y-2">
                {question.options.map((option, optionIndex) => {
                  const isSelected = selected === optionIndex;
                  const isAnswer = question.correctAnswer === optionIndex;

                  let style =
                    "border-white/10 bg-white/[0.02] hover:border-cyan-400/30";

                  if (!submitted && isSelected) {
                    style =
                      "border-cyan-400/50 bg-cyan-400/10 text-cyan-200";
                  }

                  if (submitted && isAnswer) {
                    style =
                      "border-emerald-400/40 bg-emerald-400/10 text-emerald-200";
                  } else if (submitted && isSelected && !isCorrect) {
                    style =
                      "border-red-400/40 bg-red-400/10 text-red-200";
                  }

                  return (
                    <button
                      key={optionIndex}
                      type="button"
                      disabled={submitted}
                      onClick={() =>
                        setAnswers((previous) => ({
                          ...previous,
                          [question.id]: optionIndex,
                        }))
                      }
                      className={`flex w-full items-start gap-3 rounded-lg border p-3 text-left text-sm transition ${style} disabled:cursor-default`}
                    >
                      <span className="font-semibold text-slate-500">
                        {String.fromCharCode(65 + optionIndex)}.
                      </span>
                      <span>{option}</span>
                    </button>
                  );
                })}
              </div>

              {submitted && (
                <div className="mt-3 rounded-lg bg-white/[0.03] p-3">
                  <p
                    className={`text-xs font-semibold ${
                      isCorrect ? "text-emerald-300" : "text-amber-300"
                    }`}
                  >
                    {isCorrect ? "Correct" : "Incorrect"}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-slate-400">
                    {question.explanation}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {!submitted ? (
        <button
          type="button"
          disabled={answeredCount !== questions.length}
          onClick={submitAssessment}
          className="mt-5 w-full rounded-lg bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Submit assessment
        </button>
      ) : (
        <div className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-4">
          <p
            className={`font-semibold ${
              passed ? "text-emerald-300" : "text-amber-300"
            }`}
          >
            {passed ? "Assessment passed!" : "Not passed yet"}
          </p>

          <p className="mt-2 text-sm text-slate-400">
            You answered {correctCount} of {questions.length} questions correctly.
            {passed
              ? " You have demonstrated the required knowledge."
              : ` You need at least ${assessment.passingScore}% to earn mastery. Review the explanations and try again.`}
          </p>

          <button
            type="button"
            onClick={retryAssessment}
            className="mt-4 rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            Try again
          </button>
        </div>
      )}
    </section>
  );
}
