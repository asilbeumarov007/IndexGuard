export type SourceStatus =
  | "official"
  | "verified"
  | "author_statement"
  | "pending_verification"
  | "derived"
  | "educational"
  | "demo";

export type Difficulty = "boshlangich" | "orta" | "yuqori";

export type ContentType =
  | "podcast"
  | "telegram"
  | "maqola"
  | "intervyu"
  | "biznes_keys"
  | "tadqiqot"
  | "dars";

export interface ContentSource {
  id: string;
  name: string;
  url?: string;
  author?: string;
  platform: "NEGIZ" | "YouTube" | "Telegram" | "Stat.uz" | "Maqola" | "Boshqa";
  status: SourceStatus;
  retrievedAt?: string;
  notes?: string;
}

export interface LearningTopic {
  id: string;
  slug: string;
  title: string;
  description: string;
  keywords: string[];
}

export interface ContentItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  type: ContentType;
  topicIds: string[];
  difficulty: Difficulty;
  durationMinutes: number;
  sourceId: string;
  sourceStatus: SourceStatus;
  problemKeywords: string[];
  sections?: {
    whatIsIt: string;
    whyItMatters: string;
    example: string;
    application: string;
    commonMistake: string;
    keyTakeaways: string[];
  };
  relatedExerciseRoute?: string;
  relatedCaseSlug?: string;
  externalUrl?: string;
}

export interface CaseMetric {
  id: string;
  label: string;
  value: string;
  explanation: string;
  sourceStatus: SourceStatus;
  timestamp?: string;
  timestampSeconds?: number;
}

export interface CaseTimelineEvent {
  id: string;
  phase: string;
  title: string;
  description: string;
  sourceStatus: SourceStatus;
}

export interface CaseTimestamp {
  id: string;
  time: string;
  seconds: number;
  title: string;
  summary: string;
  sourceStatus: SourceStatus;
}

export interface CaseLesson {
  id: string;
  title: string;
  whatHappened: string;
  principle: string;
  whyImportant: string;
  smallBusinessApplication: string;
  limitations: string;
  topicId: string;
}

export interface BusinessCase {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  companyName: string;
  industry: string;
  readingTimeMinutes: number;
  decisionCount: number;
  difficulty: Difficulty;
  sourceStatus: SourceStatus;
  youtubeUrl?: string;
  youtubeVideoId?: string;
  disclaimer: string;
  overview: string;
  businessModel: string;
  production: string;
  people: string;
  marketing: string;
  strategy: string;
  metrics: CaseMetric[];
  timeline: CaseTimelineEvent[];
  timestamps: CaseTimestamp[];
  lessons: CaseLesson[];
  checklist: { id: string; text: string }[];
  relatedContentIds: string[];
  simulationSlug: string;
}

export interface BusinessDirection {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  whatItDoes: string;
  requiredSkills: string[];
  revenueModels: string[];
  costCategories: string[];
  operationalStructure: string;
  researchQuestions: string[];
  commonMistakes: string[];
  keyFinancialConcepts: string[];
  relevantDataIndicators: string[];
  relatedTopicIds: string[];
  exampleModel: {
    label: string;
    assumptions: string;
    unitPrice: number;
    variableCost: number;
    fixedCosts: number;
    pessimisticUnits: number;
    baselineUnits: number;
    optimisticUnits: number;
  };
}

export interface LearningModule {
  id: string;
  order: number;
  title: string;
  objective: string;
  readingContentIds: string[];
  exerciseRoute?: string;
  completionHint: string;
}

export interface LearningPath {
  id: string;
  slug: string;
  title: string;
  description: string;
  estimatedHours: number;
  modules: LearningModule[];
}
