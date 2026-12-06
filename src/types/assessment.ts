export type AssessmentQuestion = {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
};

export type TopicAssessment = {
  topicId: string;
  questions: AssessmentQuestion[];
  passingScore: number;
};

export type AssessmentResult = {
  score: number;
  totalQuestions: number;
  passed: boolean;
  completedAt: string;
};

export type AssessmentReviewQuestion = {
  questionId: string;
  question: string;
  options: string[];
  selectedAnswer: number;
  correctAnswer: number;
  explanation: string;
  reviewedAt: string;
};

export type AssessmentReviewProgress = Record<
  string,
  AssessmentReviewQuestion[]
>;

export type AssessmentProgress = Record<string, AssessmentResult>;
