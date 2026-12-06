
export type Difficulty =
  | "Beginner"
  | "Intermediate"
  | "Advanced"
  | "Expert";

export type ResourceType =
  | "Course"
  | "Documentation"
  | "Video"
  | "Interactive Lab"
  | "Practice"
  | "Book";

export type ResourceAccess = "Free" | "Free Tier";

export type LearningResource = {
  id: string;
  title: string;
  provider: string;
  url: string;
  type: ResourceType;
  access: ResourceAccess;
  description: string;
  estimatedMinutes: number;
  requiresAccount: boolean;
  language: string;
};

export type Topic = {
  id: string;
  title: string;
  description: string;
  difficulty: Difficulty;
  estimatedHours: number;
  objectives: string[];
  prerequisites: string[];
  exercises: string[];
  completionCriteria: string[];
  resources?: LearningResource[];
};

export type Module = {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
};

export type Stage = {
  id: string;
  number: number;
  title: string;
  description: string;
  difficulty: Difficulty;
  modules: Module[];
};
